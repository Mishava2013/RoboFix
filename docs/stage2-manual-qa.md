# Stage 2 Manual QA Matrix (Final)

## Persona scenarios

### Free user
- [ ] Confirm paid features are blocked.
- [ ] Confirm parts ordering is blocked.
- [ ] Confirm diagnostics still return deterministic output.

### Regular user
- [ ] Confirm manual parts ordering works.
- [ ] Confirm auto-order enable action is blocked.

### Pro user
- [ ] Confirm manual ordering works.
- [ ] Confirm auto-order flow works only with approved suppliers and enabled setting.

### Child-mode user
- [ ] Confirm manual order requires approval request when policy requires it.
- [ ] Confirm plan changes require approval when policy requires it.
- [ ] Confirm blocked message is clear and consistent.

### Admin user
- [ ] Confirm admin dashboard/parts/suppliers/orders are accessible.
- [ ] Confirm part/supplier deactivation actions work.
- [ ] Confirm order status updates work.

### Non-admin user
- [ ] Confirm admin route and admin service actions are blocked.

### Canceled billing user
- [ ] Confirm paid capabilities remain locked.

### past_due billing user
- [ ] Confirm paid capabilities remain locked and warning is shown.

## Cross-cutting checks
- [ ] Notification unread/read and mark-as-read actions work.
- [ ] Notification preference settings suppress delivery creation correctly.
- [ ] Account profile edit, password reset trigger, and support request form work.
- [ ] Data export endpoint/service returns complete JSON payload.
- [ ] Mobile sanity: admin table does not overflow viewport horizontally without scroll container.
- [ ] Branding consistency: "RoboFix" naming shown consistently.
