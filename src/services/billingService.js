import { BILLING_STATUS, getPaidStatuses, validatePlanCode } from '../config/billing.js';
import { BillingError, InvalidPlanError } from '../lib/billingErrors.js';
import { validateStripeEnvForBilling, validatePublicEnv } from '../lib/env.js';
import { getStripeClient } from '../lib/stripeClient.js';

function getStripePriceId(planCode) {
  if (planCode === 'regular') {
    return process.env.STRIPE_REGULAR_PRICE_ID || '';
  }

  if (planCode === 'pro') {
    return process.env.STRIPE_PRO_PRICE_ID || '';
  }

  return '';
}

function requirePriceId(planCode) {
  const priceId = getStripePriceId(planCode);
  if (!priceId) {
    throw new BillingError(`Missing Stripe price ID for plan ${planCode}.`, 'MISSING_PRICE_ID', 500);
  }

  return priceId;
}

export function createBillingService({ userPlanRepository, profileRepository, stripeClient = getStripeClient() }) {
  return {
    async getCurrentPlan(userId) {
      return userPlanRepository.getByUserId(userId);
    },

    async getBillingStatus(userId) {
      const plan = await userPlanRepository.getByUserId(userId);
      return plan?.billing_status ?? BILLING_STATUS.NONE;
    },

    mapStripePriceToPlan(priceId) {
      if (!priceId) {
        return null;
      }

      if (priceId === getStripePriceId('regular')) {
        return 'regular';
      }

      if (priceId === getStripePriceId('pro')) {
        return 'pro';
      }

      return null;
    },

    canUsePaidPlan(planCode, billingStatus) {
      if (planCode === 'free') {
        return true;
      }

      return getPaidStatuses().includes(billingStatus);
    },

    async createCheckoutSession(userId, targetPlan) {
      validateStripeEnvForBilling();
      const { PUBLIC_APP_URL } = validatePublicEnv();

      if (!validatePlanCode(targetPlan) || targetPlan === 'free') {
        throw new InvalidPlanError(targetPlan);
      }

      const plan = await userPlanRepository.getByUserId(userId);
      if (!plan) {
        throw new BillingError('Plan record not found.', 'PLAN_NOT_FOUND', 404);
      }

      const profile = await profileRepository?.getByUserId?.(userId);
      const customerId = await stripeClient.ensureCustomer({
        existingCustomerId: plan.stripe_customer_id,
        userId,
        email: profile?.email || null
      });

      if (!plan.stripe_customer_id && customerId) {
        await userPlanRepository.updateByUserId(userId, { stripe_customer_id: customerId });
      }

      const priceId = requirePriceId(targetPlan);

      return stripeClient.createCheckoutSession({
        customerId,
        priceId,
        successUrl: `${PUBLIC_APP_URL}/settings/billing?checkout=success`,
        cancelUrl: `${PUBLIC_APP_URL}/settings/billing?checkout=cancel`,
        metadata: { user_id: userId, plan_code: targetPlan }
      });
    },

    async createCustomerPortalSession(userId) {
      validateStripeEnvForBilling();
      const plan = await userPlanRepository.getByUserId(userId);
      if (!plan?.stripe_customer_id) {
        throw new BillingError('No Stripe customer found for user.', 'NO_STRIPE_CUSTOMER', 400);
      }

      const returnUrl = process.env.STRIPE_CUSTOMER_PORTAL_RETURN_URL || `${validatePublicEnv().PUBLIC_APP_URL}/settings/billing`;
      return stripeClient.createPortalSession({
        customerId: plan.stripe_customer_id,
        returnUrl
      });
    }
  };
}
