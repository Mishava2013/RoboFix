import React from 'react';

export function ApprovalRequestCard({ request }) {
  return (
    <article>
      <h3>{request.type}</h3>
      <p>Status: {request.status}</p>
      <p>Requested at: {new Date(request.created_at).toLocaleString()}</p>
      {request.approved_by_email ? <p>Resolved by: {request.approved_by_email}</p> : null}
    </article>
  );
}
