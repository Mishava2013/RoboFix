import test from 'node:test';
import assert from 'node:assert/strict';
import { createBillingService } from '../billingService.js';

process.env.STRIPE_REGULAR_PRICE_ID = 'price_regular';
process.env.STRIPE_PRO_PRICE_ID = 'price_pro';
process.env.PUBLIC_APP_URL = 'http://localhost:5173';
process.env.STRIPE_SECRET_KEY = 'sk_test_123';

function repoFactory(plan) {
  return {
    async getByUserId() {
      return plan;
    },
    async updateByUserId(userId, payload) {
      return { user_id: userId, ...payload };
    }
  };
}

const stripeMock = {
  async ensureCustomer({ existingCustomerId }) {
    return existingCustomerId || 'cus_new';
  },
  async createCheckoutSession({ priceId }) {
    return { id: 'cs_123', url: 'http://checkout', priceId };
  },
  async createPortalSession() {
    return { id: 'bps_123', url: 'http://portal' };
  }
};

test('mapStripePriceToPlan maps regular and pro prices', () => {
  const service = createBillingService({ userPlanRepository: repoFactory({}), stripeClient: stripeMock });
  assert.equal(service.mapStripePriceToPlan('price_regular'), 'regular');
  assert.equal(service.mapStripePriceToPlan('price_pro'), 'pro');
});

test('canUsePaidPlan allows active/trialing and blocks canceled/past_due', () => {
  const service = createBillingService({ userPlanRepository: repoFactory({}), stripeClient: stripeMock });
  assert.equal(service.canUsePaidPlan('regular', 'active'), true);
  assert.equal(service.canUsePaidPlan('pro', 'trialing'), true);
  assert.equal(service.canUsePaidPlan('regular', 'canceled'), false);
  assert.equal(service.canUsePaidPlan('pro', 'past_due'), false);
});

test('createCheckoutSession rejects invalid target plan and free', async () => {
  const service = createBillingService({
    userPlanRepository: repoFactory({ user_id: 'u1', stripe_customer_id: 'cus_1' }),
    stripeClient: stripeMock
  });

  await assert.rejects(() => service.createCheckoutSession('u1', 'business'));
  await assert.rejects(() => service.createCheckoutSession('u1', 'free'));
});

test('checkout accepts regular/pro and requires env vars', async () => {
  const original = process.env.STRIPE_SECRET_KEY;
  const service = createBillingService({
    userPlanRepository: repoFactory({ user_id: 'u1', stripe_customer_id: 'cus_1' }),
    stripeClient: stripeMock
  });

  const regular = await service.createCheckoutSession('u1', 'regular');
  const pro = await service.createCheckoutSession('u1', 'pro');
  assert.equal(regular.priceId, 'price_regular');
  assert.equal(pro.priceId, 'price_pro');

  delete process.env.STRIPE_SECRET_KEY;
  await assert.rejects(() => service.createCheckoutSession('u1', 'regular'), /Missing STRIPE_SECRET_KEY/);
  process.env.STRIPE_SECRET_KEY = original;
});
