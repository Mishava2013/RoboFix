import React from 'react';
import { NotificationList } from '../components/NotificationList.jsx';
import { NotificationPreferenceCard } from '../components/NotificationPreferenceCard.jsx';

export function NotificationsScreen({ notifications, unreadCount, preferences, onMarkRead, onMarkAllRead, onTogglePreference }) {
  return (
    <main>
      <h1>Notifications</h1>
      <p>{unreadCount} unread</p>

      <NotificationPreferenceCard preferences={preferences} onToggle={onTogglePreference} />

      <button type="button" onClick={onMarkAllRead}>
        Mark all as read
      </button>

      <NotificationList notifications={notifications} onMarkRead={onMarkRead} />
    </main>
  );
}
