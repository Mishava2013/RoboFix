import React from 'react';
import { OrderSummaryCard } from '../components/OrderSummaryCard.jsx';

export function OrderReviewScreen({ items, totalCents, onConfirm }) {
  return (
    <main>
      <h1>Review Order</h1>
      <OrderSummaryCard items={items} totalCents={totalCents} />
      <button type="button" onClick={onConfirm}>Confirm order</button>
    </main>
  );
}
