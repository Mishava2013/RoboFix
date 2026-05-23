import { createBillingService } from '../../src/services/billingService.js';
import { userPlanRepository } from '../../src/lib/repositories.js';

const billingService = createBillingService({ userPlanRepository });

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const { userId } = req.body || {};
    const session = await billingService.createCustomerPortalSession(userId);
    return res.status(200).json({ url: session.url });
  } catch (error) {
    console.error('[billing:create-portal-session] failed', { message: error.message, code: error.code });
    return res.status(error.status || 500).json({ error: error.message, code: error.code || 'INTERNAL_ERROR' });
  }
}
