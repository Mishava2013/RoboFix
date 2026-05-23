import React from 'react';

export function ScanTrendCard({ trend, delta }) {
  return (
    <section>
      <h3>Scan Trend</h3>
      <p>{trend}</p>
      <p>Delta: {delta}</p>
    </section>
  );
}
