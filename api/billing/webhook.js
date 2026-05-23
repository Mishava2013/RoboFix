import { getStripeClient } from '../../src/lib/stripeClient.js';
import { createSubscriptionService } from '../../src/services/subscriptionService.js';
import { subscriptionEventRepository, userPlanRepository } from '../../src/lib/repositories.js';

const subscriptionService = createSubscriptionService({ userPlanRepository, subscriptionEventRepository });

function getRawBody(body) {
  if (Buffer.isBuffer(body)) {
    return body;
  }

  if (typeof body === 'string') {
    return Buffer.from(body);
  }

  return Buffer.from(JSON.stringify(body || {}));
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const signature = req.headers['stripe-signature'];

  try {
    const event = await getStripeClient().constructWebhookEvent(getRawBody(req.body), signature);
    const result = await subscriptionService.syncSubscriptionFromStripeEvent(event);

    return res.status(200).json({ received: true, result });
  } catch (error) {
    console.error('[billing:webhook] failed to process event safely', {
      message: error.message,
      code: error.code || 'WEBHOOK_ERROR'
    });

    return res.status(400).json({ error: error.message || 'Webhook processing failed' });
  }
}
