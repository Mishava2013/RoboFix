# Stage 2.3 Notifications

## Scope
Stage 2.3 adds persisted in-app notifications and an email-ready delivery queue for reminder/event notifications.

## Supported notification types
- care_task_due
- scan_reminder
- order_created
- order_status_changed
- billing_status_changed
- auto_order_created
- account_notice

## Database
Run migration:
- `supabase/migrations/004_notifications.sql`

Tables:
- `notifications`
- `notification_deliveries`

## Delivery model
- In-app deliveries are recorded as `sent` immediately for created notifications.
- Email deliveries are queued as `pending` when preferences allow email.
- `emailDeliveryService` is a queue/status service (no SMTP transport included in Stage 2.3).

## Preferences behavior
- `in_app_enabled = false` skips notification creation.
- `email_enabled = true` queues email delivery records.
- `disabled_types` can suppress both in-app and email delivery for selected types.

## Integration notes
- Hook order/billing/auto-order events to `notificationService.createNotification(...)` from the existing service layer.
- Use scheduler service for due task and scan reminder batches.
