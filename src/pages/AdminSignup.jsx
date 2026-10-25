import { useState } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import Button from '../components/common/Button';
import Input from '../components/common/Input';
import Icon from '../components/common/Icon';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';

const emptyForm = {
  name: '',
  email: '',
  block: '',
  apartment: '',
  password: '',
  confirmPassword: '',
  adminCode: ''
};

export default function AdminSignup() {
  const [form, setForm] = useState(emptyForm);
  const [errors, setErrors] = useState({});
  const { user, signup } = useAuth();
  const toast = useToast();
  const navigate = useNavigate();

  if (user) return <Navigate to={user.role === 'Admin' ? '/admin' : '/dashboard'} replace />;

  const change = (event) => {
    setForm({ ...form, [event.target.name]: event.target.value });
    setErrors({ ...errors, [event.target.name]: '', form: '' });
  };

  const submit = (event) => {
    event.preventDefault();
    const nextErrors = {};
    if (form.name.trim().length < 2) nextErrors.name = 'Enter your full name.';
    if (!/^\S+@\S+\.\S+$/.test(form.email)) nextErrors.email = 'Enter a valid email address.';
    if (!form.block.trim()) nextErrors.block = 'Block is required.';
    if (form.apartment.trim().length < 2) nextErrors.apartment = 'Apartment number is required.';
    if (form.password.length < 6) nextErrors.password = 'Use at least 6 characters.';
    if (form.confirmPassword !== form.password) nextErrors.confirmPassword = 'Passwords do not match.';
    if (!form.adminCode) nextErrors.adminCode = 'Admin code is required.';
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    const result = signup({ ...form, role: 'Admin' });
    if (!result.success) {
      setErrors({ [result.field || 'form']: result.message });
      return;
    }

    toast('Admin account created successfully');
    navigate('/admin', { replace: true });
  };

  return (
    <div className="login-layout admin-signup-layout">
      <section className="login-welcome admin-signup-welcome">
        <span className="auth-brand-icon"><Icon name="shield" size={28} /></span>
        <p className="eyebrow">AUTHORIZED ACCESS</p>
        <h2>Lead with care.<br /><em>Manage with clarity.</em></h2>
        <p>Admin accounts can manage every issue, post, event, poll, comment, and official update in CrowdSolve.</p>
        <div className="admin-code-note"><Icon name="shield" size={19} /><span><strong>Protected registration</strong><small>A valid community admin code is required.</small></span></div>
      </section>

      <section className="login-form">
        <Link className="back-link" to="/">← About CrowdSolve</Link>
        <p className="auth-kicker">ADMIN REGISTRATION</p>
        <h2>Create an Admin account</h2>
        <p>Enter your details and the code provided by community management.</p>
        <form onSubmit={submit} noValidate>
          <Input label="Full name" name="name" autoComplete="name" value={form.name} onChange={change} />
          {errors.name && <p className="field-error">{errors.name}</p>}
          <Input label="Email address" name="email" type="email" autoComplete="email" value={form.email} onChange={change} />
          {errors.email && <p className="field-error">{errors.email}</p>}
          <div className="auth-form-grid">
            <div><Input label="Block" name="block" value={form.block} onChange={change} />{errors.block && <p className="field-error">{errors.block}</p>}</div>
            <div><Input label="Apartment" name="apartment" value={form.apartment} onChange={change} />{errors.apartment && <p className="field-error">{errors.apartment}</p>}</div>
          </div>
          <div className="auth-form-grid">
            <div><Input label="Password" name="password" type="password" autoComplete="new-password" value={form.password} onChange={change} />{errors.password && <p className="field-error">{errors.password}</p>}</div>
            <div><Input label="Confirm password" name="confirmPassword" type="password" autoComplete="new-password" value={form.confirmPassword} onChange={change} />{errors.confirmPassword && <p className="field-error">{errors.confirmPassword}</p>}</div>
          </div>
          <div className="admin-code-field"><Input label="Admin code" name="adminCode" type="password" inputMode="numeric" placeholder="Enter the 5-digit code" value={form.adminCode} onChange={change} /></div>
          {errors.adminCode && <p className="field-error">{errors.adminCode}</p>}
          {errors.form && <div className="auth-error">{errors.form}</div>}
          <Button type="submit" variant="primary" className="full-width"><Icon name="shield" size={16} /> Create Admin account</Button>
          <Link className="admin-signup-link" to="/login">← Back to regular login</Link>
        </form>
      </section>
    </div>
  );
}
