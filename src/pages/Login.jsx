import { useState } from 'react';
import { Link, useLocation, useNavigate, useSearchParams } from 'react-router-dom';
import Button from '../components/common/Button';
import Input from '../components/common/Input';
import Icon from '../components/common/Icon';
import Avatar from '../components/common/Avatar';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';

const emptySignup = {
  name: '',
  email: '',
  password: '',
  confirmPassword: '',
  block: '',
  apartment: ''
};

export default function Login() {
  const [searchParams, setSearchParams] = useSearchParams();
  const mode = searchParams.get('mode') === 'signup' ? 'signup' : 'login';
  const [loginData, setLoginData] = useState({ email: '', password: '' });
  const [signupData, setSignupData] = useState(emptySignup);
  const [errors, setErrors] = useState({});
  const { user, login, signup, logout } = useAuth();
  const toast = useToast();
  const navigate = useNavigate();
  const location = useLocation();
  // Return to the protected page that sent the user here.
  const destination = location.state?.from || '/dashboard';

  const setMode = (nextMode) => {
    setSearchParams(nextMode === 'signup' ? { mode: 'signup' } : {}, { replace: true, state: location.state });
  };

  const changeMode = (nextMode) => {
    setMode(nextMode);
    setErrors({});
  };

  const validateLogin = () => {
    const nextErrors = {};
    if (!loginData.email.trim()) nextErrors.email = 'Email is required.';
    else if (!/^\S+@\S+\.\S+$/.test(loginData.email.trim())) nextErrors.email = 'Enter a valid email address.';
    if (!loginData.password) nextErrors.password = 'Password is required.';
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const validateSignup = () => {
    const nextErrors = {};
    if (signupData.name.trim().length < 2) nextErrors.name = 'Enter your full name.';
    if (!/^\S+@\S+\.\S+$/.test(signupData.email.trim())) nextErrors.email = 'Enter a valid email address.';
    if (signupData.password.length < 6) nextErrors.password = 'Use at least 6 characters.';
    if (signupData.confirmPassword !== signupData.password) nextErrors.confirmPassword = 'Passwords do not match.';
    if (!signupData.block.trim()) nextErrors.block = 'Block is required.';
    if (signupData.apartment.trim().length < 2) nextErrors.apartment = 'Apartment number is required.';
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const submitLogin = (event) => {
    event.preventDefault();
    if (!validateLogin()) return;

    const result = login(loginData);
    if (!result.success) {
      setErrors({ form: result.message });
      return;
    }

    toast(`Welcome back, ${result.user.name}`);
    navigate(destination, { replace: true });
  };

  const submitSignup = (event) => {
    event.preventDefault();
    if (!validateSignup()) return;

    const result = signup(signupData);
    if (!result.success) {
      setErrors({ email: result.message });
      return;
    }

    toast('Account created successfully');
    navigate(destination, { replace: true });
  };

  const fillDemoAccount = (email, password) => {
    setMode('login');
    setLoginData({ email, password });
    setErrors({});
  };

  if (user) {
    return (
      <div className="login-layout auth-session-layout">
        <section className="login-welcome">
          <span className="auth-brand-icon"><Icon name="community" size={28} /></span>
          <p className="eyebrow">CROWDSOLVE · RAJPURA</p>
          <h2>Your neighborhood.<br /><em>Your voice.</em></h2>
          <p>Report local issues, join community discussions and follow every update from one place.</p>
        </section>
        <section className="login-form auth-session">
          <Avatar name={user.name} size={72} />
          <span className="account-status"><span /> Signed in</span>
          <h2>{user.name}</h2>
          <p>{user.email}<br />{user.role} · Block {user.block}, {user.apartment}</p>
          <Button variant="primary" className="full-width" onClick={() => navigate('/dashboard')}>Continue to dashboard</Button>
          <Button variant="outline" className="full-width" onClick={() => { logout(); setMode('login'); }}>Use another account</Button>
          <Link className="admin-signup-link" to="/">← About CrowdSolve</Link>
        </section>
      </div>
    );
  }

  return (
    <div className="login-layout">
      <section className="login-welcome">
        <span className="auth-brand-icon"><Icon name="community" size={28} /></span>
        <p className="eyebrow">CROWDSOLVE · RAJPURA</p>
        <h2>A better place<br />to live. <em>Together.</em></h2>
        <p>Connect with your neighbors, report what needs attention and see local progress as it happens.</p>
        <div className="auth-highlights">
          <span><Icon name="shield" size={17} /> Verified community access</span>
          <span><Icon name="bell" size={17} /> Live issue updates</span>
          <span><Icon name="community" size={17} /> Resident led discussions</span>
        </div>
      </section>

      <section className="login-form">
        <Link className="back-link" to="/">← About CrowdSolve</Link>
        <p className="auth-kicker">WELCOME</p>
        <h2>{mode === 'login' ? 'Sign in to CrowdSolve' : 'Create your resident account'}</h2>
        <p>{mode === 'login' ? 'Enter your details to open your community dashboard.' : 'Join the Rajpura community in less than a minute.'}</p>

        <div className="auth-tabs" role="tablist" aria-label="Account options">
          <button type="button" role="tab" aria-selected={mode === 'login'} className={mode === 'login' ? 'auth-tab active' : 'auth-tab'} onClick={() => changeMode('login')}>Log in</button>
          <button type="button" role="tab" aria-selected={mode === 'signup'} className={mode === 'signup' ? 'auth-tab active' : 'auth-tab'} onClick={() => changeMode('signup')}>Sign up</button>
        </div>

        {mode === 'login' ? (
          <form onSubmit={submitLogin} noValidate>
            <Input label="Email address" type="email" autoComplete="email" placeholder="you@example.com" aria-invalid={Boolean(errors.email)} aria-describedby={errors.email ? "auth-email-error" : undefined} value={loginData.email} onChange={event => setLoginData({ ...loginData, email: event.target.value })} />
            {errors.email && <p id="auth-email-error" className="field-error" role="alert">{errors.email}</p>}
            <Input label="Password" type="password" autoComplete="current-password" placeholder="Enter your password" aria-invalid={Boolean(errors.password)} aria-describedby={errors.password ? "auth-password-error" : undefined} value={loginData.password} onChange={event => setLoginData({ ...loginData, password: event.target.value })} />
            {errors.password && <p id="auth-password-error" className="field-error" role="alert">{errors.password}</p>}
            {errors.form && <div className="auth-error" role="alert">{errors.form}</div>}
            <Button type="submit" variant="primary" className="full-width">Log in <Icon name="arrow" size={17} /></Button>

            <div className="demo-accounts">
              <div className="demo-heading"><span>Demo accounts</span></div>
              <button type="button" className="demo-account" onClick={() => fillDemoAccount('resident@crowdsolve.com', 'resident123')}>
                <span className="demo-icon resident"><Icon name="profile" size={18} /></span>
                <span><strong>Resident demo</strong><small>resident@crowdsolve.com · resident123</small></span>
                <Icon name="chevron" size={15} />
              </button>
              <button type="button" className="demo-account" onClick={() => fillDemoAccount('admin@crowdsolve.com', 'admin123')}>
                <span className="demo-icon admin"><Icon name="shield" size={18} /></span>
                <span><strong>Admin demo</strong><small>admin@crowdsolve.com · admin123</small></span>
                <Icon name="chevron" size={15} />
              </button>
            </div>
            <Link className="admin-signup-link" to="/admin-signup"><Icon name="shield" size={15} /> Create an Admin account with a code</Link>
          </form>
        ) : (
          <form onSubmit={submitSignup} noValidate>
            <Input label="Full name" type="text" autoComplete="name" placeholder="Your full name" aria-invalid={Boolean(errors.name)} aria-describedby={errors.name ? "auth-name-error" : undefined} value={signupData.name} onChange={event => setSignupData({ ...signupData, name: event.target.value })} />
            {errors.name && <p id="auth-name-error" className="field-error" role="alert">{errors.name}</p>}
            <Input label="Email address" type="email" autoComplete="email" placeholder="you@example.com" aria-invalid={Boolean(errors.email)} aria-describedby={errors.email ? "auth-email-error" : undefined} value={signupData.email} onChange={event => setSignupData({ ...signupData, email: event.target.value })} />
            {errors.email && <p id="auth-email-error" className="field-error" role="alert">{errors.email}</p>}
            <div className="auth-form-grid">
              <div>
                <Input label="Block" type="text" placeholder="B" aria-invalid={Boolean(errors.block)} aria-describedby={errors.block ? "auth-block-error" : undefined} value={signupData.block} onChange={event => setSignupData({ ...signupData, block: event.target.value })} />
                {errors.block && <p id="auth-block-error" className="field-error" role="alert">{errors.block}</p>}
              </div>
              <div>
                <Input label="Apartment" type="text" placeholder="B-302" aria-invalid={Boolean(errors.apartment)} aria-describedby={errors.apartment ? "auth-apartment-error" : undefined} value={signupData.apartment} onChange={event => setSignupData({ ...signupData, apartment: event.target.value })} />
                {errors.apartment && <p id="auth-apartment-error" className="field-error" role="alert">{errors.apartment}</p>}
              </div>
            </div>
            <div className="auth-form-grid">
              <div>
                <Input label="Password" type="password" autoComplete="new-password" placeholder="At least 6 characters" aria-invalid={Boolean(errors.password)} aria-describedby={errors.password ? "auth-password-error" : undefined} value={signupData.password} onChange={event => setSignupData({ ...signupData, password: event.target.value })} />
                {errors.password && <p id="auth-password-error" className="field-error" role="alert">{errors.password}</p>}
              </div>
              <div>
                <Input label="Confirm password" type="password" autoComplete="new-password" placeholder="Repeat password" aria-invalid={Boolean(errors.confirmPassword)} aria-describedby={errors.confirmPassword ? "auth-confirmPassword-error" : undefined} value={signupData.confirmPassword} onChange={event => setSignupData({ ...signupData, confirmPassword: event.target.value })} />
                {errors.confirmPassword && <p id="auth-confirmPassword-error" className="field-error" role="alert">{errors.confirmPassword}</p>}
              </div>
            </div>
            <p className="resident-note"><Icon name="shield" size={15} /> New accounts receive Resident access. Admin access is assigned by community management.</p>
            <Button type="submit" variant="primary" className="full-width">Create account <Icon name="arrow" size={17} /></Button>
            <Link className="admin-signup-link" to="/admin-signup"><Icon name="shield" size={15} /> Have an admin code? Create an Admin account</Link>
          </form>
        )}
      </section>
    </div>
  );
}
