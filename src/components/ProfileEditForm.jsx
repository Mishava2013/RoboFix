import React from 'react';

export function ProfileEditForm({ profile, onChange, onSubmit }) {
  return (
    <form onSubmit={onSubmit}>
      <label>
        Display name
        <input value={profile.display_name || ''} onChange={(e) => onChange('display_name', e.target.value)} />
      </label>
      <label>
        Timezone
        <input value={profile.timezone || ''} onChange={(e) => onChange('timezone', e.target.value)} />
      </label>
      <label>
        Household name
        <input value={profile.household_name || ''} onChange={(e) => onChange('household_name', e.target.value)} />
      </label>
      <button type="submit">Save profile</button>
    </form>
  );
}
