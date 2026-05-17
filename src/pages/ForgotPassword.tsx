import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ThemeToggle } from '../context/ThemeContext';
import './ForgotPassword.css';

type Step = 1 | 2 | 3;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.(com|org|in)$/i;
const PASSWORD_RE = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*()_+\-=[\]{};':"\\|,.<>/?`~]).{8,16}$/;

export default function ForgotPassword() {
  const navigate = useNavigate();
  const [step, setStep]         = useState<Step>(1);
  const [email, setEmail]       = useState('');
  const [emailErr, setEmailErr] = useState('');
  const [code, setCode]         = useState('');
  const [codeErr, setCodeErr]   = useState('');
  const [newPw, setNewPw]       = useState('');
  const [confirmPw, setConfirmPw] = useState('');
  const [pwErr, setPwErr]       = useState('');
  const [showPw, setShowPw]     = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  /* Step 1 — find account */
  const handleFindAccount = () => {
    if (!email.trim()) { setEmailErr('Please provide a valid Email Address'); return; }
    if (!EMAIL_RE.test(email.trim())) { setEmailErr('Enter a valid email with .com / .org / .in domain'); return; }
    setEmailErr('');
    setStep(2);
  };

  /* Step 2 — verify code */
  const handleVerify = () => {
    if (code.length !== 6 || !/^\d+$/.test(code)) {
      setCodeErr('Enter the 6-digit code sent to your email'); return;
    }
    setCodeErr('');
    setStep(3);
  };

  /* Step 3 — set new password */
  const handleReset = () => {
    if (!newPw)                       { setPwErr('Please provide a valid Password'); return; }
    if (!PASSWORD_RE.test(newPw))     { setPwErr('Min 8–16 chars with uppercase, lowercase, digit & special char'); return; }
    if (newPw !== confirmPw)          { setPwErr('Passwords do not match'); return; }
    setPwErr('');
    navigate('/login', { state: { resetSuccess: true } });
  };

  return (
    <div className="fp-bg">
      <ThemeToggle className="fp-theme-btn" />

      <div className="fp-card-wrap">
        {/* Progress indicator */}
        <div className="fp-steps">
          {([1, 2, 3] as Step[]).map(s => (
            <React.Fragment key={s}>
              <div className={`fp-step-dot ${step >= s ? 'active' : ''}`}>{s}</div>
              {s < 3 && <div className={`fp-step-line ${step > s ? 'active' : ''}`} />}
            </React.Fragment>
          ))}
        </div>

        <div className="fp-card">
          {/* Lock icon */}
          <div className="fp-icon">
            <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
              <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
              <path d="M7 11V7a5 5 0 0 1 10 0v4" />
            </svg>
          </div>

          {/* ─── Step 1: Find account ─── */}
          {step === 1 && (
            <>
              <h2 className="fp-title">Trouble logging in?</h2>
              <p className="fp-desc">Enter your email address and we'll send you a code to reset your password.</p>
              <form onSubmit={e => { e.preventDefault(); handleFindAccount(); }} noValidate className="fp-form">
                <div className={`input-wrap ${emailErr ? 'has-error' : ''}`}>
                  <input
                    id="fp-email"
                    type="email"
                    name="email"
                    placeholder=" "
                    value={email}
                    onChange={e => { setEmail(e.target.value); setEmailErr(''); }}
                    autoComplete="email"
                  />
                  <label htmlFor="fp-email">Email address</label>
                  {emailErr && <span className="field-error">{emailErr}</span>}
                </div>
                <button type="submit" className="btn-primary">Send Reset Code</button>
              </form>
              <div className="fp-divider"><span>OR</span></div>
              <Link to="/signup" className="fp-create-link">Create new account</Link>
            </>
          )}

          {/* ─── Step 2: Enter verification code ─── */}
          {step === 2 && (
            <>
              <h2 className="fp-title">Enter confirmation code</h2>
              <p className="fp-desc">
                A 6-digit code was sent to <strong>{email}</strong>.
                Enter it below to verify your identity.
              </p>
              <form onSubmit={e => { e.preventDefault(); handleVerify(); }} noValidate className="fp-form">
                <div className={`input-wrap fp-code-wrap ${codeErr ? 'has-error' : ''}`}>
                  <input
                    id="fp-code"
                    type="text"
                    inputMode="numeric"
                    maxLength={6}
                    placeholder=" "
                    value={code}
                    onChange={e => { setCode(e.target.value.replace(/\D/g, '')); setCodeErr(''); }}
                  />
                  <label htmlFor="fp-code">6-digit code</label>
                  {codeErr && <span className="field-error">{codeErr}</span>}
                </div>
                <button type="submit" className="btn-primary">Verify Code</button>
                <button type="button" className="fp-resend-btn" onClick={() => setCode('')}>
                  Didn't receive it? Resend code
                </button>
              </form>
            </>
          )}

          {/* ─── Step 3: New password ─── */}
          {step === 3 && (
            <>
              <h2 className="fp-title">Create new password</h2>
              <p className="fp-desc">Your new password must be 8–16 characters and include uppercase, lowercase, a digit, and a special character.</p>
              <form onSubmit={e => { e.preventDefault(); handleReset(); }} noValidate className="fp-form">
                <div className={`input-wrap password-wrap ${pwErr && !newPw ? 'has-error' : ''}`}>
                  <input
                    id="fp-newpw"
                    type={showPw ? 'text' : 'password'}
                    placeholder=" "
                    value={newPw}
                    onChange={e => { setNewPw(e.target.value); setPwErr(''); }}
                    autoComplete="new-password"
                  />
                  <label htmlFor="fp-newpw">New password</label>
                  {newPw && (
                    <button type="button" className="show-hide-btn" onClick={() => setShowPw(p => !p)} tabIndex={-1}>
                      {showPw ? 'Hide' : 'Show'}
                    </button>
                  )}
                </div>
                <div className={`input-wrap password-wrap ${pwErr ? 'has-error' : ''}`}>
                  <input
                    id="fp-confirmpw"
                    type={showConfirm ? 'text' : 'password'}
                    placeholder=" "
                    value={confirmPw}
                    onChange={e => { setConfirmPw(e.target.value); setPwErr(''); }}
                    autoComplete="new-password"
                  />
                  <label htmlFor="fp-confirmpw">Confirm new password</label>
                  {confirmPw && (
                    <button type="button" className="show-hide-btn" onClick={() => setShowConfirm(p => !p)} tabIndex={-1}>
                      {showConfirm ? 'Hide' : 'Show'}
                    </button>
                  )}
                  {pwErr && <span className="field-error">{pwErr}</span>}
                </div>
                <button type="submit" className="btn-primary">Save New Password</button>
              </form>
            </>
          )}
        </div>

        <div className="fp-card fp-card--secondary">
          <Link to="/login" className="fp-back-link">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <polyline points="15 18 9 12 15 6" />
            </svg>
            Back to login
          </Link>
        </div>
      </div>
    </div>
  );
}
