import React from 'react';

export default function CategoryBadge({ category }) {
  return (
    <span className="badge" style={{ backgroundColor: 'var(--md-secondary-container)', color: 'var(--md-on-secondary-container)' }}>
      {category}
    </span>
  );
}
