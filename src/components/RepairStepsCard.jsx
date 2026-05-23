import React from 'react';

export function RepairStepsCard({ issueCode, steps }) {
  return (
    <section>
      <h4>{issueCode}</h4>
      <ol>
        {steps.map((step) => (
          <li key={step}>{step}</li>
        ))}
      </ol>
    </section>
  );
}
