export function getSeverityFromScore(score) {
  if (score <= 35) return 'high';
  if (score <= 65) return 'medium';
  return 'low';
}
