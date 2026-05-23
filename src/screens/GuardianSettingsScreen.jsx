import React from 'react';
import { GuardianSettingsCard } from '../components/GuardianSettingsCard.jsx';
import { ChildSafeModeNotice } from '../components/ChildSafeModeNotice.jsx';

export function GuardianSettingsScreen({ settings, onToggleChildMode, onSaveGuardianEmail }) {
  return (
    <main>
      <h1>Guardian Settings</h1>
      {settings.child_mode ? <ChildSafeModeNotice /> : null}
      <GuardianSettingsCard
        settings={settings}
        onToggleChildMode={onToggleChildMode}
        onSaveGuardianEmail={onSaveGuardianEmail}
      />
    </main>
  );
}
