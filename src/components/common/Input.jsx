import React from 'react';
import { useId } from 'react';

export default function Input({
  label, 
  className = '', 
  ref,
  ...props 
}) {
  // Give each label a stable input id, even when several forms are rendered.
  const generatedId = useId();
  const inputId = props.id || generatedId;
  return (
    <div className={`md3-input-group ${className}`}>
      {label && <label className="md3-input-label" htmlFor={inputId}>{label}</label>}
      <input id={inputId} ref={ref} className="md3-input" {...props} />
    </div>
  );
}
