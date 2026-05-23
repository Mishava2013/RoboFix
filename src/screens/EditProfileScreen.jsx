import React from 'react';
import { ProfileEditForm } from '../components/ProfileEditForm.jsx';

export function EditProfileScreen({ profile, onChange, onSubmit, onPasswordReset }) {
  return (
    <main>
      <h1>Edit Profile</h1>
      <ProfileEditForm profile={profile} onChange={onChange} onSubmit={onSubmit} />
      <button type="button" onClick={onPasswordReset}>Send password reset email</button>
    </main>
  );
}
