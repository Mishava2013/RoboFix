import test from 'node:test';
import assert from 'node:assert/strict';
import { createSubscriptionService } from '../subscriptionService.js';

process.env.STRIPE_REGULAR_PRICE_ID = 'price_regular';
process.env.STRIPE_PRO_PRICE_ID = 'price_pro';

function setup() {
  const updates = [];
  const events = [];

  const userPlanRepository = {
    async getByUserId(userId) {
      return { user_id: userId, stripe_customer_id: 'cus_1', plan_code: 'free', billing_status: 'none' };
    },
    async updateByUserId(userId, payload) {
      updates.push({ by: 'user', userId, payload });
    },
    async updateByStripeCustomerId(customerId, payload) {
      updates.push({ by: 'customer', customerId, payload });
    }
  };

  const subscriptionEventRepository = {
    async insert(payload) {
      events.push(payload);
    }
  };

  return { service: createSubscriptionService({ userPlanRepository, subscriptionEventRepository }), updates, events };
}

test('webhook maps regular price to regular on subscription.updated', async () => {
  const { service, updates } = setup();
  await service.syncSubscriptionFromStripeEvent({
    type: 'customer.subscription.updated',
    data: {
      object: {
        id: 'sub_1',
        customer: 'cus_1',
        status: 'active',
        items: { data: [{ price: { id: 'price_regular' } }] },
        cancel_at_period_end: false,
        current_period_end: 1893456000
      }
    }
  });

  assert.equal(updates[0].payload.plan_code, 'regular');
});

test('webhook maps pro price to pro on subscription.updated', async () => {
  const { service, updates } = setup();
  await service.syncSubscriptionFromStripeEvent({
    type: 'customer.subscription.updated',
    data: {
      object: {
        id: 'sub_2',
        customer: 'cus_1',
        status: 'trialing',
        items: { data: [{ price: { id: 'price_pro' } }] },
        cancel_at_period_end: false,
        current_period_end: 1893456000
      }
    }
  });

  assert.equal(updates[0].payload.plan_code, 'pro');
  assert.equal(updates[0].payload.billing_status, 'trialing');
});

test('canceled and past_due statuses block paid access', async () => {
  const { service, updates } = setup();

  await service.syncSubscriptionFromStripeEvent({
    type: 'customer.subscription.updated',
    data: {
      object: {
        id: 'sub_3',
        customer: 'cus_1',
        status: 'past_due',
        items: { data: [{ price: { id: 'price_regular' } }] }
      }
    }
  });

  assert.equal(updates[0].payload.plan_code, 'free');

  await service.syncSubscriptionFromStripeEvent({
    type: 'customer.subscription.deleted',
    data: {
      object: {
        id: 'sub_4',
        customer: 'cus_1',
        current_period_end: 1893456000
      }
    }
  });

  assert.equal(updates[1].payload.plan_code, 'free');
  assert.equal(updates[1].payload.billing_status, 'canceled');
});
