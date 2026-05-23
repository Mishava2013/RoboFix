function readEnv(name) {
  return process.env[name];
}

export function isTrue(value) {
  return String(value).toLowerCase() === 'true';
}

export function requireEnv(name, message) {
  const value = readEnv(name);
  if (!value) {
    throw new Error(message || `Missing ${name}.`);
  }
  return value;
}

export function validatePublicEnv() {
  return {
    NODE_ENV: readEnv('NODE_ENV') || 'development',
    APP_ENV: readEnv('APP_ENV') || 'development',
    PUBLIC_APP_URL: requireEnv('PUBLIC_APP_URL', 'Missing PUBLIC_APP_URL. Add it to .env for app redirects.'),
    PUBLIC_STRIPE_PUBLISHABLE_KEY: readEnv('PUBLIC_STRIPE_PUBLISHABLE_KEY') || ''
  };
}

export function validateSupabaseEnv() {
  return {
    SUPABASE_URL: requireEnv('SUPABASE_URL', 'Missing SUPABASE_URL. Add it to .env for Supabase.'),
    SUPABASE_ANON_KEY: requireEnv('SUPABASE_ANON_KEY', 'Missing SUPABASE_ANON_KEY. Add it to .env for Supabase.')
  };
}

export function validateStripeEnvForBilling() {
  return {
    STRIPE_SECRET_KEY: requireEnv('STRIPE_SECRET_KEY', 'Missing STRIPE_SECRET_KEY. Add it to .env for billing.'),
    STRIPE_REGULAR_PRICE_ID: requireEnv('STRIPE_REGULAR_PRICE_ID', 'Missing STRIPE_REGULAR_PRICE_ID. Add it to .env for billing.'),
    STRIPE_PRO_PRICE_ID: requireEnv('STRIPE_PRO_PRICE_ID', 'Missing STRIPE_PRO_PRICE_ID. Add it to .env for billing.'),
    PUBLIC_APP_URL: requireEnv('PUBLIC_APP_URL', 'Missing PUBLIC_APP_URL. Add it to .env for billing redirects.')
  };
}

export function validateStripeWebhookEnv() {
  return {
    STRIPE_SECRET_KEY: requireEnv('STRIPE_SECRET_KEY', 'Missing STRIPE_SECRET_KEY. Add it to .env for billing.'),
    STRIPE_WEBHOOK_SECRET: requireEnv('STRIPE_WEBHOOK_SECRET', 'Missing STRIPE_WEBHOOK_SECRET. Add it to .env for billing webhooks.')
  };
}

export function getEmailConfig() {
  return {
    enabled: isTrue(readEnv('EMAIL_ENABLED') || 'false'),
    testMode: isTrue(readEnv('EMAIL_TEST_MODE') || 'true'),
    from: readEnv('EMAIL_FROM') || '',
    replyTo: readEnv('EMAIL_REPLY_TO') || '',
    resendApiKey: readEnv('RESEND_API_KEY') || '',
    safeRecipient: readEnv('EMAIL_TEST_RECIPIENT') || ''
  };
}

export function validateResendEnvForEmail() {
  const email = getEmailConfig();
  if (!email.enabled) {
    return email;
  }

  if (!email.resendApiKey) {
    throw new Error('EMAIL_ENABLED=true but RESEND_API_KEY is missing.');
  }

  if (!email.from) {
    throw new Error('EMAIL_ENABLED=true but EMAIL_FROM is missing.');
  }

  if (!email.replyTo) {
    throw new Error('EMAIL_ENABLED=true but EMAIL_REPLY_TO is missing.');
  }

  return email;
}

export function getPublicRuntimeConfig() {
  const publicEnv = validatePublicEnv();
  return {
    NODE_ENV: publicEnv.NODE_ENV,
    APP_ENV: publicEnv.APP_ENV,
    PUBLIC_APP_URL: publicEnv.PUBLIC_APP_URL,
    PUBLIC_STRIPE_PUBLISHABLE_KEY: publicEnv.PUBLIC_STRIPE_PUBLISHABLE_KEY
  };
}
