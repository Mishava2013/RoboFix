import { BILLING_STATUS, getPaidStatuses } from '../config/billing.js';
import { createBillingService } from './billingService.js';

const BILLING_EVENT_MAP = {
  'customer.subscription.created': 'handleSubscriptionUpdated',
  'customer.subscription.updated': 'handleSubscriptionUpdated',
  'customer.subscription.deleted': 'handleSubscriptionDeleted',
  'checkout.session.completed': 'handleCheckoutCompleted',
  'invoice.payment_failed': 'handleInvoicePaymentFailed'
};

function toIsoTime(unixSeconds) {
  if (!unixSeconds) {
    return null;
  }

  return new Date(unixSeconds * 1000).toISOString();
}

function resolvePlanAndStatus({ billingService, priceId, billingStatus }) {
  const mappedPlan = billingService.mapStripePriceToPlan(priceId);
  const paid = getPaidStatuses().includes(billingStatus);

  if (!mappedPlan || !paid) {
    return { plan_code: 'free' };
  }

  return { plan_code: mappedPlan };
}

export function createSubscriptionService({ userPlanRepository, subscriptionEventRepository }) {
  const billingService = createBillingService({ userPlanRepository });

  async function recordSubscriptionEvent(event) {
    const object = event.data?.object || {};
    await subscriptionEventRepository.insert({
      user_id: object.metadata?.user_id || object.metadata?.userId || null,
      stripe_customer_id: object.customer || null,
      stripe_subscription_id: object.subscription || object.id || null,
      event_type: event.type,
      payload: {
        id: event.id,
        type: event.type,
        created: event.created,
        objectId: object.id || null
      }
    });
  }

  async function handleCheckoutCompleted(event) {
    const session = event.data.object;
    const targetPlan = session.metadata?.plan_code || billingService.mapStripePriceToPlan(session?.metadata?.price_id);
    const userId = session.metadata?.user_id || session.metadata?.userId;

    if (!targetPlan || targetPlan === 'free' || !userId) {
      return;
    }

    await userPlanRepository.updateByUserId(userId, {
      plan_code: targetPlan,
      stripe_customer_id: session.customer || null,
      stripe_subscription_id: session.subscription || null,
      stripe_price_id: session.metadata?.price_id || null,
      billing_status: BILLING_STATUS.ACTIVE
    });
  }

  async function handleSubscriptionUpdated(event) {
    const subscription = event.data.object;
    const billingStatus = subscription.status || BILLING_STATUS.NONE;
    const customerId = subscription.customer;
    const priceId = subscription.items?.data?.[0]?.price?.id || null;

    if (!customerId) {
      return;
    }

    await userPlanRepository.updateByStripeCustomerId(customerId, {
      ...resolvePlanAndStatus({ billingService, priceId, billingStatus }),
      stripe_customer_id: customerId,
      stripe_subscription_id: subscription.id,
      stripe_price_id: priceId,
      billing_status: billingStatus,
      cancel_at_period_end: Boolean(subscription.cancel_at_period_end),
      current_period_end: toIsoTime(subscription.current_period_end)
    });
  }

  async function handleInvoicePaymentFailed(event) {
    const invoice = event.data.object;
    const customerId = invoice.customer;
    if (!customerId) {
      return;
    }

    await userPlanRepository.updateByStripeCustomerId(customerId, {
      plan_code: 'free',
      billing_status: BILLING_STATUS.PAST_DUE,
      stripe_subscription_id: invoice.subscription || null
    });
  }

  async function handleSubscriptionDeleted(event) {
    const subscription = event.data.object;
    if (!subscription.customer) {
      return;
    }

    await userPlanRepository.updateByStripeCustomerId(subscription.customer, {
      plan_code: 'free',
      billing_status: BILLING_STATUS.CANCELED,
      stripe_subscription_id: subscription.id,
      cancel_at_period_end: true,
      current_period_end: toIsoTime(subscription.current_period_end)
    });
  }

  async function syncSubscriptionFromStripeEvent(event) {
    await recordSubscriptionEvent(event);

    const handler = BILLING_EVENT_MAP[event.type];
    if (!handler) {
      return { ignored: true };
    }

    await api[handler](event);
    return { processed: true, type: event.type };
  }

  const api = {
    syncSubscriptionFromStripeEvent,
    handleCheckoutCompleted,
    handleSubscriptionUpdated,
    handleSubscriptionDeleted,
    handleInvoicePaymentFailed,
    recordSubscriptionEvent
  };

  return api;
}
