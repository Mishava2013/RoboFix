import test from 'node:test';
import assert from 'node:assert/strict';
import {
  isSupportedNotificationType,
  shouldCreateEmailDelivery,
  shouldCreateInAppNotification
} from '../notificationRules.js';

test('supports required notification types', () => {
  assert.equal(isSupportedNotificationType('care_task_due'), true);
  assert.equal(isSupportedNotificationType('scan_reminder'), true);
  assert.equal(isSupportedNotificationType('unknown_type'), false);
});

test('respects email delivery preferences', () => {
  assert.equal(shouldCreateEmailDelivery({ email_enabled: true }, 'care_task_due'), true);
  assert.equal(shouldCreateEmailDelivery({ email_enabled: false }, 'care_task_due'), false);
  assert.equal(
    shouldCreateEmailDelivery({ email_enabled: true, disabled_types: ['care_task_due'] }, 'care_task_due'),
    false
  );
});

test('respects in-app preferences', () => {
  assert.equal(shouldCreateInAppNotification({ in_app_enabled: true }, 'care_task_due'), true);
  assert.equal(shouldCreateInAppNotification({ in_app_enabled: false }, 'care_task_due'), false);
});
