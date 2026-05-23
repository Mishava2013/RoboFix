# Production Wiring QA Checklist

## Stripe QA
- [ ] Free plan cannot start checkout
- [ ] Regular checkout starts
- [ ] Pro checkout starts
- [ ] Webhook updates `user_plans` fields correctly
- [ ] Customer portal opens for paid users with Stripe customer id
- [ ] Canceled subscription locks paid features
- [ ] Failed payment locks paid features

## Email QA
- [ ] `EMAIL_ENABLED=false` skips safely
- [ ] `EMAIL_TEST_MODE=true` behaves safely
- [ ] Notification email queue entries are created
- [ ] Delivery status updates to sent/failed/skipped
- [ ] Email preferences block unwanted sends
