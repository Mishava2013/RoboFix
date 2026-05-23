import test from 'node:test';
import assert from 'node:assert/strict';
import { createScanTrendService } from '../scanTrendService.js';

test('trend declines when latest lower than oldest', async () => {
  const service = createScanTrendService({
    scanRepository: {
      async listRecentScans() {
        return [
          { id: 's3', health_score: 60 },
          { id: 's2', health_score: 68 },
          { id: 's1', health_score: 75 }
        ];
      }
    }
  });

  const trend = await service.getHealthTrend('u1');
  assert.equal(trend.trend, 'declining');
  assert.equal(trend.delta, -15);
});

test('trend stable when insufficient data', async () => {
  const service = createScanTrendService({
    scanRepository: { async listRecentScans() { return [{ id: 's1', health_score: 75 }]; } }
  });

  const trend = await service.getHealthTrend('u1');
  assert.equal(trend.trend, 'stable');
  assert.equal(trend.delta, 0);
});
