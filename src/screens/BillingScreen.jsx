import React from 'react';
import { PLAN_CONFIG } from '../config/billing.js';
import { BillingPlanCard } from '../components/BillingPlanCard.jsx';
import { CurrentPlanCard } from '../components/CurrentPlanCard.jsx';
import { BillingStatusNotice } from '../components/BillingStatusNotice.jsx';

const PLAN_FEATURES = {
  free: ['Find the problem'],
  regular: ['Keep your robot vacuum healthy', 'parts suggestions', 'Care Calendar'],
  pro: ['RoboFix helps handle it', 'advanced diagnostics', 'auto-order']
};

export function BillingScreen({ planState, onCheckout, onManageBilling }) {
  const plans = Object.values(PLAN_CONFIG).map((plan) => ({
    ...plan,
    features: PLAN_FEATURES[plan.code]
  }));

  return (
    <main>
      <h1>Billing</h1>
      <CurrentPlanCard
        planCode={planState.plan_code}
        billingStatus={planState.billing_status}
        periodEnd={planState.current_period_end}
      />
      <BillingStatusNotice billingStatus={planState.billing_status} />

      <div>
        {plans.map((plan) => (
          <BillingPlanCard
            key={plan.code}
            plan={plan}
            isCurrent={plan.code === planState.plan_code}
            isLocked={plan.code !== 'free' && planState.billing_status !== 'active' && planState.billing_status !== 'trialing' && plan.code === planState.plan_code}
            onSelectPlan={onCheckout}
          />
        ))}
      </div>

      {planState.plan_code !== 'free' ? (
        <button type="button" onClick={onManageBilling}>
          Manage billing
        </button>
      ) : null}
    </main>
  );
}
