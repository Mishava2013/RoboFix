export function createReminderSchedulerService({ careTaskRepository, scanReminderRepository, notificationService }) {
  async function findDueCareTasks() {
    return careTaskRepository.listDueTasks();
  }

  async function createDueTaskNotifications() {
    const dueTasks = await findDueCareTasks();
    const results = [];

    for (const task of dueTasks) {
      if (task.reminders_enabled === false) {
        results.push({ skipped: true, reason: 'REMINDER_DISABLED', taskId: task.id });
        continue;
      }

      results.push(
        await notificationService.createNotification(task.user_id, 'care_task_due', {
          metadata: { taskId: task.id },
          body: `Care task "${task.name}" is due for your robot vacuum.`
        })
      );
    }

    return results;
  }

  async function createScanReminderNotifications() {
    const reminders = await scanReminderRepository.listDueScanReminders();
    const results = [];

    for (const reminder of reminders) {
      if (reminder.reminders_enabled === false) {
        results.push({ skipped: true, reason: 'REMINDER_DISABLED', reminderId: reminder.id });
        continue;
      }

      results.push(
        await notificationService.createNotification(reminder.user_id, 'scan_reminder', {
          metadata: { reminderId: reminder.id },
          body: 'Scheduled scan reminder: run a quick robot vacuum health scan today.'
        })
      );
    }

    return results;
  }

  return {
    findDueCareTasks,
    createDueTaskNotifications,
    createScanReminderNotifications
  };
}
