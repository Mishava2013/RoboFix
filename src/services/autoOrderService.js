import { canEnableAutoOrder } from '../lib/orderRules.js';

export function createAutoOrderService({ userSettingsRepository, scanRepository, partsCatalogService, orderService }) {
  async function canAutoOrder(userId, planCode, settings) {
    if (!canEnableAutoOrder(planCode, settings)) {
      return false;
    }

    const userSettings = settings || (await userSettingsRepository.getByUserId(userId));
    return userSettings?.auto_order_enabled === true;
  }

  async function evaluateAutoOrderForScan(userId, scanId) {
    const scan = await scanRepository.getById(scanId);
    if (!scan || scan.user_id !== userId) {
      return { eligible: false, reason: 'SCAN_NOT_FOUND' };
    }

    const settings = await userSettingsRepository.getByUserId(userId);
    const allowed = await canAutoOrder(userId, scan.plan_code, settings);
    if (!allowed) {
      return { eligible: false, reason: 'AUTO_ORDER_DISABLED_OR_PLAN_BLOCKED' };
    }

    const suggestions = await partsCatalogService.findPartsForSuggestion(scan.issue_code || 'filter');
    const suppliers = suggestions
      .map((part) => ({ part, supplier: part.suppliers?.find((s) => s.approved_supplier && s.in_stock) || null }))
      .filter((entry) => entry.supplier);

    if (suppliers.length === 0) {
      return { eligible: false, reason: 'NO_APPROVED_SUPPLIERS' };
    }

    return {
      eligible: true,
      items: suppliers.map(({ part, supplier }) => ({
        part_id: part.id,
        supplier_product_id: supplier.id,
        quantity: 1
      }))
    };
  }

  async function createAutoOrderIfAllowed(userId, scanId) {
    const evaluation = await evaluateAutoOrderForScan(userId, scanId);
    if (!evaluation.eligible) {
      return { created: false, reason: evaluation.reason };
    }

    try {
      const order = await orderService.createManualOrder(userId, 'pro', evaluation.items);
      return { created: true, order: { ...order, source: 'auto_order' } };
    } catch (error) {
      return { created: false, reason: error.code || 'AUTO_ORDER_FAILED' };
    }
  }

  return {
    evaluateAutoOrderForScan,
    createAutoOrderIfAllowed,
    canAutoOrder
  };
}
