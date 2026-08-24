import { NavLink } from 'react-router-dom';

export default function BottomNav() {
  return (
    <nav className="bottom-nav">
      <NavLink to="/" className={({isActive}) => isActive ? 'active' : ''}>
        <span style={{ fontSize: '1.5rem' }}>🏠</span>
        <span>Home</span>
      </NavLink>
      <NavLink to="/community" className={({isActive}) => isActive ? 'active' : ''}>
        <span style={{ fontSize: '1.5rem' }}>👥</span>
        <span>Community</span>
      </NavLink>
      <NavLink to="/issues" className={({isActive}) => isActive ? 'active' : ''}>
        <span style={{ fontSize: '1.5rem' }}>📋</span>
        <span>Issues</span>
      </NavLink>
      <NavLink to="/events" className={({isActive}) => isActive ? 'active' : ''}>
        <span style={{ fontSize: '1.5rem' }}>📅</span>
        <span>Events</span>
      </NavLink>
      <NavLink to="/profile" className={({isActive}) => isActive ? 'active' : ''}>
        <span style={{ fontSize: '1.5rem' }}>👤</span>
        <span>Profile</span>
      </NavLink>
    </nav>
  );
}
