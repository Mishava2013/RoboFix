# Stage 2.1 Billing (Stripe) Implementation

## Scope
This stage adds real subscription billing enforcement for `free`, `regular`, and `pro` plans only.

## Setup steps
1. Install dependencies for your app runtime (Stripe SDK optional if replacing mock client).
2. Copy `.env.example` to `.env`.
3. Fill in Stripe and app URL values.
4. Run Supabase migration `supabase/migrations/002_billing.sql`.
5. Start your API/server and expose webhook endpoint for local testing.

## Environment variables
- `STRIPE_SECRET_KEY`: Stripe Dashboard > Developers > API keys.
- `STRIPE_WEBHOOK_SECRET`: Stripe Dashboard > Developers > Webhooks endpoint signing secret.
- `STRIPE_REGULAR_PRICE_ID`: Stripe recurring Price ID tied to Regular plan.
- `STRIPE_PRO_PRICE_ID`: Stripe recurring Price ID tied to Pro plan.
- `STRIPE_CUSTOMER_PORTAL_RETURN_URL`: Return URL after customer exits Stripe billing portal.
- `PUBLIC_STRIPE_PUBLISHABLE_KEY`: Publishable key for client-side Stripe integrations.
- `PUBLIC_APP_URL`: Public application origin used for checkout redirect URLs.

## Stripe products/prices setup
1. Create product **Regular** with one recurring monthly price.
2. Create product **Pro** with one recurring monthly price.
3. Copy each price id into `STRIPE_REGULAR_PRICE_ID` and `STRIPE_PRO_PRICE_ID`.
4. Do not create or map any other plans for Stage 2.1.

## Webhook setup
1. Configure webhook endpoint at `/api/billing/webhook`.
2. Subscribe to events:
   - `checkout.session.completed`
   - `customer.subscription.created`
   - `customer.subscription.updated`
   - `customer.subscription.deleted`
   - `invoice.payment_failed`
3. Copy signing secret into `STRIPE_WEBHOOK_SECRET`.

## Local testing instructions
1. Create a free user with a `user_plans` row.
2. Call `POST /api/billing/create-checkout-session` with `targetPlan: regular`.
3. Complete checkout with Stripe test card.
4. Send webhook event to `/api/billing/webhook` and verify `user_plans` updates.
5. Set subscription to `past_due` and confirm paid features lock.

## Limitations
- Checkout/portal client in `src/lib/stripeClient.js` is a safe mock adapter and should be swapped with the official Stripe SDK in production runtime.
- This stage intentionally excludes ordering, notifications, admin tooling, business/DIY/recovery/enterprise plans, and non-vacuum robot types.
