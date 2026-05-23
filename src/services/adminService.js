import { assertAdmin } from '../lib/adminGuards.js';

export function createAdminService({ roleRepository }) {
  return {
    async getUserRole(userId) {
      const roleRow = await roleRepository.getByUserId(userId);
      return roleRow?.role || 'user';
    },

    async assertAdminAccess(userId) {
      const role = await this.getUserRole(userId);
      assertAdmin(role);
      return true;
    }
  };
}
