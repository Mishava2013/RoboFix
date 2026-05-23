import React from 'react';

export function DiagnosticConfidenceBadge({ confidenceScore }) {
  return <span>Confidence: {confidenceScore}%</span>;
}
