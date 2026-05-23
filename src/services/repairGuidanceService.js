import { getRepairSteps } from '../lib/repairCopy.js';

export function createRepairGuidanceService({ partsSuggestionService, careCalendarService }) {
  return {
    buildGuidance(issueCodes, planCode = 'free') {
      const steps = issueCodes.map((code) => ({ issue_code: code, steps: getRepairSteps(code) }));
      const parts = planCode === 'free' ? [] : partsSuggestionService.getPartsForIssues(issueCodes);
      const care = careCalendarService.getRecommendations(issueCodes);

      return {
        steps,
        parts,
        care
      };
    }
  };
}
