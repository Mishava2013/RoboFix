import React from 'react';

const WARNING_STATUSES = new Set(['past_due', 'canceled', 'unpaid', 'incomplete']);

export function BillingStatusNotice({ billingStatus }) {
  if (!WARNING_STATUSES.has(billingStatus)) {
    return null;
  }

  return (
    <p role="alert">
      Your billing status is <strong>{billingStatus}</strong>. Paid features are locked until billing returns to active or trialing.
    </p>
  );
}
