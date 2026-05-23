import { BillingConfigurationError } from './billingErrors.js';
import { validateStripeEnvForBilling, validateStripeWebhookEnv } from './env.js';

class StripeClient {
  constructor() {
    this.stripe = null;
  }

  async getSdk() {
    if (!this.stripe) {
      const { STRIPE_SECRET_KEY } = validateStripeEnvForBilling();
      const { default: Stripe } = await import('stripe');
      this.stripe = new Stripe(STRIPE_SECRET_KEY, { apiVersion: '2025-03-31.basil' });
    }
    return this.stripe;
  }

  async ensureCustomer({ existingCustomerId, userId, email }) {
    const stripe = await this.getSdk();
    if (existingCustomerId) {
      return existingCustomerId;
    }

    const customer = await stripe.customers.create({
      email: email || undefined,
      metadata: {
        user_id: userId
      }
    });

    return customer.id;
  }

  async createCheckoutSession({ customerId, priceId, successUrl, cancelUrl, metadata }) {
    if (!priceId) {
      throw new BillingConfigurationError('Missing Stripe price ID for checkout.');
    }

    const stripe = await this.getSdk();

    return stripe.checkout.sessions.create({
      mode: 'subscription',
      customer: customerId,
      line_items: [{ price: priceId, quantity: 1 }],
      success_url: successUrl,
      cancel_url: cancelUrl,
      metadata: metadata || {},
      subscription_data: {
        metadata: metadata || {}
      }
    });
  }

  async createPortalSession({ customerId, returnUrl }) {
    if (!customerId) {
      throw new BillingConfigurationError('No Stripe customer found for user.');
    }

    const stripe = await this.getSdk();
    return stripe.billingPortal.sessions.create({ customer: customerId, return_url: returnUrl });
  }

  async constructWebhookEvent(rawBody, signature) {
    const { STRIPE_WEBHOOK_SECRET } = validateStripeWebhookEnv();

    if (!signature) {
      throw new BillingConfigurationError('Missing Stripe webhook signature.');
    }

    try {
      const stripe = await this.getSdk();
      return stripe.webhooks.constructEvent(rawBody, signature, STRIPE_WEBHOOK_SECRET);
    } catch {
      throw new BillingConfigurationError('Invalid Stripe webhook signature.');
    }
  }
}

let stripeClientInstance;

export function getStripeClient() {
  if (!stripeClientInstance) {
    stripeClientInstance = new StripeClient();
  }

  return stripeClientInstance;
}
