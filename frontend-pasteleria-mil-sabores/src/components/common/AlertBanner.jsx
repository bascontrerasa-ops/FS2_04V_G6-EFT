import React from 'react';

export function AlertBanner({ message, type = 'danger' }) {
  if (!message) return null;
  return (
    <div className={`alert alert-${type} py-2`} role="alert">
      {message}
    </div>
  );
}
