export function canPerformActionWithoutApproval(settings = {}, actionType) {
  if (settings.child_mode !== true) {
    return true;
  }

  const policy = settings.approval_policy || {};
  return policy[actionType] !== true;
}

export function isApprovalResolved(status) {
  return ['approved', 'denied', 'expired'].includes(status);
}

export function assertAllowedApprovalType(type) {
  if (!['manual_order', 'auto_order_enable', 'plan_change'].includes(type)) {
    const error = new Error(`Unsupported approval type: ${type}`);
    error.code = 'UNSUPPORTED_APPROVAL_TYPE';
    throw error;
  }
}
