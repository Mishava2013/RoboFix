# Production Wiring (Email via Resend)

RoboFix uses Resend because it has a simple official Node SDK and clean transactional email support.
Before real email testing, run npm install resend locally.

## 1) Get API key
1. Create a Resend account.
2. Create an API key.
3. Set `RESEND_API_KEY` in `.env`.

## 2) Verify sending domain
1. Add and verify your sending domain in Resend.
2. Set `EMAIL_FROM` to an address on that domain (example: `RoboFix <noreply@yourdomain.com>`).
3. Set `EMAIL_REPLY_TO` to your support mailbox.

## 3) Safe local/default mode
- Set `EMAIL_ENABLED=false` to disable actual sends.
- App will skip email delivery safely and keep queue records updated.

## 4) Test mode (`EMAIL_TEST_MODE=true`)
- With `EMAIL_ENABLED=true` and `EMAIL_TEST_MODE=true`, RoboFix simulates sending and logs a clear message.
- Optional: set `EMAIL_TEST_RECIPIENT` to allow only one recipient address while in test mode.

## 5) Enable real sending in test/staging
- Set `EMAIL_ENABLED=true`
- Set `EMAIL_TEST_MODE=false`
- Ensure `RESEND_API_KEY`, `EMAIL_FROM`, and `EMAIL_REPLY_TO` are configured.

## 6) Inspect queue/delivery state
Check `notification_deliveries` rows:
- `pending`
- `sent`
- `failed`
- `skipped`

## Known limitations
- No retry backoff scheduler yet
- No provider failover yet
- No template localization yet
