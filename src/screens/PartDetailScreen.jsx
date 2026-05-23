import React from 'react';
import { PartDetailCard } from '../components/PartDetailCard.jsx';

export function PartDetailScreen({ part, reason, onAddToOrder }) {
  return (
    <main>
      <h1>Part Detail</h1>
      <PartDetailCard part={part} reason={reason} />
      <button type="button" onClick={() => onAddToOrder(part)}>
        Add to order
      </button>
    </main>
  );
}
