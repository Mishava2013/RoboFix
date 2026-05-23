import { createEmailClient } from '../lib/emailClient.js';
import { renderEmailTemplate } from '../lib/emailTemplates.js';

function summarizeError(error) {
  return error?.message || String(error);
}

export function createEmailDeliveryService({
  deliveryRepository,
  notificationRepository,
  preferencesRepository,
  profileRepository,
  emailClient = createEmailClient()
}) {
  return {
    async sendTransactionalEmail({ to, subject, html, text, metadata }) {
      return emailClient.send({ to, subject, html, text, metadata });
    },

    async queueEmailDelivery(notificationId) {
      const existing = await deliveryRepository.findPendingByNotificationId?.(notificationId, 'email');
      if (existing) {
        return existing;
      }

      return deliveryRepository.insert({
        notification_id: notificationId,
        channel: 'email',
        status: 'pending'
      });
    },

    async markDeliverySent(deliveryId, providerMessageId) {
      return deliveryRepository.update(deliveryId, {
        status: 'sent',
        provider_message_id: providerMessageId || null,
        attempted_at: new Date().toISOString(),
        delivered_at: new Date().toISOString(),
        error_message: null
      });
    },

    async markDeliveryFailed(deliveryId, error) {
      return deliveryRepository.update(deliveryId, {
        status: 'failed',
        attempted_at: new Date().toISOString(),
        error_message: summarizeError(error)
      });
    },

    async sendNotificationEmail(notificationId) {
      const notification = await notificationRepository.getById(notificationId);
      if (!notification) {
        return { skipped: true, reason: 'NOTIFICATION_NOT_FOUND' };
      }

      const preferences = await preferencesRepository.getByUserId(notification.user_id);
      if (!preferences?.email_enabled) {
        return { skipped: true, reason: 'EMAIL_PREFERENCE_DISABLED' };
      }

      if ((preferences.disabled_types || []).includes(notification.type)) {
        return { skipped: true, reason: 'NOTIFICATION_TYPE_DISABLED' };
      }

      const profile = await profileRepository.getByUserId(notification.user_id);
      if (!profile?.email) {
        return { skipped: true, reason: 'MISSING_EMAIL' };
      }

      const template = renderEmailTemplate(notification.type, {
        ...notification.metadata,
        message: notification.body
      });

      return this.sendTransactionalEmail({
        to: profile.email,
        subject: template.subject,
        html: template.html,
        text: template.text,
        metadata: {
          notificationId,
          userId: notification.user_id,
          type: notification.type
        }
      });
    },

    async processPendingEmailDeliveries(limit = 50) {
      const pending = await deliveryRepository.listPendingEmail(limit);
      const results = [];

      for (const delivery of pending) {
        try {
          const result = await this.sendNotificationEmail(delivery.notification_id);

          if (result?.skipped) {
            await deliveryRepository.update(delivery.id, {
              status: 'skipped',
              attempted_at: new Date().toISOString(),
              error_message: result.reason
            });
            results.push({ deliveryId: delivery.id, skipped: true, reason: result.reason });
            continue;
          }

          await this.markDeliverySent(delivery.id, result?.id || null);
          results.push({ deliveryId: delivery.id, sent: true });
        } catch (error) {
          await this.markDeliveryFailed(delivery.id, error);
          results.push({ deliveryId: delivery.id, sent: false, error: summarizeError(error) });
        }
      }

      return results;
    }
  };
}
