import test from 'node:test';
import assert from 'node:assert/strict';
import { calculateHealthScore, clampScore } from '../healthScore.js';

test('clampScore limits range 0-100', () => {
  assert.equal(clampScore(-10), 0);
  assert.equal(clampScore(120), 100);
  assert.equal(clampScore(78.4), 78);
});

test('calculateHealthScore returns deterministic weighted score', () => {
  const breakdown = { battery_score: 80, brush_score: 70, filter_score: 60, wheel_score: 90, sensor_score: 75 };
  const first = calculateHealthScore(breakdown);
  const second = calculateHealthScore(breakdown);
  assert.equal(first, second);
  assert.equal(first, 75);
});
