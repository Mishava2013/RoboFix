export function createScanTrendService({ scanRepository }) {
  function direction(delta) {
    if (delta > 3) return 'improving';
    if (delta < -3) return 'declining';
    return 'stable';
  }

  return {
    async getHealthTrend(userId, limit = 5) {
      const scans = await scanRepository.listRecentScans(userId, limit);
      if (scans.length < 2) {
        return { trend: 'stable', delta: 0, scans };
      }

      const latest = scans[0].health_score;
      const oldest = scans[scans.length - 1].health_score;
      const delta = latest - oldest;

      return {
        trend: direction(delta),
        delta,
        scans
      };
    }
  };
}
