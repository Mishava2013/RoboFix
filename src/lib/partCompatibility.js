export function isRobotVacuum(robot = {}) {
  return robot.robot_type === 'robot_vacuum';
}

export function isPartCompatibleWithRobot(part, robot = {}) {
  if (!part || !isRobotVacuum(robot)) {
    return false;
  }

  const brandOk = !part.compatible_brands?.length || part.compatible_brands.includes(robot.brand);
  const modelOk = !part.compatible_models?.length || part.compatible_models.includes(robot.model);

  return brandOk && modelOk;
}

export function toSuggestionPartTypes(scanIssueOrPartSuggestion = '') {
  const key = scanIssueOrPartSuggestion.toLowerCase();

  if (key.includes('battery')) return ['battery'];
  if (key.includes('brush')) return ['main_brush', 'side_brush'];
  if (key.includes('wheel')) return ['wheel'];
  if (key.includes('sensor')) return ['sensor_cleaning_kit'];
  return ['filter', 'main_brush', 'side_brush'];
}
