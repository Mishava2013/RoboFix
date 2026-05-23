export function createAccountService({ profileRepository, authRepository, accountRequestRepository }) {
  return {
    async getAccount(userId) {
      return profileRepository.getByUserId(userId);
    },

    async updateProfile(userId, patch) {
      return profileRepository.updateByUserId(userId, {
        display_name: patch.display_name,
        timezone: patch.timezone,
        household_name: patch.household_name
      });
    },

    async requestPasswordReset(email) {
      return authRepository.requestPasswordReset(email);
    },

    async requestAccountDeletion(userId, confirmationText) {
      if (confirmationText !== 'DELETE') {
        const error = new Error('Deletion confirmation text mismatch.');
        error.code = 'DELETE_CONFIRMATION_REQUIRED';
        throw error;
      }

      return accountRequestRepository.insert({
        user_id: userId,
        type: 'delete_account',
        status: 'pending'
      });
    },

    getAppVersionInfo() {
      return {
        app_name: 'RoboFix',
        version: '2.6.0',
        about: 'Consumer robot vacuum care platform.'
      };
    }
  };
}
