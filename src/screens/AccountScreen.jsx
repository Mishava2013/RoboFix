import React from 'react';
import { DangerZoneCard } from '../components/DangerZoneCard.jsx';

export function AccountScreen({
  profile,
  versionInfo,
  onOpenEditProfile,
  onOpenSupport,
  onOpenDataPrivacy,
  onRequestDelete,
  isLoading = false,
  error = null
}) {
  if (isLoading) {
    return <main><h1>Account</h1><p>Loading account details…</p></main>;
  }

  if (error) {
    return <main><h1>Account</h1><p role="alert">Unable to load account details right now.</p></main>;
  }

  const safeProfile = profile || { display_name: 'RoboFix user', email: 'Unavailable' };

  return (
    <main>
      <h1>Account</h1>
      <p>{safeProfile.display_name}</p>
      <p>{safeProfile.email}</p>
      <button type="button" onClick={onOpenEditProfile}>Edit profile</button>
      <button type="button" onClick={onOpenSupport}>Support</button>
      <button type="button" onClick={onOpenDataPrivacy}>Data & Privacy</button>
      <DangerZoneCard onRequestDelete={onRequestDelete} />
      <section>
        <h3>About</h3>
        <p>{versionInfo.app_name} v{versionInfo.version}</p>
      </section>
    </main>
  );
}
