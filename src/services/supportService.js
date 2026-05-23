const ALLOWED_CATEGORIES = new Set(['bug', 'billing', 'order', 'account', 'other']);

export function createSupportService({ supportRepository }) {
  return {
    async createSupportRequest(userId, payload) {
      if (!ALLOWED_CATEGORIES.has(payload.category)) {
        const error = new Error(`Unsupported support category: ${payload.category}`);
        error.code = 'INVALID_SUPPORT_CATEGORY';
        throw error;
      }

      return supportRepository.insert({
        user_id: userId,
        category: payload.category,
        subject: payload.subject,
        message: payload.message,
        status: 'open'
      });
    },

    async listSupportRequests(userId) {
      return supportRepository.listByUserId(userId);
    }
  };
}
