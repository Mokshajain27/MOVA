import React, { useEffect, useState } from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { requestOtp, verifyOtp } from '../../services/mockAuth';
import { users, DEMO_OTP } from '../../data/mockData';
import { homeFor } from '../../routes/paths';

export default function Login() {
  const { user, login } = useAuth();
  const [step, setStep] = useState('email');
  const [email, setEmail] = useState('');
  const [otp, setOtp] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const [cooldown, setCooldown] = useState(0);
  const [info, setInfo] = useState('');

  useEffect(() => {
    if (!cooldown) return;
    const t = setTimeout(() => setCooldown(cooldown - 1), 1000);
    return () => clearTimeout(t);
  }, [cooldown]);

  if (user) return <Navigate to={homeFor(user.role)} replace />;

  const run = async (task) => {
    setBusy(true); setError(''); setInfo('');
    try { await task(); } catch (e) { setError(e.message); }
    setBusy(false);
  };

  const submitEmail = (e) => {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.(edu|edu\.in|ac\.in|in)$/i.test(email.trim())) return setError('Enter a valid college email address.');
    run(async () => { await requestOtp(email); setStep('otp'); setCooldown(30); });
  };

  const submitOtp = (e) => {
    e.preventDefault();
    if (!/^\d{6}$/.test(otp)) return setError('Enter the 6-digit code.');
    run(async () => login(await verifyOtp(email, otp)));
  };

  const resend = () => run(async () => {
    await requestOtp(email); setCooldown(30); setOtp(''); setInfo(`Demo code is still ${DEMO_OTP}. No email is sent.`);
  });

  return (
    <div className="auth">
      <div className="auth-side">
        <h1>MOVA</h1>
        <p>Mobility Intelligence &amp; Operations Platform for institutional transport.</p>
      </div>
      <div className="auth-main">
        <div className="auth-box">
          <h2>{step === 'email' ? 'Sign in' : 'Verify code'}</h2>
          <p className="notice">Demo mode: mock sign-in with no real security. No email is sent. Code: <b>{DEMO_OTP}</b></p>
          {step === 'email' ? (
            <form onSubmit={submitEmail} noValidate>
              <label htmlFor="email">College email</label>
              <input id="email" type="email" autoComplete="email" value={email} placeholder="name@college.edu" onChange={(e) => { setEmail(e.target.value); setError(''); }} />
              {error && <p className="error" role="alert">{error}</p>}
              <button className="btn full" disabled={busy}>{busy ? 'Sending…' : 'Send code'}</button>
              <p className="muted">Demo accounts</p>
              <div className="chips">
                {users.map((u) => <button type="button" key={u.role} onClick={() => { setEmail(u.email); setError(''); }}>{u.role.toLowerCase()}</button>)}
              </div>
            </form>
          ) : (
            <form onSubmit={submitOtp} noValidate>
              <label htmlFor="otp">6-digit code for {email}</label>
              <input id="otp" inputMode="numeric" autoComplete="one-time-code" maxLength={6} autoFocus value={otp} onChange={(e) => { setOtp(e.target.value.replace(/\D/g, '')); setError(''); }} />
              {error && <p className="error" role="alert">{error}</p>}
              {info && <p className="muted" role="status">{info}</p>}
              <button className="btn full" disabled={busy}>{busy ? 'Please wait…' : 'Verify and continue'}</button>
              <div className="actions between">
                <button type="button" className="link" onClick={() => { setStep('email'); setOtp(''); setError(''); setInfo(''); }}>Change email</button>
                <button type="button" className="link" disabled={busy || cooldown > 0} onClick={resend}>{cooldown ? `Resend in ${cooldown}s` : 'Resend code'}</button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
