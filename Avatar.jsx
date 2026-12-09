import React from 'react';

export default function Avatar({ name, size = 40, src }) {
  const initial = name ? name.charAt(0).toUpperCase() : '?';
  
  return (
    <div 
      className="avatar" 
      style={{
        width: size, 
        height: size, 
        borderRadius: '50%',
        backgroundColor: 'var(--md-tertiary)',
        color: 'white',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontWeight: '500',
        fontSize: size * 0.4,
        overflow: 'hidden',
        flexShrink: 0
      }}
    >
      {src ? (
        <img src={src} alt={name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
      ) : (
        initial
      )}
    </div>
  );
}
