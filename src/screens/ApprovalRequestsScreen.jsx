import React from 'react';
import { ApprovalRequestCard } from '../components/ApprovalRequestCard.jsx';

export function ApprovalRequestsScreen({ requests }) {
  return (
    <main>
      <h1>Approval Requests</h1>
      {requests.length === 0 ? <p>No pending approvals.</p> : null}
      {requests.map((request) => (
        <ApprovalRequestCard key={request.id} request={request} />
      ))}
    </main>
  );
}
