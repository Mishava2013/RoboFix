import React from 'react';

export function OrderStatusBadge({ status }) {
  return <span aria-label="order-status">{status}</span>;
}
