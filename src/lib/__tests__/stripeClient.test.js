import test from 'node:test';
import assert from 'node:assert/strict';
import { getStripeClient } from '../stripeClient.js';

process.env.STRIPE_SECRET_KEY = 'sk_test_123';
process.env.STRIPE_WEBHOOK_SECRET = 'whsec_test_123';
process.env.STRIPE_REGULAR_PRICE_ID = 'price_regular';
process.env.STRIPE_PRO_PRICE_ID = 'price_pro';
process.env.PUBLIC_APP_URL = 'http://localhost:5173';

test('webhook rejects invalid signature', async () => {
  await assert.rejects(
    () => getStripeClient().constructWebhookEvent(Buffer.from('{}'), ''),
    /Missing Stripe webhook signature/
  );
});
