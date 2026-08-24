import { NavLink } from 'react-router-dom';
import Avatar from '../common/Avatar';

export default function Navbar() {
  return (
    <nav className="navbar" style={{ 
      backgroundColor: 'rgba(255, 251, 254, 0.8)', 
      backdropFilter: 'blur(12px)',
      borderBottom: '1px solid var(--md-outline)',
      boxShadow: 'none'
    }}>
      <div className="navbar-container">
        <NavLink to="/" className="brand" style={{ fontSize: '1.5rem' }}>CrowdSolve</NavLink>
        
        <div className="desktop-nav items-center">
          <NavLink to="/" className={({isActive}) => isActive ? 'active' : ''}>Home</NavLink>
          <NavLink to="/community" className={({isActive}) => isActive ? 'active' : ''}>Community</NavLink>
          <NavLink to="/issues" className={({isActive}) => isActive ? 'active' : ''}>Issues</NavLink>
          <NavLink to="/events" className={({isActive}) => isActive ? 'active' : ''}>Events</NavLink>
          <NavLink to="/updates" className={({isActive}) => isActive ? 'active' : ''}>Updates</NavLink>
          <NavLink to="/profile" className={({isActive}) => isActive ? 'active' : ''} style={{ marginLeft: '24px' }}>
            <Avatar name="Kartik Sehgal" size={36} />
          </NavLink>
        </div>
      </div>
    </nav>
  );
}
