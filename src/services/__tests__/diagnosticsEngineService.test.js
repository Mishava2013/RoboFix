import test from 'node:test';
import assert from 'node:assert/strict';
import { createDiagnosticsEngineService } from '../diagnosticsEngineService.js';

function buildService() {
  const scanRepository = {
    async insertScoreBreakdown() {},
    async replaceScanIssues() {},
    async updateScanResult(scanId, payload) { return { scanId, ...payload }; }
  };

  const partsSuggestionService = {
    getPartsForIssues(issueCodes) {
      return issueCodes.map((issue) => ({ issue, part: `${issue}_part` }));
    }
  };

  const careCalendarService = {
    getRecommendations(issueCodes) {
      return issueCodes.map((issue) => `${issue}_schedule`);
    }
  };

  return createDiagnosticsEngineService({ scanRepository, partsSuggestionService, careCalendarService });
}

const scanInput = {
  robot_type: 'robot_vacuum',
  symptoms: { short_runtime: true, reduced_airflow: true, poor_pickup: true },
  usage_context: { usage_frequency: 'high', has_pets: true },
  last_scan_history: { weak_battery_recent: true },
  completed_care_tasks: {}
};

test('runDeterministicDiagnostics returns consistent output', () => {
  const service = buildService();
  const first = service.runDeterministicDiagnostics(scanInput, 'pro');
  const second = service.runDeterministicDiagnostics(scanInput, 'pro');

  assert.deepEqual(first, second);
  assert.equal(typeof first.health_score, 'number');
  assert.equal(first.likely_issues.length >= 1 && first.likely_issues.length <= 3, true);
});

test('free plan returns no related parts suggestions', () => {
  const service = buildService();
  const result = service.runDeterministicDiagnostics(scanInput, 'free');
  assert.deepEqual(result.related_parts_suggestions, []);
});
