import React from 'react';

export function NotificationBell({ unreadCount, onOpen }) {
  return (
    <button type="button" onClick={onOpen} aria-label="Open notifications">
      🔔 {unreadCount > 0 ? `(${unreadCount})` : ''}
    </button>
  );
}
