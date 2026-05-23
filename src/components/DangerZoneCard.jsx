import React from 'react';

export function DangerZoneCard({ onRequestDelete }) {
  return (
    <section>
      <h3>Danger Zone</h3>
      <p>Deleting your account is permanent and requires confirmation.</p>
      <button type="button" onClick={onRequestDelete}>Request account deletion</button>
    </section>
  );
}
