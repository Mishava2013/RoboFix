# Stage 2.3 Notifications QA

## In-app center
- [ ] Bell shows unread count.
- [ ] Notifications screen lists unread/read with visible difference.
- [ ] Mark single notification as read works.
- [ ] Mark all as read works.
- [ ] Empty state renders when no notifications exist.

## Reminder generation
- [ ] Due care tasks generate `care_task_due` notifications.
- [ ] Scan reminders generate `scan_reminder` notifications.
- [ ] Reminder-disabled settings skip generation.

## Delivery queue
- [ ] Notification creation always records an in-app delivery.
- [ ] Email-enabled users get queued `pending` email delivery records.
- [ ] Email-disabled users do not get queued email delivery records.
