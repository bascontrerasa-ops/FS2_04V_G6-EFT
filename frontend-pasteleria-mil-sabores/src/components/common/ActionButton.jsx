import React from 'react';

export function ActionButton({ label, onClick, variant = 'chocolate', disabled = false, type = 'button', className = '' }) {
  const variantClass = variant === 'chocolate' ? 'btn-chocolate' : variant === 'rosa' ? 'btn-rosa' : `btn-${variant}`;
  return (
    <button
      type={type}
      className={`btn ${variantClass} ${className}`.trim()}
      onClick={onClick}
      disabled={disabled}
    >
      {label}
    </button>
  );
}
