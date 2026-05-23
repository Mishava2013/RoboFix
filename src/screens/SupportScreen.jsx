import React from 'react';
import { SupportRequestForm } from '../components/SupportRequestForm.jsx';

export function SupportScreen({ formValues, onChange, onSubmit, requests, isLoading = false, error = null }) {
  if (isLoading) {
    return <main><h1>Support</h1><p>Loading support requests…</p></main>;
  }

  if (error) {
    return <main><h1>Support</h1><p role="alert">Unable to load support requests.</p></main>;
  }

  return (
    <main>
      <h1>Support</h1>
      <SupportRequestForm values={formValues} onChange={onChange} onSubmit={onSubmit} />
      <h2>Your Requests</h2>
      {requests.length === 0 ? <p>No support requests yet.</p> : null}
      <ul>
        {requests.map((request) => (
          <li key={request.id}>{request.subject} ({request.status})</li>
        ))}
      </ul>
    </main>
  );
}
