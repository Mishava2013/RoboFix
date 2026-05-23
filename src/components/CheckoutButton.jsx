import React from 'react';

export function CheckoutButton({ disabled, onCheckout, children }) {
  return (
    <button type="button" disabled={disabled} onClick={onCheckout}>
      {children}
    </button>
  );
}
