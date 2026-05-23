import React from 'react';
import { AdminRouteGuard } from '../../components/admin/AdminRouteGuard.jsx';
import { AdminTable } from '../../components/admin/AdminTable.jsx';

export function AdminPartsScreen({ isAdmin, parts }) {
  return (
    <AdminRouteGuard isAdmin={isAdmin}>
      <main>
        <h1>Admin Parts</h1>
        {parts.length === 0 ? <p>No parts available.</p> : <AdminTable columns={['id', 'name', 'part_type', 'active', 'approved']} rows={parts} />}
      </main>
    </AdminRouteGuard>
  );
}
