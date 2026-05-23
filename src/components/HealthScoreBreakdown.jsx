import React from 'react';

export function HealthScoreBreakdown({ breakdown }) {
  return (
    <ul>
      <li>Battery: {breakdown.battery_score}</li>
      <li>Brush: {breakdown.brush_score}</li>
      <li>Filter: {breakdown.filter_score}</li>
      <li>Wheel: {breakdown.wheel_score}</li>
      <li>Sensors: {breakdown.sensor_score}</li>
    </ul>
  );
}
