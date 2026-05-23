import test from 'node:test';
import assert from 'node:assert/strict';
import { createPartsCatalogService } from '../partsCatalogService.js';

const parts = [
  { id: 'p1', part_type: 'filter', name: 'Filter', active: true, approved: true, compatible_brands: ['DemoVac'], compatible_models: ['DV-100'] },
  { id: 'p2', part_type: 'battery', name: 'Battery', active: true, approved: true, compatible_brands: ['DemoVac'], compatible_models: ['DV-200'] }
];

const suppliers = {
  p1: [{ id: 's1', approved_supplier: true, in_stock: true, price_cents: 1200 }],
  p2: [{ id: 's2', approved_supplier: true, in_stock: true, price_cents: 5900 }]
};

const partsRepository = {
  async listApprovedActiveParts() {
    return parts;
  },
  async getById(partId) {
    return parts.find((p) => p.id === partId) || null;
  }
};

const supplierRepository = {
  async listApprovedForPart(partId) {
    return suppliers[partId] || [];
  }
};

test('listApprovedParts returns approved active parts with supplier options', async () => {
  const service = createPartsCatalogService({ partsRepository, supplierRepository });
  const result = await service.listApprovedParts();
  assert.equal(result.length, 2);
  assert.equal(result[0].suppliers.length, 1);
});

test('getCompatibleParts filters by robot compatibility', async () => {
  const service = createPartsCatalogService({ partsRepository, supplierRepository });
  const compatible = await service.getCompatibleParts({ robot_type: 'robot_vacuum', brand: 'DemoVac', model: 'DV-100' });
  assert.equal(compatible.length, 1);
  assert.equal(compatible[0].id, 'p1');
});
