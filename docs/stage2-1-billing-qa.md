# Stage 2.1 Billing QA Checklist

## Free user QA
- [ ] User on `free` sees current plan and `$0`.
- [ ] Free user cannot accidentally create Stripe checkout for free plan.
- [ ] Free feature access remains available.

## Regular upgrade QA
- [ ] User can start checkout for Regular.
- [ ] `checkout.session.completed` maps to `regular`.
- [ ] Regular-only features unlock only when billing status is `active` or `trialing`.

## Pro upgrade QA
- [ ] User can start checkout for Pro.
- [ ] `customer.subscription.updated` with Pro price maps to `pro`.
- [ ] Pro-only features unlock only when billing status is `active` or `trialing`.

## Cancel subscription QA
- [ ] `customer.subscription.deleted` downgrades user access safely.
- [ ] UI shows warning for `canceled` state.

## past_due simulation QA
- [ ] Trigger `invoice.payment_failed` and verify `billing_status` reflects payment issue.
- [ ] Confirm paid feature access is blocked for `past_due`.
