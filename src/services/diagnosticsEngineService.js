import { calculateHealthScore } from '../lib/healthScore.js';
import { calculateConfidenceScore, buildScoreBreakdown, detectIssues } from '../lib/diagnosticRules.js';
import { getSeverityFromScore } from '../lib/issueSeverity.js';
import { getRepairSteps } from '../lib/repairCopy.js';

const careCalendarByIssue = {
  dirty_brush: 'Brush clean every 7 days',
  clogged_filter: 'Filter clean every 10 days',
  weak_battery: 'Battery health check every 30 days',
  wheel_obstruction: 'Wheel check every 14 days',
  dirty_sensors: 'Sensor wipe every 7 days',
  poor_navigation: 'Navigation review every 14 days',
  low_suction: 'Suction path check every 10 days'
};

export function createDiagnosticsEngineService({ scanRepository, partsSuggestionService, careCalendarService }) {
  return {
    runDeterministicDiagnostics(scanInput, planCode = 'free') {
      if (scanInput.robot_type !== 'robot_vacuum') {
        const error = new Error('Unsupported robot type for diagnostics engine.');
        error.code = 'UNSUPPORTED_ROBOT_TYPE';
        throw error;
      }

      const scoreBreakdown = buildScoreBreakdown(scanInput);
      const healthScore = calculateHealthScore(scoreBreakdown);
      const issueCodes = detectIssues(scanInput, scoreBreakdown);

      const likelyIssues = issueCodes.map((issueCode) => {
        const confidence = calculateConfidenceScore(scanInput, issueCode);
        const scoreAnchor = issueCode.includes('battery')
          ? scoreBreakdown.battery_score
          : issueCode.includes('filter') || issueCode === 'low_suction'
            ? scoreBreakdown.filter_score
            : issueCode.includes('brush')
              ? scoreBreakdown.brush_score
              : issueCode.includes('wheel')
                ? scoreBreakdown.wheel_score
                : scoreBreakdown.sensor_score;

        return {
          issue_code: issueCode,
          severity: getSeverityFromScore(scoreAnchor),
          confidence_score: confidence,
          repair_steps: getRepairSteps(issueCode),
          care_recommendation: careCalendarByIssue[issueCode]
        };
      });

      const relatedPartsSuggestions = planCode === 'free' ? [] : partsSuggestionService.getPartsForIssues(issueCodes);
      const careRecommendations = careCalendarService.getRecommendations(issueCodes);

      return {
        health_score: healthScore,
        score_breakdown: scoreBreakdown,
        likely_issues: likelyIssues,
        related_parts_suggestions: relatedPartsSuggestions,
        care_calendar_recommendations: careRecommendations
      };
    },

    async persistScanDiagnostics(scanId, result) {
      await scanRepository.insertScoreBreakdown(scanId, result.score_breakdown);
      await scanRepository.replaceScanIssues(scanId, result.likely_issues);
      return scanRepository.updateScanResult(scanId, {
        health_score: result.health_score,
        care_calendar_recommendations: result.care_calendar_recommendations
      });
    }
  };
}
