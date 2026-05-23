import React from 'react';

export function AutoOrderNotice({ enabled, blockedReason }) {
  if (enabled) {
    return <p>Auto-order is enabled for approved robot vacuum parts.</p>;
  }

  if (blockedReason) {
    return <p role="alert">Auto-order unavailable: {blockedReason}</p>;
  }

  return <p>Auto-order is currently disabled.</p>;
}
