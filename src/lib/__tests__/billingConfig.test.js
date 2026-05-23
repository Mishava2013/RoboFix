import test from 'node:test';
import assert from 'node:assert/strict';
import { BILLING_STATUS, PLAN_CONFIG, validatePlanCode } from '../../config/billing.js';

test('billing config includes only free regular pro', () => {
  assert.deepEqual(Object.keys(PLAN_CONFIG), ['free', 'regular', 'pro']);
  assert.equal(PLAN_CONFIG.free.billingRequired, false);
  assert.equal(PLAN_CONFIG.free.priceDisplay, '$0');
  assert.equal(PLAN_CONFIG.free.stripePriceId, null);
});

test('billing statuses include required allowed values', () => {
  assert.equal(BILLING_STATUS.NONE, 'none');
  assert.equal(BILLING_STATUS.ACTIVE, 'active');
  assert.equal(BILLING_STATUS.TRIALING, 'trialing');
  assert.equal(BILLING_STATUS.PAST_DUE, 'past_due');
  assert.equal(BILLING_STATUS.CANCELED, 'canceled');
  assert.equal(BILLING_STATUS.INCOMPLETE, 'incomplete');
  assert.equal(BILLING_STATUS.UNPAID, 'unpaid');
});

test('validate plan code accepts only supported plans', () => {
  assert.equal(validatePlanCode('free'), true);
  assert.equal(validatePlanCode('regular'), true);
  assert.equal(validatePlanCode('pro'), true);
  assert.equal(validatePlanCode('business'), false);
});
