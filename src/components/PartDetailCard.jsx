import React from 'react';

export function PartDetailCard({ part, reason }) {
  const supplier = part.suppliers?.[0];

  return (
    <section>
      <h2>{part.name}</h2>
      <p>Reason: {reason}</p>
      <p>Difficulty: {part.difficulty}</p>
      <p>Compatible robot vacuum brands: {(part.compatible_brands || []).join(', ') || 'All'}</p>
      <p>Compatible models: {(part.compatible_models || []).join(', ') || 'All'}</p>
      <p>Supplier: {supplier?.supplier_name || 'Unavailable'}</p>
      <p>Price: {supplier ? `$${(supplier.price_cents / 100).toFixed(2)}` : 'N/A'}</p>
      <p>Availability: {supplier?.in_stock ? 'In stock' : 'Unavailable'}</p>
    </section>
  );
}
