import test from 'node:test';
import assert from 'node:assert/strict';
import { createOrderService } from '../orderService.js';

const partsRepository = {
  async getById(id) {
    return { id, approved: true, active: true };
  }
};

const supplierRepository = {
  async getById(id) {
    return { id, approved_supplier: true, in_stock: true, price_cents: 1500 };
  }
};

function buildOrderRepo() {
  const orders = [];
  return {
    async createOrder(payload) {
      const created = { ...payload, id: `o${orders.length + 1}`, created_at: new Date().toISOString() };
      orders.push(created);
      return created;
    },
    async getOrder(orderId) {
      return orders.find((o) => o.id === orderId) || null;
    },
    async listOrdersByUserId(userId) {
      return orders.filter((o) => o.user_id === userId);
    },
    async updateOrder(orderId, patch) {
      const order = orders.find((o) => o.id === orderId);
      Object.assign(order, patch);
      return order;
    },
    seed(order) {
      orders.push(order);
    }
  };
}

test('free plan cannot create manual order', async () => {
  const orderRepository = buildOrderRepo();
  const service = createOrderService({ orderRepository, supplierRepository, partsRepository });

  await assert.rejects(() => service.createManualOrder('u1', 'free', [{ part_id: 'p1', supplier_product_id: 's1', quantity: 1 }]));
});

test('regular plan can create manual order', async () => {
  const orderRepository = buildOrderRepo();
  const service = createOrderService({ orderRepository, supplierRepository, partsRepository });

  const order = await service.createManualOrder('u1', 'regular', [{ part_id: 'p1', supplier_product_id: 's1', quantity: 2 }]);
  assert.equal(order.source, 'manual');
  assert.equal(order.total_cents, 3000);
});

test('cancelDraftOrder only cancels draft orders', async () => {
  const orderRepository = buildOrderRepo();
  orderRepository.seed({ id: 'o1', user_id: 'u1', status: 'draft' });
  const service = createOrderService({ orderRepository, supplierRepository, partsRepository });
  const canceled = await service.cancelDraftOrder('o1');
  assert.equal(canceled.status, 'canceled');
});
