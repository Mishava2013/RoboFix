export function clampScore(score) {
  return Math.max(0, Math.min(100, Math.round(score)));
}

export function calculateHealthScore(breakdown) {
  const weights = {
    battery_score: 0.25,
    brush_score: 0.2,
    filter_score: 0.2,
    wheel_score: 0.15,
    sensor_score: 0.2
  };

  const weighted = Object.entries(weights).reduce((sum, [key, weight]) => {
    const value = typeof breakdown[key] === 'number' ? breakdown[key] : 70;
    return sum + value * weight;
  }, 0);

  return clampScore(weighted);
}
