import React from 'react';

export function NotificationPreferenceCard({ preferences, onToggle }) {
  return (
    <section>
      <h3>Notification preferences</h3>
      <label>
        <input
          type="checkbox"
          checked={preferences.in_app_enabled !== false}
          onChange={() => onToggle('in_app_enabled')}
        />
        In-app notifications
      </label>
      <label>
        <input
          type="checkbox"
          checked={preferences.email_enabled === true}
          onChange={() => onToggle('email_enabled')}
        />
        Email-ready delivery queue
      </label>
    </section>
  );
}
