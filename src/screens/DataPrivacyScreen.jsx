import React from 'react';

export function DataPrivacyScreen({ onExportData }) {
  return (
    <main>
      <h1>Data & Privacy</h1>
      <p>Export your account data as JSON.</p>
      <button type="button" onClick={onExportData}>Export data</button>
    </main>
  );
}
