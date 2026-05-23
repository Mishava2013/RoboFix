import { assertManualOrderAllowed } from '../lib/orderRules.js';

export function createOrderService({ orderRepository, supplierRepository, partsRepository }) {
  function calculateOrderTotal(items) {
    return items.reduce((total, item) => total + item.unit_price_cents * item.quantity, 0);
  }

  async function createManualOrder(userId, planCode, items) {
    assertManualOrderAllowed(planCode);

    if (!Array.isArray(items) || items.length === 0) {
      const error = new Error('Order items are required.');
      error.code = 'INVALID_ITEMS';
      throw error;
    }

    const hydratedItems = [];
    for (const item of items) {
      const part = await partsRepository.getById(item.part_id);
      const supplier = await supplierRepository.getById(item.supplier_product_id);
      if (!part?.approved || !part?.active) {
        const error = new Error('Part is not orderable.');
        error.code = 'PART_NOT_APPROVED';
        throw error;
      }

      if (!supplier?.approved_supplier || !supplier?.in_stock) {
        const error = new Error('Supplier product is unavailable.');
        error.code = 'SUPPLIER_UNAVAILABLE';
        throw error;
      }

      hydratedItems.push({
        part_id: item.part_id,
        supplier_product_id: item.supplier_product_id,
        quantity: item.quantity || 1,
        unit_price_cents: supplier.price_cents
      });
    }

    const total = calculateOrderTotal(hydratedItems);
    return orderRepository.createOrder({
      user_id: userId,
      status: 'submitted',
      source: 'manual',
      total_cents: total,
      currency: 'USD',
      items: hydratedItems
    });
  }

  async function getOrder(orderId) {
    return orderRepository.getOrder(orderId);
  }

  async function listOrders(userId) {
    return orderRepository.listOrdersByUserId(userId);
  }

  async function cancelDraftOrder(orderId) {
    const order = await orderRepository.getOrder(orderId);
    if (!order || order.status !== 'draft') {
      const error = new Error('Only draft orders can be canceled.');
      error.code = 'ORDER_NOT_CANCELABLE';
      throw error;
    }

    return orderRepository.updateOrder(orderId, { status: 'canceled' });
  }

  return {
    createManualOrder,
    getOrder,
    listOrders,
    calculateOrderTotal,
    cancelDraftOrder
  };
}
