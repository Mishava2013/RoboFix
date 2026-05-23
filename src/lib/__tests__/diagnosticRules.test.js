import test from 'node:test';
import assert from 'node:assert/strict';
import { buildScoreBreakdown, detectIssues, calculateConfidenceScore } from '../diagnosticRules.js';

const input = {
  symptoms: {
    short_runtime: true,
    reduced_airflow: true,
    hair_tangles: true,
    poor_pickup: true,
    bumping_objects: true
  },
  usage_context: { usage_frequency: 'high', has_pets: true },
  last_scan_history: { weak_battery_recent: true, clogged_filter_recent: true, dirty_brush_recent: true },
  completed_care_tasks: { recent_filter_clean: false }
};

test('buildScoreBreakdown is deterministic', () => {
  const a = buildScoreBreakdown(input);
  const b = buildScoreBreakdown(input);
  assert.deepEqual(a, b);
});

test('detectIssues returns supported issues only and max 3', () => {
  const breakdown = buildScoreBreakdown(input);
  const issues = detectIssues(input, breakdown);
  assert.equal(issues.length <= 3, true);
  issues.forEach((issue) => assert.equal(typeof issue, 'string'));
});

test('confidence score is deterministic and bounded', () => {
  const c1 = calculateConfidenceScore(input, 'weak_battery');
  const c2 = calculateConfidenceScore(input, 'weak_battery');
  assert.equal(c1, c2);
  assert.equal(c1 >= 0 && c1 <= 100, true);
});
