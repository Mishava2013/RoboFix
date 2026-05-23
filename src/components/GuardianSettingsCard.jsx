import React from 'react';

export function GuardianSettingsCard({ settings, onToggleChildMode, onSaveGuardianEmail }) {
  return (
    <section>
      <h2>Guardian Controls</h2>
      <label>
        <input type="checkbox" checked={settings.child_mode === true} onChange={onToggleChildMode} />
        Enable child safe mode
      </label>
      <button type="button" onClick={onSaveGuardianEmail}>Save guardian email</button>
    </section>
  );
}
