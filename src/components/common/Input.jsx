import React from 'react';
import { useId } from 'react';

export default function Input({ 
  label, 
  className = '', 
  ...props 
}) {
  const generatedId = useId();
  const inputId = props.id || generatedId;
  return (
    <div className={`md3-input-group ${className}`}>
      {label && <label className="md3-input-label" htmlFor={inputId}>{label}</label>}
      <input id={inputId} className="md3-input" {...props} />
    </div>
  );
}
