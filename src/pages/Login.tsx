import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { ThemeToggle } from '../context/ThemeContext';
import './Login.css';

interface LoginForm  { username: string; password: string; }
interface FormErrors { username?: string; password?: string; general?: string; }

const LOCKOUT_DURATION = 60;
const MAX_ATTEMPTS     = 3;
const ATTEMPT_WINDOW   = 30000;

export default function Login() {
  const navigate    = useNavigate();
  const location    = useLocation();
  const resetSuccess = (location.state as any)?.resetSuccess;

  const [form, setForm]                   = useState<LoginForm>({ username: '', password: '' });
  const [errors, setErrors]               = useState<FormErrors>({});
  const [showPassword, setShowPassword]   = useState(false);
  const [failedAttempts, setFailedAttempts] = useState(0);
  const [firstAttemptTime, setFirstAttemptTime] = useState<number | null>(null);
  const [lockedOut, setLockedOut]         = useState(false);
  const [lockoutTimer, setLockoutTimer]   = useState(LOCKOUT_DURATION);

  useEffect(() => {
    let interval: ReturnType<typeof setInterval>;
    if (lockedOut) {
      setLockoutTimer(LOCKOUT_DURATION);
      interval = setInterval(() => {
        setLockoutTimer(prev => {
          if (prev <= 1) {
            clearInterval(interval);
            setLockedOut(false);
            setFailedAttempts(0);
            setFirstAttemptTime(null);
            return LOCKOUT_DURATION;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [lockedOut]);

  const validate = (): boolean => {
    const e: FormErrors = {};
    if (!form.username.trim()) e.username = 'Please provide a valid username';
    if (!form.password.trim()) e.password = 'Please provide a valid password';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleChange = (ev: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = ev.target;
    setForm(prev => ({ ...prev, [name]: value }));
    if (errors[name as keyof FormErrors]) setErrors(prev => ({ ...prev, [name]: undefined }));
  };

  const handleSubmit = () => {
    if (lockedOut || !validate()) return;
    const now = Date.now();
    if (firstAttemptTime && now - firstAttemptTime > ATTEMPT_WINDOW) {
      setFailedAttempts(0); setFirstAttemptTime(null);
    }
    const loginSuccess = form.username === 'yeswanth_dev' && form.password === 'Test@1234';
    if (!loginSuccess) {
      const count = failedAttempts + 1;
      setFailedAttempts(count);
      if (!firstAttemptTime) setFirstAttemptTime(now);
      if (count >= MAX_ATTEMPTS) {
        setLockedOut(true);
        setErrors({ general: 'Too many failed attempts. Please wait 1 minute.' });
      } else {
        setErrors({ general: 'Sorry, your password was incorrect. Please double-check your password.' });
      }
    } else {
      navigate('/home');
    }
  };

  return (
    <div className="auth-bg">
      <ThemeToggle className="auth-theme-btn" />

      <div className="login-wrapper">
        {/* Phone mockup — desktop only */}
        <div className="phone-mockup-panel" aria-hidden="true">
          <div className="phone-mockup">
            <div className="phone-notch" />
            <div className="phone-screen">
              <div className="mock-stories">
                {['#833ab4','#e1306c','#f77737','#fcb045'].map(c => (
                  <div key={c} className="mock-story" style={{ '--story-color': c } as React.CSSProperties} />
                ))}
              </div>
              <div className="mock-post">
                <div className="mock-post-header">
                  <div className="mock-avatar" />
                  <div className="mock-lines">
                    <div className="mock-line ml-short" /><div className="mock-line ml-xshort" />
                  </div>
                </div>
                <div className="mock-image mi-tall" />
                <div className="mock-post-actions"><div className="mock-line ml-medium" /></div>
              </div>
              <div className="mock-post">
                <div className="mock-post-header">
                  <div className="mock-avatar ma-orange" />
                  <div className="mock-lines">
                    <div className="mock-line ml-medium" /><div className="mock-line ml-xshort" />
                  </div>
                </div>
                <div className="mock-image mi-short" />
              </div>
            </div>
          </div>
        </div>

        {/* Right panel */}
        <div className="auth-right-panel">
          {/* Reset success toast */}
          {resetSuccess && (
            <div className="success-banner">Password reset successfully! Log in with your new password.</div>
          )}

          <div className="auth-card">
            <div className="instagram-logo">Instagram</div>

            {lockedOut && (
              <div className="lockout-banner">
                <span className="lockout-msg">Account temporarily locked</span>
                <span className="lockout-timer">{lockoutTimer}s</span>
                <span className="lockout-sub">Too many failed attempts</span>
              </div>
            )}

            {errors.general && !lockedOut && (
              <p className="error-banner">{errors.general}</p>
            )}

            <form onSubmit={e => { e.preventDefault(); handleSubmit(); }} noValidate className="auth-form">
              <div className={`input-wrap ${errors.username ? 'has-error' : ''}`}>
                <input
                  id="login-username" type="text" name="username"
                  placeholder=" " value={form.username}
                  onChange={handleChange} autoComplete="username" disabled={lockedOut}
                />
                <label htmlFor="login-username">Phone number, username, or email</label>
                {errors.username && <span className="field-error">{errors.username}</span>}
              </div>

              <div className={`input-wrap password-wrap ${errors.password ? 'has-error' : ''}`}>
                <input
                  id="login-password" type={showPassword ? 'text' : 'password'} name="password"
                  placeholder=" " value={form.password}
                  onChange={handleChange} autoComplete="current-password" disabled={lockedOut}
                />
                <label htmlFor="login-password">Password</label>
                {form.password && (
                  <button type="button" className="show-hide-btn" onClick={() => setShowPassword(p => !p)} tabIndex={-1}>
                    {showPassword ? 'Hide' : 'Show'}
                  </button>
                )}
                {errors.password && <span className="field-error">{errors.password}</span>}
              </div>

              <button type="submit" className="btn-primary" disabled={lockedOut}>
                {lockedOut ? `Locked (${lockoutTimer}s)` : 'Log in'}
              </button>
            </form>

            <div className="divider"><span>OR</span></div>

            <button className="btn-facebook">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" width="16" height="16">
                <path d="M24 12.073C24 5.446 18.627 0 12 0S0 5.446 0 12.073C0 18.1 4.388 23.094 10.125 24v-8.437H7.078v-3.49h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.49h-2.796V24C19.612 23.094 24 18.1 24 12.073z"/>
              </svg>
              Log in with Facebook
            </button>

            <Link to="/forgot-password" className="forgot-link">Forgot password?</Link>
          </div>

          <div className="auth-card auth-card--secondary">
            <p>Don't have an account? <Link to="/signup" className="ig-link">Sign up</Link></p>
          </div>
        </div>
      </div>
    </div>
  );
}
