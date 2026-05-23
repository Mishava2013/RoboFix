import React from 'react';

export function NotificationItem({ notification, onMarkRead }) {
  const isRead = Boolean(notification.read_at);

  return (
    <article style={{ opacity: isRead ? 0.65 : 1 }}>
      <h3>{notification.title}</h3>
      <p>{notification.body}</p>
      <small>{new Date(notification.created_at).toLocaleString()}</small>
      {!isRead ? (
        <button type="button" onClick={() => onMarkRead(notification.id)}>
          Mark read
        </button>
      ) : null}
    </article>
  );
}
