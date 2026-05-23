import test from 'node:test';
import assert from 'node:assert/strict';
import { createNotificationService } from '../notificationService.js';

function buildNotificationRepo() {
  const rows = [];
  return {
    async insert(payload) {
      const row = { ...payload, id: `n_${rows.length + 1}`, created_at: new Date().toISOString(), read_at: null };
      rows.push(row);
      return row;
    },
    async listByUserId(userId) {
      return rows.filter((r) => r.user_id === userId);
    },
    async markRead(id) {
      const row = rows.find((r) => r.id === id);
      row.read_at = new Date().toISOString();
      return row;
    },
    async markAllRead(userId) {
      rows.filter((r) => r.user_id === userId).forEach((r) => { r.read_at = new Date().toISOString(); });
      return true;
    },
    async countUnread(userId) {
      return rows.filter((r) => r.user_id === userId && !r.read_at).length;
    }
  };
}

function buildDeliveryRepo() {
  const rows = [];
  return {
    async insert(payload) {
      const row = { ...payload, id: `d_${rows.length + 1}` };
      rows.push(row);
      return row;
    },
    rows
  };
}

test('creates in-app and optional email delivery based on preferences', async () => {
  const notificationRepository = buildNotificationRepo();
  const deliveryRepository = buildDeliveryRepo();
  const preferencesRepository = { async getByUserId() { return { in_app_enabled: true, email_enabled: true }; } };

  const service = createNotificationService({ notificationRepository, deliveryRepository, preferencesRepository });
  await service.createNotification('u1', 'care_task_due', { metadata: { taskId: 't1' } });

  assert.equal(await service.countUnread('u1'), 1);
  assert.equal(deliveryRepository.rows.length, 2);
});

test('mark read and mark all read update unread count', async () => {
  const notificationRepository = buildNotificationRepo();
  const deliveryRepository = buildDeliveryRepo();
  const preferencesRepository = { async getByUserId() { return { in_app_enabled: true, email_enabled: false }; } };

  const service = createNotificationService({ notificationRepository, deliveryRepository, preferencesRepository });
  const n1 = await service.createNotification('u1', 'scan_reminder', {});
  await service.createNotification('u1', 'account_notice', {});

  await service.markAsRead(n1.id);
  assert.equal(await service.countUnread('u1'), 1);

  await service.markAllAsRead('u1');
  assert.equal(await service.countUnread('u1'), 0);
});
