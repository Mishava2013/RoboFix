import React from 'react';
import { AdminRouteGuard } from '../../components/admin/AdminRouteGuard.jsx';

export function AdminDashboardScreen({ isAdmin, stats }) {
  return (
    <AdminRouteGuard isAdmin={isAdmin}>
      <main>
        <h1>Admin Dashboard</h1>
        <p>Parts: {stats.parts_count}</p>
        <p>Suppliers: {stats.suppliers_count}</p>
        <p>Orders: {stats.orders_count}</p>
      </main>
    </AdminRouteGuard>
  );
}
