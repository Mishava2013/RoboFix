import { assertAdmin } from '../lib/adminGuards.js';

const ALLOWED_STATUS = new Set(['draft', 'submitted', 'confirmed', 'shipped', 'delivered', 'canceled', 'failed']);

export function createAdminOrdersService({ adminService, orderRepository }) {
  return {
    async listOrders(adminUserId) {
      await adminService.assertAdminAccess(adminUserId);
      return orderRepository.listAll();
    },

    async updateOrderStatus(adminUserId, orderId, status) {
      const role = await adminService.getUserRole(adminUserId);
      assertAdmin(role);

      if (!ALLOWED_STATUS.has(status)) {
        const error = new Error(`Unsupported order status: ${status}`);
        error.code = 'INVALID_ORDER_STATUS';
        throw error;
      }

      return orderRepository.updateOrder(orderId, { status });
    }
  };
}
