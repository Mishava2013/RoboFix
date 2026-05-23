import { createBillingService } from '../../src/services/billingService.js';
import { profileRepository, userPlanRepository } from '../../src/lib/repositories.js';

const billingService = createBillingService({ userPlanRepository, profileRepository });

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const { userId, targetPlan } = req.body || {};
    const session = await billingService.createCheckoutSession(userId, targetPlan);
    return res.status(200).json({ sessionId: session.id, url: session.url });
  } catch (error) {
    console.error('[billing:create-checkout-session] failed', { message: error.message, code: error.code });
    return res.status(error.status || 500).json({ error: error.message, code: error.code || 'INTERNAL_ERROR' });
  }
}
