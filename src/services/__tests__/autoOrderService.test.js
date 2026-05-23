import test from 'node:test';
import assert from 'node:assert/strict';
import { createAutoOrderService } from '../autoOrderService.js';

const userSettingsRepository = {
  async getByUserId() {
    return { auto_order_enabled: true };
  }
};

const scanRepository = {
  async getById(scanId) {
    if (scanId === 'missing') return null;
    return { id: scanId, user_id: 'u1', issue_code: 'battery', plan_code: 'pro' };
  }
};

const partsCatalogService = {
  async findPartsForSuggestion() {
    return [
      {
        id: 'p1',
        suppliers: [{ id: 's1', approved_supplier: true, in_stock: true }]
      }
    ];
  }
};

const orderService = {
  async createManualOrder(userId, planCode, items) {
    return { id: 'o1', user_id: userId, planCode, items, source: 'manual', created_at: new Date().toISOString() };
  }
};

test('canAutoOrder true only for pro with enabled setting', async () => {
  const service = createAutoOrderService({ userSettingsRepository, scanRepository, partsCatalogService, orderService });
  assert.equal(await service.canAutoOrder('u1', 'pro', { auto_order_enabled: true }), true);
  assert.equal(await service.canAutoOrder('u1', 'regular', { auto_order_enabled: true }), false);
});

test('createAutoOrderIfAllowed creates order for eligible scan', async () => {
  const service = createAutoOrderService({ userSettingsRepository, scanRepository, partsCatalogService, orderService });
  const result = await service.createAutoOrderIfAllowed('u1', 'scan1');
  assert.equal(result.created, true);
  assert.equal(result.order.source, 'auto_order');
});

test('createAutoOrderIfAllowed fails safely when scan missing', async () => {
  const service = createAutoOrderService({ userSettingsRepository, scanRepository, partsCatalogService, orderService });
  const result = await service.createAutoOrderIfAllowed('u1', 'missing');
  assert.equal(result.created, false);
});
