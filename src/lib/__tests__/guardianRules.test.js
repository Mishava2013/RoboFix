import test from 'node:test';
import assert from 'node:assert/strict';
import { isChildModeEnabled, requiresGuardianApproval, getBlockedMessage } from '../guardianRules.js';

test('child mode detection', () => {
  assert.equal(isChildModeEnabled({ child_mode: true }), true);
  assert.equal(isChildModeEnabled({ child_mode: false }), false);
});

test('requires approval when child mode policy enabled', () => {
  const settings = {
    child_mode: true,
    approval_policy: { manual_order: true, auto_order_enable: true, plan_change: false }
  };

  assert.equal(requiresGuardianApproval(settings, 'manual_order'), true);
  assert.equal(requiresGuardianApproval(settings, 'plan_change'), false);
});

test('blocked message exists for known actions', () => {
  assert.equal(getBlockedMessage('manual_order').includes('guardian approval'), true);
});
