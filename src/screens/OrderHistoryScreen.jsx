import React from 'react';
import { OrderStatusBadge } from '../components/OrderStatusBadge.jsx';
import { AutoOrderNotice } from '../components/AutoOrderNotice.jsx';

export function OrderHistoryScreen({ orders, autoOrderEnabled, autoOrderBlockedReason }) {
  return (
    <main>
      <h1>Order History</h1>
      <AutoOrderNotice enabled={autoOrderEnabled} blockedReason={autoOrderBlockedReason} />
      <ul>
        {orders.map((order) => (
          <li key={order.id}>
            <p>Date: {new Date(order.created_at).toLocaleDateString()}</p>
            <p>Source: {order.source}</p>
            <OrderStatusBadge status={order.status} />
            <ul>
              {order.items.map((item) => (
                <li key={item.id || `${item.part_id}-${item.supplier_product_id}`}>
                  {item.name || item.part_id} x {item.quantity}
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
    </main>
  );
}
