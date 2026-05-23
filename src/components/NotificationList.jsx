import React from 'react';
import { NotificationItem } from './NotificationItem.jsx';

export function NotificationList({ notifications, onMarkRead }) {
  if (!notifications.length) {
    return <p>No notifications yet.</p>;
  }

  return (
    <section>
      {notifications.map((notification) => (
        <NotificationItem key={notification.id} notification={notification} onMarkRead={onMarkRead} />
      ))}
    </section>
  );
}
