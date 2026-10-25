import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Icon from '../components/common/Icon';
import ProductPreview from '../components/landing/ProductPreview';
import FeatureExplorer from '../components/landing/FeatureExplorer';
import '../styles/landing.css';

export default function Landing() {
  const { user } = useAuth();
  const [menuOpen, setMenuOpen] = useState(false);
  const [motionPaused, setMotionPaused] = useState(false);
  const mainLink = user ? '/dashboard' : '/login?mode=signup';
  const adminLink = user ? (user.role === 'Admin' ? '/admin' : '/login') : '/admin-signup';

  useEffect(() => {
    const previousTitle = document.title;
    document.title = 'CrowdSolve — Your neighborhood, connected';
    return () => { document.title = previousTitle; };
  }, []);

  return (
    <div className={'lp ' + (motionPaused ? 'lp-motion-paused' : '')}>
      <a className="skip-link" href="#landing-content">Skip to content</a>
      <header className="lp-header">
        <div className="lp-container lp-header-inner">
          <Link className="lp-brand" to="/" aria-label="CrowdSolve home"><span><Icon name="community" size={22} /></span>CrowdSolve<b>.</b></Link>
          <nav id="landing-navigation" aria-label="Landing navigation" className={'lp-nav ' + (menuOpen ? 'is-open' : '')} onClick={() => setMenuOpen(false)}>
            <a href="#how-it-works">Try it out</a><a href="#features">Explore features</a><a href="#join">Join us</a>
          </nav>
          <div className="lp-header-actions">
            {!user && <Link to="/login" className="lp-login-link">Log in</Link>}
            <Link to={mainLink} className="lp-button lp-button-small">{user ? 'Dashboard' : 'Get started'}<Icon name="arrow" size={16} /></Link>
            <button type="button" className="lp-menu-toggle" aria-label="Toggle navigation" aria-expanded={menuOpen} aria-controls="landing-navigation" onClick={() => setMenuOpen(!menuOpen)}><Icon name={menuOpen ? 'close' : 'menu'} /></button>
          </div>
        </div>
      </header>

      <div id="landing-content">
        <section className="lp-hero lp-container" aria-labelledby="landing-title">
          <div className="lp-hero-copy">
            <span className="lp-location-tag"><Icon name="pin" size={14} /> MADE FOR RAJPURA. MADE FOR YOU.</span>
            <h1 id="landing-title">Your neighborhood.<br /><em>A little better,<br />together.</em></h1>
            <p>Report a problem. Meet your neighbors.<br />See good things happen.</p>
            <div className="lp-hero-actions"><Link to={mainLink} className="lp-button">{user ? 'Open dashboard' : 'Find your community'}<Icon name="arrow" size={18} /></Link><a href="#features" className="lp-text-link">Take a look <Icon name="arrow" size={17} /></a></div>
            <div className="lp-hero-note"><span className="lp-neighbor-icons"><i>N</i><i>Y</i><i>U</i></span><span>A place for every neighbor.</span></div>
          </div>
          <div id="how-it-works" className="lp-hero-preview"><ProductPreview /><span className="lp-preview-caption"><Icon name="up" size={15} /> One streetlight. Four steps. Try the journey.</span></div>
        </section>

        <div className="lp-purpose-strip"><div className="lp-container"><span><Icon name="issues" />Report it.</span><i /><span><Icon name="community" />Rally together.</span><i /><span><Icon name="check" />Watch it improve.</span></div></div>

        <section id="features" className="lp-container lp-section" aria-labelledby="features-heading">
          <div className="lp-section-heading"><div><span className="lp-overline">LESS SCROLLING. MORE DOING.</span><h2 id="features-heading">A whole community.<br /><em>One simple space.</em></h2></div><p>Pick a feature.<br />Give it a try.</p></div>
          <FeatureExplorer user={user} />
          <div className="lp-extras">{[{ icon: 'sun', label: 'Rajpura weather' }, { icon: 'search', label: 'Search & filters' }, { icon: 'profile', label: 'Your profile' }, { icon: 'moon', label: 'Light & dark mode' }].map(item => <span key={item.label}><Icon name={item.icon} size={19} />{item.label}</span>)}</div>
        </section>

        <section id="join" className="lp-join" aria-labelledby="join-heading">
          <div className="lp-container lp-join-inner">
            <div><span className="lp-overline">YOUR NEXT CHAPTER, RIGHT HERE.</span><h2 id="join-heading">Come on in.<br /><em>You belong here.</em></h2></div>
            <div className="lp-join-options">
              <Link to={mainLink} className="lp-join-card"><span className="lp-feature-icon"><Icon name="community" size={25} /></span><div><h3>{user ? 'Your community' : 'I’m a resident'}</h3><p>Report. Connect. Take part.</p></div><Icon name="arrow" size={23} /></Link>
              <Link to={adminLink} className="lp-join-card"><span className="lp-feature-icon"><Icon name="shield" size={25} /></span><div><h3>{user?.role === 'Admin' ? 'Admin center' : 'I’m an admin'}</h3><p>Manage. Organize. Make progress.</p></div><Icon name="arrow" size={23} /></Link>
              <small><Icon name="shield" size={13} /> Admin signup requires your community code.</small>
            </div>
          </div>
        </section>
      </div>

      <footer className="lp-footer lp-container">
        <Link className="lp-brand" to="/">CrowdSolve<b>.</b></Link>
        <span>© {new Date().getFullYear()} · Better, together.</span>
        <button type="button" aria-pressed={motionPaused} onClick={() => setMotionPaused(!motionPaused)}><span className="lp-motion-indicator" />{motionPaused ? 'Resume animations' : 'Pause animations'}</button>
      </footer>
    </div>
  );
}
