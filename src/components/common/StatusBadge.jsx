import React from 'react';

export default function StatusBadge({ status }) {
  let badgeClass = 'badge ';
  
  switch (status) {
    case 'Reported':
      badgeClass += 'badge-reported';
      break;
    case 'Under Review':
      badgeClass += 'badge-review';
      break;
    case 'In Progress':
      badgeClass += 'badge-progress';
      break;
    case 'Resolved':
      badgeClass += 'badge-resolved';
      break;
    default:
      badgeClass += 'badge-reported';
  }

  return (
    <span className={badgeClass}>
      {status}
    </span>
  );
}
