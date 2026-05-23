import React from 'react';

export function CurrentPlanCard({ planCode, billingStatus, periodEnd }) {
  return (
    <section aria-label="Current subscription details">
      <h2>Current Plan</h2>
      <p>Plan: {planCode}</p>
      <p>Billing status: {billingStatus}</p>
      {periodEnd ? <p>Current period end: {new Date(periodEnd).toLocaleDateString()}</p> : null}
    </section>
  );
}
