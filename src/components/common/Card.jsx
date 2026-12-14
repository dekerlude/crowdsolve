import React from 'react';

export default function Card({ 
  children, 
  className = '', 
  interactive = false,
  onClick,
  ...props 
}) {
  // Clickable cards also respond to Enter and Space.
  const handleKeyDown = (event) => {
    if (!onClick || (event.key !== 'Enter' && event.key !== ' ')) return;
    event.preventDefault();
    onClick(event);
  };
  return (
    <div 
      className={`md3-card ${interactive ? 'interactive' : ''} ${className}`}
      onClick={onClick}
      onKeyDown={handleKeyDown}
      role={onClick ? 'button' : undefined}
      tabIndex={onClick ? 0 : undefined}
      {...props}
    >
      {children}
    </div>
  );
}
