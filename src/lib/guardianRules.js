export function isChildModeEnabled(settings = {}) {
  return settings.child_mode === true;
}

export function requiresGuardianApproval(settings = {}, actionType) {
  if (!isChildModeEnabled(settings)) {
    return false;
  }

  const policy = settings.approval_policy || {
    manual_order: true,
    auto_order_enable: true,
    plan_change: true
  };

  return policy[actionType] === true;
}

export function getBlockedMessage(actionType) {
  const map = {
    manual_order: 'Manual orders require guardian approval in child safe mode.',
    auto_order_enable: 'Enabling auto-order requires guardian approval in child safe mode.',
    plan_change: 'Plan changes require guardian approval in child safe mode.'
  };

  return map[actionType] || 'This action requires guardian approval.';
}
