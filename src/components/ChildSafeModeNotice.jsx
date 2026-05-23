import React from 'react';

export function ChildSafeModeNotice({ message }) {
  return (
    <p role="alert">{message || 'Child safe mode is active. Some actions require guardian approval.'}</p>
  );
}
