const REQUIRED_PLANS = ['free', 'regular', 'pro'];

export const BILLING_STATUS = {
  NONE: 'none',
  ACTIVE: 'active',
  TRIALING: 'trialing',
  PAST_DUE: 'past_due',
  CANCELED: 'canceled',
  INCOMPLETE: 'incomplete',
  UNPAID: 'unpaid'
};

export const PLAN_CONFIG = {
  free: {
    code: 'free',
    name: 'Free',
    stripePriceId: null,
    billingRequired: false,
    priceDisplay: '$0',
    tagline: 'Find the problem'
  },
  regular: {
    code: 'regular',
    name: 'Regular',
    stripePriceId: process.env.STRIPE_REGULAR_PRICE_ID || '',
    billingRequired: true,
    priceDisplay: '$9.99',
    tagline: 'Keep your robot vacuum healthy'
  },
  pro: {
    code: 'pro',
    name: 'Pro',
    stripePriceId: process.env.STRIPE_PRO_PRICE_ID || '',
    billingRequired: true,
    priceDisplay: '$19.99',
    tagline: 'RoboFix helps handle it'
  }
};

export function validatePlanCode(planCode) {
  return REQUIRED_PLANS.includes(planCode);
}

export function getPaidStatuses() {
  return [BILLING_STATUS.ACTIVE, BILLING_STATUS.TRIALING];
}

export function getBillingConfig() {
  return PLAN_CONFIG;
}
