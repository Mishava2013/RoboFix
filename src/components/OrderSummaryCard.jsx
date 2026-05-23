import React from 'react';

export function OrderSummaryCard({ items, totalCents }) {
  return (
    <section>
      <h2>Order Summary</h2>
      <ul>
        {items.map((item) => (
          <li key={`${item.part_id}-${item.supplier_product_id}`}>
            {item.name} x {item.quantity} — ${((item.unit_price_cents * item.quantity) / 100).toFixed(2)}
          </li>
        ))}
      </ul>
      <p>Total: ${(totalCents / 100).toFixed(2)}</p>
      <p>Safety notice: Confirm part compatibility before purchase.</p>
    </section>
  );
}
