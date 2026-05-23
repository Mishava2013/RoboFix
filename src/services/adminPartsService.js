import { ensureSupportedRobotType } from '../lib/adminGuards.js';

export function createAdminPartsService({ adminService, partsRepository, supplierRepository }) {
  return {
    async listParts(adminUserId) {
      await adminService.assertAdminAccess(adminUserId);
      return partsRepository.listAll?.() || partsRepository.listApprovedActiveParts();
    },

    async upsertPart(adminUserId, partPayload) {
      await adminService.assertAdminAccess(adminUserId);
      ensureSupportedRobotType(partPayload.robot_type);
      return partsRepository.upsert(partPayload);
    },

    async deactivatePart(adminUserId, partId) {
      await adminService.assertAdminAccess(adminUserId);
      return partsRepository.update(partId, { active: false, approved: false });
    },

    async listSuppliers(adminUserId) {
      await adminService.assertAdminAccess(adminUserId);
      return supplierRepository.listAll();
    },

    async upsertSupplierProduct(adminUserId, payload) {
      await adminService.assertAdminAccess(adminUserId);
      return supplierRepository.upsert(payload);
    },

    async deactivateSupplierProduct(adminUserId, supplierProductId) {
      await adminService.assertAdminAccess(adminUserId);
      return supplierRepository.update(supplierProductId, { in_stock: false, approved_supplier: false });
    }
  };
}
