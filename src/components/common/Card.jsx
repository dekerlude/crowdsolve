import React from 'react';

export default function Card({ 
  children, 
  className = '', 
  interactive = false,
  ...props 
}) {
  return (
    <div 
      className={`md3-card ${interactive ? 'interactive' : ''} ${className}`}
      {...props}
    >
      {children}
    </div>
  );
}
