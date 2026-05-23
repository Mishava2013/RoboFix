import test from 'node:test';
import assert from 'node:assert/strict';
import { createReminderSchedulerService } from '../reminderSchedulerService.js';

test('createDueTaskNotifications respects reminder settings', async () => {
  const calls = [];
  const service = createReminderSchedulerService({
    careTaskRepository: {
      async listDueTasks() {
        return [
          { id: 't1', user_id: 'u1', name: 'Filter cleaning', reminders_enabled: true },
          { id: 't2', user_id: 'u1', name: 'Brush check', reminders_enabled: false }
        ];
      }
    },
    scanReminderRepository: {
      async listDueScanReminders() { return []; }
    },
    notificationService: {
      async createNotification(userId, type) {
        calls.push({ userId, type });
        return { ok: true };
      }
    }
  });

  const result = await service.createDueTaskNotifications();
  assert.equal(calls.length, 1);
  assert.equal(calls[0].type, 'care_task_due');
  assert.equal(result.length, 2);
});

test('createScanReminderNotifications generates scan reminders', async () => {
  const calls = [];
  const service = createReminderSchedulerService({
    careTaskRepository: { async listDueTasks() { return []; } },
    scanReminderRepository: {
      async listDueScanReminders() {
        return [{ id: 'r1', user_id: 'u1', reminders_enabled: true }];
      }
    },
    notificationService: {
      async createNotification(userId, type) {
        calls.push({ userId, type });
        return { ok: true };
      }
    }
  });

  await service.createScanReminderNotifications();
  assert.equal(calls.length, 1);
  assert.equal(calls[0].type, 'scan_reminder');
});
