export const NOTIFICATION_TYPES = new Set([
  'care_task_due',
  'scan_reminder',
  'order_created',
  'order_status_changed',
  'billing_status_changed',
  'auto_order_created',
  'account_notice'
]);

export function isSupportedNotificationType(type) {
  return NOTIFICATION_TYPES.has(type);
}

export function shouldCreateEmailDelivery(preferences = {}, type) {
  if (!preferences.email_enabled) {
    return false;
  }

  if (Array.isArray(preferences.disabled_types)) {
    return !preferences.disabled_types.includes(type);
  }

  return true;
}

export function shouldCreateInAppNotification(preferences = {}, type) {
  if (preferences.in_app_enabled === false) {
    return false;
  }

  if (Array.isArray(preferences.disabled_types)) {
    return !preferences.disabled_types.includes(type);
  }

  return true;
}
