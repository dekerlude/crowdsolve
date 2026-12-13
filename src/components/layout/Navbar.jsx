import { isNotificationRead } from '../../data/notifications';
import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import Avatar from '../common/Avatar';
import Icon from '../common/Icon';
import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../context/ThemeContext';
import { useAppStore } from '../../store/useAppStore';
import { navigation } from './navigation';
import { useToast } from '../../context/ToastContext';

// Show navigation and management links according to the signed-in role.
export default function Navbar() {
  const { user, role, logout } = useAuth();
  const { dark, toggleTheme } = useTheme();
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const toast = useToast();
  const [menuOpen, setMenuOpen] = useState(false);
  const notifications = useAppStore(state => state.notifications);
  const unread = notifications.filter(item => !isNotificationRead(item, user.id)).length;
  const currentPage = navigation.find(item => item.to === pathname)?.label
    || (pathname.startsWith('/issues/') ? 'Issue details' : pathname.startsWith('/events/') ? 'Event details'
    : pathname === '/report-issue' ? 'Report an issue' : pathname === '/admin' ? 'Admin dashboard' : 'Your account');

  useEffect(() => {
    setMenuOpen(false);
    window.scrollTo(0, 0);
  }, [pathname]);
  useEffect(() => {
    const closeOnEscape = event => { if (event.key === 'Escape') setMenuOpen(false); };
    window.addEventListener('keydown', closeOnEscape);
    return () => window.removeEventListener('keydown', closeOnEscape);
  }, []);

  const handleLogout = () => {
    logout();
    toast('You have been signed out');
    navigate('/login');
  };

  return (
    <>
      <a className="skip-link" href="#main-content">Skip to content</a>
      {menuOpen && <button className="nav-backdrop" aria-label="Close navigation" onClick={() => setMenuOpen(false)} />}
      <aside id="sidebar" className={menuOpen ? 'sidebar is-open' : 'sidebar'}>
        <Link to="/" className="brand">
          <span className="brand-mark"><Icon name="community" size={23} /></span>
          <span>CrowdSolve<small>YOUR NEIGHBORHOOD, CONNECTED</small></span>
        </Link>
        <div className="sidebar-label">WORKSPACE</div>
        <nav className="sidebar-nav" aria-label="Main navigation">
          {navigation.map(item => (
            <NavLink key={item.to} to={item.to} end={item.to === '/dashboard'}
              className={({ isActive }) => isActive ? 'sidebar-link active' : 'sidebar-link'}>
              <Icon name={item.icon} /><span>{item.label}</span>
              {item.to === '/notifications' && unread > 0 && <span className="nav-count">{unread}</span>}
            </NavLink>
          ))}
          {role === 'Admin' && <NavLink to="/admin" className="sidebar-link"><Icon name="shield" />Admin dashboard</NavLink>}
        </nav>
        <div className="sidebar-bottom">
          <div className="neighborhood-card">
            <span className="neighborhood-icon"><Icon name="pin" /></span>
            <div><strong>Rajpura</strong><small>Good neighbors. Better living.</small></div>
            <span className="online-dot" />
          </div>
          <div className="sidebar-account-wrap">
            <Link to="/profile" className="sidebar-account">
              <Avatar name={user?.name || 'Guest'} size={36} />
              <div><strong>{user?.name || 'Welcome, neighbor'}</strong><small>{role} account · View profile</small></div>
              <Icon name="chevron" size={16} />
            </Link>
            <button type="button" className="sidebar-logout" onClick={handleLogout} aria-label="Sign out">
              <Icon name="logout" size={17} />
              <span>Sign out</span>
            </button>
          </div>
        </div>
      </aside>
      <header className="topbar">
        <div className="topbar-location">
          <button className="icon-button mobile-menu" aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen} aria-controls="sidebar" onClick={() => setMenuOpen(!menuOpen)}>
            <Icon name={menuOpen ? 'close' : 'menu'} />
          </button>
          <span className="breadcrumb-root">Your workspace</span>
          <span className="breadcrumb-divider">/</span>
          <strong>{currentPage}</strong>
        </div>
        <div className="topbar-actions">
          <span className="topbar-date">{new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}</span>
          <button className="icon-button" onClick={toggleTheme} aria-label={dark ? 'Use light theme' : 'Use dark theme'}><Icon name={dark ? 'sun' : 'moon'} /></button>
          <Link to="/notifications" className="icon-button notification-button" aria-label={`Notifications, ${unread} unread`}>
            <Icon name="bell" />{unread > 0 && <span className="notification-dot" />}
          </Link>
          <Link to="/profile" className="topbar-profile" aria-label="Open your profile"><Avatar name={user?.name || 'Guest'} size={36} /></Link>
          <button type="button" className="topbar-logout" onClick={handleLogout} aria-label="Log out of CrowdSolve">
            <Icon name="logout" size={16} />
            <span>Logout</span>
          </button>
        </div>
      </header>
    </>
  );
}

