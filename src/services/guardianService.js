import { isChildModeEnabled, requiresGuardianApproval } from '../lib/guardianRules.js';

export function createGuardianService({ guardianRepository, guardianSettingsRepository }) {
  return {
    async getGuardianSettings(userId) {
      return guardianSettingsRepository.getByUserId(userId);
    },

    async updateGuardianSettings(userId, patch) {
      return guardianSettingsRepository.updateByUserId(userId, patch);
    },

    async createGuardianLink(childUserId, guardianEmail) {
      return guardianRepository.insert({
        child_user_id: childUserId,
        guardian_email: guardianEmail,
        status: 'pending'
      });
    },

    async listGuardianLinks(childUserId) {
      return guardianRepository.listByChildUserId(childUserId);
    },

    async canProceed(userId, actionType) {
      const settings = await guardianSettingsRepository.getByUserId(userId);
      if (!isChildModeEnabled(settings)) {
        return { allowed: true };
      }

      return {
        allowed: !requiresGuardianApproval(settings, actionType),
        child_mode: true
      };
    }
  };
}
