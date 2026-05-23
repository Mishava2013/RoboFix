import test from 'node:test';
import assert from 'node:assert/strict';
import {
  canAccessPartsSuggestions,
  canCreateManualOrder,
  canEnableAutoOrder,
  assertManualOrderAllowed
} from '../orderRules.js';

test('free cannot access parts suggestions or manual orders', () => {
  assert.equal(canAccessPartsSuggestions('free'), false);
  assert.equal(canCreateManualOrder('free'), false);
});

test('regular can access parts and manual order only', () => {
  assert.equal(canAccessPartsSuggestions('regular'), true);
  assert.equal(canCreateManualOrder('regular'), true);
  assert.equal(canEnableAutoOrder('regular', { auto_order_enabled: true }), false);
});

test('pro can auto order only when enabled in settings', () => {
  assert.equal(canEnableAutoOrder('pro', { auto_order_enabled: false }), false);
  assert.equal(canEnableAutoOrder('pro', { auto_order_enabled: true }), true);
});

test('assertManualOrderAllowed throws for free', () => {
  assert.throws(() => assertManualOrderAllowed('free'));
});
