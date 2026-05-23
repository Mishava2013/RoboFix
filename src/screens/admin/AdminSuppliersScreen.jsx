import React from 'react';
import { AdminRouteGuard } from '../../components/admin/AdminRouteGuard.jsx';
import { AdminTable } from '../../components/admin/AdminTable.jsx';

export function AdminSuppliersScreen({ isAdmin, suppliers }) {
  return (
    <AdminRouteGuard isAdmin={isAdmin}>
      <main>
        <h1>Admin Suppliers</h1>
        {suppliers.length === 0 ? <p>No suppliers available.</p> : <AdminTable columns={['id', 'supplier_name', 'price_cents', 'in_stock', 'approved_supplier']} rows={suppliers} />}
      </main>
    </AdminRouteGuard>
  );
}
