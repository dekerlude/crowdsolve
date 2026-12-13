import { memo } from 'react';
import { Link } from 'react-router-dom';
import Icon from './Icon';

function DashboardStats({ stats }) {
  return (
    <section className="stats-grid" aria-label="Community at a glance">
      {stats.map(stat => (
        <Link to={stat.to} className="stat-card" key={stat.label}>
          <div className="stat-top"><span>{stat.label}</span><span className={`stat-icon ${stat.color}`}><Icon name={stat.icon} size={20} /></span></div>
          <strong className="stat-value">{stat.value.toString().padStart(2, '0')}</strong>
          <span className="stat-note">{stat.note}</span>
        </Link>
      ))}
    </section>
  );
}

export default memo(DashboardStats);
