import { clampScore } from './healthScore.js';

export const SUPPORTED_ISSUES = [
  'dirty_brush',
  'clogged_filter',
  'weak_battery',
  'wheel_obstruction',
  'dirty_sensors',
  'poor_navigation',
  'low_suction'
];

function boolScore(value, points) {
  return value ? points : 0;
}

export function buildScoreBreakdown(input) {
  const symptoms = input.symptoms || {};
  const usage = input.usage_context || {};
  const history = input.last_scan_history || {};
  const care = input.completed_care_tasks || {};

  const battery_score = clampScore(
    90
      - boolScore(symptoms.short_runtime, 35)
      - boolScore(usage.usage_frequency === 'high', 12)
      - boolScore(history.weak_battery_recent, 12)
      + boolScore(care.recent_battery_check, 5)
  );

  const brush_score = clampScore(
    90
      - boolScore(symptoms.hair_tangles, 28)
      - boolScore(usage.has_pets, 15)
      - boolScore(history.dirty_brush_recent, 10)
      + boolScore(care.recent_brush_clean, 6)
  );

  const filter_score = clampScore(
    90
      - boolScore(symptoms.reduced_airflow, 30)
      - boolScore(usage.has_pets, 10)
      - boolScore(history.clogged_filter_recent, 10)
      + boolScore(care.recent_filter_clean, 8)
  );

  const wheel_score = clampScore(
    90
      - boolScore(symptoms.dragging_or_stuck, 30)
      - boolScore(usage.usage_frequency === 'high', 8)
      - boolScore(history.wheel_obstruction_recent, 10)
      + boolScore(care.recent_wheel_check, 6)
  );

  const sensor_score = clampScore(
    90
      - boolScore(symptoms.bumping_objects, 18)
      - boolScore(symptoms.misses_rooms, 18)
      - boolScore(history.dirty_sensors_recent, 10)
      + boolScore(care.recent_sensor_clean, 6)
  );

  return { battery_score, brush_score, filter_score, wheel_score, sensor_score };
}

export function detectIssues(input, breakdown) {
  const symptoms = input.symptoms || {};
  const issues = [];

  if (breakdown.brush_score <= 65 || symptoms.hair_tangles) issues.push('dirty_brush');
  if (breakdown.filter_score <= 65 || symptoms.reduced_airflow) issues.push('clogged_filter');
  if (breakdown.battery_score <= 65 || symptoms.short_runtime) issues.push('weak_battery');
  if (breakdown.wheel_score <= 65 || symptoms.dragging_or_stuck) issues.push('wheel_obstruction');
  if (breakdown.sensor_score <= 65 || symptoms.bumping_objects) issues.push('dirty_sensors');
  if (symptoms.misses_rooms) issues.push('poor_navigation');
  if (symptoms.reduced_airflow && symptoms.poor_pickup) issues.push('low_suction');

  const unique = [...new Set(issues)].filter((issue) => SUPPORTED_ISSUES.includes(issue));
  return unique.slice(0, 3);
}

export function calculateConfidenceScore(input, issueCode) {
  const symptoms = input.symptoms || {};
  const issueSignalMap = {
    dirty_brush: Number(Boolean(symptoms.hair_tangles)) + Number(Boolean(symptoms.noisy_brush)),
    clogged_filter: Number(Boolean(symptoms.reduced_airflow)) + Number(Boolean(symptoms.dust_leakage)),
    weak_battery: Number(Boolean(symptoms.short_runtime)) + Number(Boolean(symptoms.frequent_recharge)),
    wheel_obstruction: Number(Boolean(symptoms.dragging_or_stuck)),
    dirty_sensors: Number(Boolean(symptoms.bumping_objects)) + Number(Boolean(symptoms.edge_errors)),
    poor_navigation: Number(Boolean(symptoms.misses_rooms)) + Number(Boolean(symptoms.map_confusion)),
    low_suction: Number(Boolean(symptoms.poor_pickup)) + Number(Boolean(symptoms.reduced_airflow))
  };

  const signalCount = issueSignalMap[issueCode] || 0;
  return clampScore(55 + signalCount * 18);
}
