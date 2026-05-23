const repairStepsByIssue = {
  dirty_brush: ['Remove brush roller', 'Cut and remove wrapped hair', 'Reinstall brush and run quick test'],
  clogged_filter: ['Remove filter', 'Shake out debris', 'Replace filter if airflow remains weak'],
  weak_battery: ['Check charging contacts', 'Run full charge cycle', 'Replace battery if runtime stays low'],
  wheel_obstruction: ['Flip robot safely', 'Clear wheel obstruction', 'Confirm free wheel movement'],
  dirty_sensors: ['Power off robot', 'Wipe sensors with soft cloth', 'Retry navigation scan'],
  poor_navigation: ['Clear floor obstacles', 'Clean cliff/wall sensors', 'Re-map room if needed'],
  low_suction: ['Empty dust bin', 'Clean filter and air path', 'Inspect brush and intake blockages']
};

export function getRepairSteps(issueCode) {
  return repairStepsByIssue[issueCode] || ['Review care checklist', 'Run scan again'];
}
