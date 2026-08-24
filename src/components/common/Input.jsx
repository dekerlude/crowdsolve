import React from 'react';

export default function Input({ 
  label, 
  className = '', 
  ...props 
}) {
  return (
    <div className={`md3-input-group ${className}`}>
      {label && <label className="md3-input-label">{label}</label>}
      <input className="md3-input" {...props} />
    </div>
  );
}
