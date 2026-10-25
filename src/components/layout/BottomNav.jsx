import { NavLink } from 'react-router-dom';
import Icon from '../common/Icon';
import { navigation } from './navigation';

export default function BottomNav() {
  return (
    <nav className="bottom-nav" aria-label="Mobile navigation">
      {navigation.map(item => (
        <NavLink key={item.to} to={item.to} end={item.to === '/dashboard'} className={({ isActive }) => isActive ? 'active' : ''}>
          <Icon name={item.icon} size={20} />
          <span>{item.to === '/updates' ? 'Updates' : item.to === '/notifications' ? 'Alerts' : item.to === '/profile' ? 'Profile' : item.label}</span>
        </NavLink>
      ))}
    </nav>
  );
}

