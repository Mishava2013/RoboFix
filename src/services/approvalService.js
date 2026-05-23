import { assertAllowedApprovalType, canPerformActionWithoutApproval } from '../lib/approvalRules.js';
import { getBlockedMessage } from '../lib/guardianRules.js';

export function createApprovalService({ approvalRepository, guardianSettingsRepository }) {
  return {
    async requestApproval(userId, type, requestedPayload = {}) {
      assertAllowedApprovalType(type);

      const settings = await guardianSettingsRepository.getByUserId(userId);
      if (canPerformActionWithoutApproval(settings, type)) {
        return { bypassed: true, allowed: true };
      }

      return approvalRepository.insert({
        user_id: userId,
        type,
        status: 'pending',
        requested_payload: requestedPayload
      });
    },

    async resolveApproval(requestId, decision, approvedByEmail = null) {
      if (!['approved', 'denied', 'expired'].includes(decision)) {
        const error = new Error('Invalid approval decision.');
        error.code = 'INVALID_APPROVAL_DECISION';
        throw error;
      }

      return approvalRepository.update(requestId, {
        status: decision,
        approved_by_email: approvedByEmail,
        resolved_at: new Date().toISOString()
      });
    },

    async assertActionAllowed(userId, type) {
      const settings = await guardianSettingsRepository.getByUserId(userId);
      if (canPerformActionWithoutApproval(settings, type)) {
        return { allowed: true };
      }

      const latest = await approvalRepository.getLatestPendingByUserAndType(userId, type);
      if (!latest) {
        const request = await this.requestApproval(userId, type, {});
        return {
          allowed: false,
          blocked_message: getBlockedMessage(type),
          approval_request: request
        };
      }

      return {
        allowed: false,
        blocked_message: getBlockedMessage(type),
        approval_request: latest
      };
    },

    async listApprovalRequests(userId) {
      return approvalRepository.listByUserId(userId);
    }
  };
}
