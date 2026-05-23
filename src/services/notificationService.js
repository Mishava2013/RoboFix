import { getNotificationCopy } from '../lib/notificationCopy.js';
import {
  isSupportedNotificationType,
  shouldCreateEmailDelivery,
  shouldCreateInAppNotification
} from '../lib/notificationRules.js';

export function createNotificationService({ notificationRepository, deliveryRepository, preferencesRepository }) {
  async function createNotification(userId, type, data = {}) {
    if (!isSupportedNotificationType(type)) {
      const error = new Error(`Unsupported notification type: ${type}`);
      error.code = 'UNSUPPORTED_NOTIFICATION_TYPE';
      throw error;
    }

    const preferences = (await preferencesRepository.getByUserId(userId)) || {
      in_app_enabled: true,
      email_enabled: false,
      disabled_types: []
    };

    if (!shouldCreateInAppNotification(preferences, type)) {
      return { skipped: true, reason: 'IN_APP_DISABLED' };
    }

    const copy = getNotificationCopy(type, data);
    const notification = await notificationRepository.insert({
      user_id: userId,
      type,
      title: copy.title,
      body: copy.body,
      metadata: data.metadata || {}
    });

    await deliveryRepository.insert({
      notification_id: notification.id,
      channel: 'in_app',
      status: 'sent',
      delivered_at: new Date().toISOString()
    });

    if (shouldCreateEmailDelivery(preferences, type)) {
      await deliveryRepository.insert({
        notification_id: notification.id,
        channel: 'email',
        status: 'pending'
      });
    }

    return notification;
  }

  return {
    createNotification,
    listNotifications(userId) {
      return notificationRepository.listByUserId(userId);
    },
    markAsRead(notificationId) {
      return notificationRepository.markRead(notificationId);
    },
    markAllAsRead(userId) {
      return notificationRepository.markAllRead(userId);
    },
    countUnread(userId) {
      return notificationRepository.countUnread(userId);
    }
  };
}
