import React from 'react';
import { AdminRouteGuard } from '../../components/admin/AdminRouteGuard.jsx';
import { AdminTable } from '../../components/admin/AdminTable.jsx';

export function AdminOrdersScreen({ isAdmin, orders }) {
  return (
    <AdminRouteGuard isAdmin={isAdmin}>
      <main>
        <h1>Admin Orders</h1>
        {orders.length === 0 ? <p>No orders available.</p> : <AdminTable columns={['id', 'user_id', 'status', 'source', 'total_cents']} rows={orders} />}
      </main>
    </AdminRouteGuard>
  );
}
