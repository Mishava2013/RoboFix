import test from 'node:test';
import assert from 'node:assert/strict';
import { getPublicRuntimeConfig, validateResendEnvForEmail, validateStripeEnvForBilling, validateSupabaseEnv } from '../env.js';

function withEnv(next, fn) {
  const backup = { ...process.env };
  process.env = { ...process.env, ...next };
  try {
    fn();
  } finally {
    process.env = backup;
  }
}

test('missing required stripe vars produce useful errors', () => {
  withEnv({ STRIPE_SECRET_KEY: '', STRIPE_REGULAR_PRICE_ID: '', STRIPE_PRO_PRICE_ID: '', PUBLIC_APP_URL: '' }, () => {
    assert.throws(() => validateStripeEnvForBilling(), /Missing STRIPE_SECRET_KEY/);
  });
});

test('EMAIL_ENABLED=true without RESEND_API_KEY fails clearly', () => {
  withEnv({ EMAIL_ENABLED: 'true', EMAIL_TEST_MODE: 'false', RESEND_API_KEY: '', EMAIL_FROM: 'a@b.com', EMAIL_REPLY_TO: 'r@b.com' }, () => {
    assert.throws(() => validateResendEnvForEmail(), /RESEND_API_KEY is missing/);
  });
});

test('public config does not expose secrets', () => {
  withEnv({ PUBLIC_APP_URL: 'http://localhost:5173', PUBLIC_STRIPE_PUBLISHABLE_KEY: 'pk_test_123', STRIPE_SECRET_KEY: 'sk_test_123' }, () => {
    const config = getPublicRuntimeConfig();
    assert.equal('STRIPE_SECRET_KEY' in config, false);
    assert.equal(config.PUBLIC_STRIPE_PUBLISHABLE_KEY, 'pk_test_123');
  });
});

test('missing supabase vars produce useful errors', () => {
  withEnv({ SUPABASE_URL: '', SUPABASE_ANON_KEY: '' }, () => {
    assert.throws(() => validateSupabaseEnv(), /Missing SUPABASE_URL/);
  });
});
