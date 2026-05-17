import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ThemeToggle } from '../context/ThemeContext';
import './Signup.css';

interface SignupForm {
  fullName: string; email: string; username: string;
  password: string; confirmPassword: string;
}
interface FormErrors {
  fullName?: string; email?: string; username?: string;
  password?: string; confirmPassword?: string;
}

const FULL_NAME_RE = /^[A-Z][a-zA-Z]*(\s[A-Z][a-zA-Z]*)*$/;
const EMAIL_RE     = /^[^\s@]+@[^\s@]+\.(com|org|in)$/i;
const USERNAME_RE  = /^[a-z0-9!@#$%^&*()_+\-=[\]{};':"\\|,.<>/?`~]+$/;
const PASSWORD_RE  = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*()_+\-=[\]{};':"\\|,.<>/?`~]).{8,16}$/;

function getStrength(pw: string): { label: string; level: number } {
  if (!pw) return { label: '', level: 0 };
  let s = 0;
  if (pw.length >= 8)           s++;
  if (/[A-Z]/.test(pw))         s++;
  if (/\d/.test(pw))            s++;
  if (/[^a-zA-Z0-9]/.test(pw))  s++;
  if (pw.length >= 12)          s++;
  if (s <= 2) return { label: 'Weak',   level: 1 };
  if (s <= 3) return { label: 'Fair',   level: 2 };
  if (s <= 4) return { label: 'Good',   level: 3 };
  return       { label: 'Strong', level: 4 };
}

const STRENGTH_COLORS = ['', '#ed4956', '#ff9500', '#0095f6', '#29cc4a'];

export default function Signup() {
  const navigate = useNavigate();
  const [form, setForm]     = useState<SignupForm>({ fullName: '', email: '', username: '', password: '', confirmPassword: '' });
  const [errors, setErrors] = useState<FormErrors>({});
  const [showPw, setShowPw] = useState(false);
  const [showCf, setShowCf] = useState(false);
  const [touched, setTouched] = useState<Partial<Record<keyof SignupForm, boolean>>>({});

  const strength = getStrength(form.password);

  const validateField = (name: keyof SignupForm, value: string): string | undefined => {
    switch (name) {
      case 'fullName':
        if (!value.trim())                     return 'Please provide a valid Full Name';
        if (!FULL_NAME_RE.test(value.trim()))  return 'Each word must start with a capital letter (letters only)';
        return undefined;
      case 'email':
        if (!value.trim())                    return 'Please provide a valid Email Address';
        if (!EMAIL_RE.test(value.trim()))     return 'Enter a valid email with .com / .org / .in domain';
        return undefined;
      case 'username':
        if (!value.trim())                    return 'Please provide a valid Username';
        if (!USERNAME_RE.test(value))         return 'Only lowercase letters, digits, and special characters';
        return undefined;
      case 'password':
        if (!value)                           return 'Please provide a valid Password';
        if (!PASSWORD_RE.test(value))         return 'Min 8–16 chars with uppercase, lowercase, digit & special char';
        return undefined;
      case 'confirmPassword':
        if (!value)                           return 'Please confirm your password';
        if (value !== form.password)          return 'Passwords do not match';
        return undefined;
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
    if (touched[name as keyof SignupForm])
      setErrors(prev => ({ ...prev, [name]: validateField(name as keyof SignupForm, value) }));
    if (name === 'password' && touched.confirmPassword)
      setErrors(prev => ({ ...prev, confirmPassword: form.confirmPassword !== value ? 'Passwords do not match' : undefined }));
    if (name === 'confirmPassword')
      setErrors(prev => ({ ...prev, confirmPassword: value !== form.password ? 'Passwords do not match' : undefined }));
  };

  const handleBlur = (e: React.FocusEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setTouched(prev => ({ ...prev, [name]: true }));
    setErrors(prev => ({ ...prev, [name]: validateField(name as keyof SignupForm, value) }));
  };

  const validate = (): boolean => {
    const fields: (keyof SignupForm)[] = ['fullName', 'email', 'username', 'password', 'confirmPassword'];
    const e: FormErrors = {};
    fields.forEach(f => { const err = validateField(f, form[f]); if (err) e[f] = err; });
    setErrors(e);
    setTouched({ fullName: true, email: true, username: true, password: true, confirmPassword: true });
    return Object.keys(e).length === 0;
  };

  const handleSubmit = () => {
    if (validate()) navigate('/home');
  };

  return (
    <div className="auth-bg signup-bg">
      <ThemeToggle className="auth-theme-btn" />

      <div className="signup-wrapper">
        <div className="auth-card signup-card">
          <div className="instagram-logo">Instagram</div>
          <p className="signup-tagline">Sign up to see photos and videos from your friends.</p>

          <button className="btn-facebook">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" width="16" height="16">
              <path d="M24 12.073C24 5.446 18.627 0 12 0S0 5.446 0 12.073C0 18.1 4.388 23.094 10.125 24v-8.437H7.078v-3.49h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.49h-2.796V24C19.612 23.094 24 18.1 24 12.073z"/>
            </svg>
            Sign up with Facebook
          </button>

          <div className="divider"><span>OR</span></div>

          <form onSubmit={e => { e.preventDefault(); handleSubmit(); }} noValidate className="auth-form">
            {/* Full Name */}
            <div className={`input-wrap ${errors.fullName && touched.fullName ? 'has-error' : ''}`}>
              <input id="su-fullName" type="text" name="fullName" placeholder=" "
                value={form.fullName} onChange={handleChange} onBlur={handleBlur} autoComplete="name" />
              <label htmlFor="su-fullName">Full Name</label>
              {errors.fullName && touched.fullName && <span className="field-error">{errors.fullName}</span>}
            </div>

            {/* Email */}
            <div className={`input-wrap ${errors.email && touched.email ? 'has-error' : ''}`}>
              <input id="su-email" type="email" name="email" placeholder=" "
                value={form.email} onChange={handleChange} onBlur={handleBlur} autoComplete="email" />
              <label htmlFor="su-email">Mobile Number or Email</label>
              {errors.email && touched.email && <span className="field-error">{errors.email}</span>}
            </div>

            {/* Username */}
            <div className={`input-wrap ${errors.username && touched.username ? 'has-error' : ''}`}>
              <input id="su-username" type="text" name="username" placeholder=" "
                value={form.username} onChange={handleChange} onBlur={handleBlur} autoComplete="username" />
              <label htmlFor="su-username">Username</label>
              {errors.username && touched.username && <span className="field-error">{errors.username}</span>}
            </div>

            {/* Password */}
            <div className={`input-wrap password-wrap ${errors.password && touched.password ? 'has-error' : ''}`}>
              <input id="su-password" type={showPw ? 'text' : 'password'} name="password" placeholder=" "
                value={form.password} onChange={handleChange} onBlur={handleBlur} autoComplete="new-password" />
              <label htmlFor="su-password">Password</label>
              {form.password && (
                <button type="button" className="show-hide-btn" onClick={() => setShowPw(p => !p)} tabIndex={-1}>
                  {showPw ? 'Hide' : 'Show'}
                </button>
              )}
              {errors.password && touched.password && <span className="field-error">{errors.password}</span>}
              {form.password && !errors.password && (
                <div className="strength-bar">
                  {[1,2,3,4].map(n => (
                    <div key={n} className="strength-seg"
                      style={{ background: n <= strength.level ? STRENGTH_COLORS[strength.level] : 'var(--border)' }} />
                  ))}
                  <span className="strength-label" style={{ color: STRENGTH_COLORS[strength.level] }}>
                    {strength.label}
                  </span>
                </div>
              )}
            </div>

            {/* Confirm Password */}
            <div className={`input-wrap password-wrap ${errors.confirmPassword ? 'has-error' : ''}`}>
              <input id="su-confirm" type={showCf ? 'text' : 'password'} name="confirmPassword" placeholder=" "
                value={form.confirmPassword} onChange={handleChange} onBlur={handleBlur} autoComplete="new-password" />
              <label htmlFor="su-confirm">Confirm Password</label>
              {form.confirmPassword && (
                <button type="button" className="show-hide-btn" onClick={() => setShowCf(p => !p)} tabIndex={-1}>
                  {showCf ? 'Hide' : 'Show'}
                </button>
              )}
              {errors.confirmPassword && <span className="field-error">{errors.confirmPassword}</span>}
            </div>

            <p className="terms-text">
              By signing up, you agree to our <a href="#!">Terms</a>,{' '}
              <a href="#!">Privacy Policy</a> and <a href="#!">Cookies Policy</a>.
            </p>

            <button type="submit" className="btn-primary">Sign up</button>
          </form>
        </div>

        <div className="auth-card auth-card--secondary">
          <p>Have an account? <Link to="/login" className="ig-link">Log in</Link></p>
        </div>
      </div>
    </div>
  );
}
