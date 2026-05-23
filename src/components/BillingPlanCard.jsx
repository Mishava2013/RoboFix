import React from 'react';
import { CheckoutButton } from './CheckoutButton.jsx';

export function BillingPlanCard({ plan, isCurrent, isLocked, onSelectPlan }) {
  return (
    <section aria-label={`${plan.name} billing plan`}>
      <h3>{plan.name}</h3>
      <p>{plan.tagline}</p>
      <p>{plan.priceDisplay}</p>
      <ul>
        {plan.features.map((feature) => (
          <li key={feature}>{feature}</li>
        ))}
      </ul>
      <CheckoutButton disabled={isCurrent || isLocked} onCheckout={() => onSelectPlan(plan.code)}>
        {isCurrent ? 'Current plan' : `Choose ${plan.name}`}
      </CheckoutButton>
    </section>
  );
}
