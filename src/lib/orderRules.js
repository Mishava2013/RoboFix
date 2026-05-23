const ORDERABLE_PLANS = new Set(['regular', 'pro']);

export function canAccessPartsSuggestions(planCode) {
  return ORDERABLE_PLANS.has(planCode);
}

export function canCreateManualOrder(planCode) {
  return ORDERABLE_PLANS.has(planCode);
}

export function canEnableAutoOrder(planCode, settings = {}) {
  return planCode === 'pro' && settings.auto_order_enabled === true;
}

export function assertManualOrderAllowed(planCode) {
  if (!canCreateManualOrder(planCode)) {
    const error = new Error('Plan does not allow ordering.');
    error.code = 'ORDER_NOT_ALLOWED';
    throw error;
  }
}
