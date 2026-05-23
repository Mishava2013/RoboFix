export function isAdminRole(role) {
  return role === 'admin';
}

export function assertAdmin(role) {
  if (!isAdminRole(role)) {
    const error = new Error('Admin access required.');
    error.code = 'ADMIN_ACCESS_REQUIRED';
    throw error;
  }
}

export function ensureSupportedRobotType(robotType) {
  if (robotType !== 'robot_vacuum') {
    const error = new Error('Unsupported robot type for admin catalog actions.');
    error.code = 'UNSUPPORTED_ROBOT_TYPE';
    throw error;
  }
}
