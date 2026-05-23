import React from 'react';

export function AdminRouteGuard({ isAdmin, children }) {
  if (!isAdmin) {
    return <p role="alert">Access denied. Admin role required.</p>;
  }

  return <>{children}</>;
}
