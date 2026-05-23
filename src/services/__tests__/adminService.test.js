import test from 'node:test';
import assert from 'node:assert/strict';
import { createAdminService } from '../adminService.js';
import { createAdminPartsService } from '../adminPartsService.js';
import { createAdminOrdersService } from '../adminOrdersService.js';

function setup(role = 'admin') {
  const parts = [{ id: 'p1', robot_type: 'robot_vacuum', name: 'Filter', part_type: 'filter', active: true, approved: true }];
  const suppliers = [{ id: 's1', supplier_name: 'Demo Supplier', price_cents: 1200, in_stock: true, approved_supplier: true }];
  const orders = [{ id: 'o1', user_id: 'u1', status: 'submitted', source: 'manual', total_cents: 1200 }];

  const roleRepository = { async getByUserId() { return { role }; } };
  const adminService = createAdminService({ roleRepository });

  const partsRepository = {
    async listAll() { return parts; },
    async upsert(payload) { parts.push(payload); return payload; },
    async update(id, patch) { const p = parts.find((x) => x.id === id); Object.assign(p, patch); return p; }
  };

  const supplierRepository = {
    async listAll() { return suppliers; },
    async upsert(payload) { suppliers.push(payload); return payload; },
    async update(id, patch) { const s = suppliers.find((x) => x.id === id); Object.assign(s, patch); return s; }
  };

  const orderRepository = {
    async listAll() { return orders; },
    async updateOrder(id, patch) { const o = orders.find((x) => x.id === id); Object.assign(o, patch); return o; }
  };

  return {
    adminService,
    partsService: createAdminPartsService({ adminService, partsRepository, supplierRepository }),
    ordersService: createAdminOrdersService({ adminService, orderRepository })
  };
}

test('admin can list and manage catalog/order data', async () => {
  const { partsService, ordersService } = setup('admin');
  const parts = await partsService.listParts('admin1');
  assert.equal(parts.length, 1);

  await partsService.upsertPart('admin1', { id: 'p2', robot_type: 'robot_vacuum', name: 'Brush', part_type: 'main_brush', active: true, approved: true });
  const orders = await ordersService.listOrders('admin1');
  assert.equal(orders.length, 1);

  const updated = await ordersService.updateOrderStatus('admin1', 'o1', 'confirmed');
  assert.equal(updated.status, 'confirmed');
});

test('normal users are blocked from admin actions', async () => {
  const { partsService } = setup('user');
  await assert.rejects(() => partsService.listParts('user1'));
});
