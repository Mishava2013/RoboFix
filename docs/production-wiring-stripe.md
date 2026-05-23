# Production Wiring (Stripe test mode)

This project uses Stripe for subscription billing in **test mode only**.

## 1) Create test products and prices
1. Open Stripe Dashboard and switch to **Test mode**.
2. Create product: **RoboFix Regular**.
3. Create recurring monthly price for Regular and copy the price id (`price_...`) into `STRIPE_REGULAR_PRICE_ID`.
4. Create product: **RoboFix Pro**.
5. Create recurring monthly price for Pro and copy into `STRIPE_PRO_PRICE_ID`.

## 2) Configure `.env`
Set:
- `STRIPE_SECRET_KEY`
- `STRIPE_REGULAR_PRICE_ID`
- `STRIPE_PRO_PRICE_ID`
- `STRIPE_CUSTOMER_PORTAL_RETURN_URL`
- `PUBLIC_APP_URL`
- `PUBLIC_STRIPE_PUBLISHABLE_KEY`

## 3) Webhook setup for local testing
1. Install Stripe CLI.
2. Run listener:
   `stripe listen --forward-to localhost:3000/api/billing/webhook`
3. Copy webhook signing secret and set `STRIPE_WEBHOOK_SECRET`.

## 4) Test scenarios
- **Successful checkout**: start checkout for Regular/Pro and complete payment in Stripe test checkout.
- **Canceled checkout**: start checkout and cancel before payment confirmation.
- **Failed payment**: in test mode, trigger `invoice.payment_failed` for a subscription.
- **Customer portal**: open portal for a user with `stripe_customer_id`.

## 5) Handled webhook events
- `checkout.session.completed`
- `customer.subscription.created`
- `customer.subscription.updated`
- `customer.subscription.deleted`
- `invoice.payment_failed`

## 6) Not included yet
- Coupon/promo-code flows
- Proration customization
- Tax setup automation
- Multi-product / non-consumer plan families
