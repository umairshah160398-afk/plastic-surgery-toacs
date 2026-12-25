import React, { useState } from 'react';
import { ShieldCheck, Timer, Layers, Image as ImageIcon, LineChart } from 'lucide-react';
import { api, setStoredToken } from '../api.js';

export default function AuthScreen({ onAuthenticated }) {
  const [mode, setMode] = useState('login');
  const [form, setForm] = useState({ name: '', email: '', password: '', hospital: '', exam_session: 'FCPS Part II — 2027' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const endpoint = mode === 'login' ? '/api/auth/login' : '/api/auth/register';
      const data = await api(endpoint, { method: 'POST', body: form });
      if (data.token) setStoredToken(data.token);
      onAuthenticated(data.user);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleDemo = async () => {
    setError('');
    setLoading(true);
    try {
      const data = await api('/api/auth/demo', { method: 'POST' });
      if (data.token) setStoredToken(data.token);
      onAuthenticated(data.user);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-screen">
      <section className="auth-hero">
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <div className="brand-mark" style={{ width: 44, height: 44 }}>
              <img src="/icons/icon-192.png" alt="Plastic Surgery TOACS emblem" />
            </div>
            <div>
              <div style={{ fontSize: 15, fontWeight: 700, letterSpacing: '-0.01em' }}>Plastic Surgery TOACS</div>
              <div style={{ fontSize: 12, opacity: 0.78 }}>FCPS Examination Preparation Suite</div>
            </div>
          </div>
          <h1>Master Postgraduate Plastic Surgery TOACS Stations.</h1>
          <p style={{ fontSize: 15.5, opacity: 0.86, maxWidth: 500, lineHeight: 1.6 }}>
            Structured, examiner-oriented practice across all 8 FCPS subspecialties—built for Android phones, tablets, and desktop study with persistent progress tracking and offline-capable diagrams.
          </p>
          <div className="auth-feature-list">
            <div className="auth-feature"><Layers size={18} style={{ flexShrink: 0, marginTop: 2, color: '#5EEAD4' }} /> <span>47 realistic postgraduate TOACS cases covering Burns, Hand, Flaps, Head &amp; Neck, Congenital, Aesthetic, Tumours &amp; Anatomy</span></div>
            <div className="auth-feature"><Timer size={18} style={{ flexShrink: 0, marginTop: 2, color: '#5EEAD4' }} /> <span>Timed Mock Examination Mode with auto-advance, written answers &amp; custom 9-domain examiner rubrics</span></div>
            <div className="auth-feature"><ImageIcon size={18} style={{ flexShrink: 0, marginTop: 2, color: '#5EEAD4' }} /> <span>11 illustrative diagram-based stations, interactive Lund &amp; Browder calculator &amp; custom clinical image/PDF uploads</span></div>
            <div className="auth-feature"><LineChart size={18} style={{ flexShrink: 0, marginTop: 2, color: '#5EEAD4' }} /> <span>Smart spaced-revision queue, Rapid Revision drills, SQLite persistence, JSON backup &amp; PDF/Excel exports</span></div>
          </div>
        </div>
        <div style={{ marginTop: 36, fontSize: 12, opacity: 0.7, display: 'flex', alignItems: 'center', gap: 8 }}>
          <ShieldCheck size={15} />
          <span>Independent educational simulator. Not affiliated with CPSP. Practice cases clearly labelled.</span>
        </div>
      </section>

      <section className="auth-panel">
        <div className="auth-box">
          <div style={{ display: 'flex', gap: 8, marginBottom: 22, background: 'var(--bg-subtle)', padding: 4, borderRadius: 'var(--radius-sm)' }}>
            <button type="button" className={`btn btn-sm ${mode === 'login' ? 'btn-secondary' : 'btn-ghost'}`} style={{ flex: 1 }} onClick={() => { setMode('login'); setError(''); }}>
              Sign In
            </button>
            <button type="button" className={`btn btn-sm ${mode === 'register' ? 'btn-secondary' : 'btn-ghost'}`} style={{ flex: 1 }} onClick={() => { setMode('register'); setError(''); }}>
              Create Account
            </button>
          </div>

          <h2 style={{ margin: '0 0 6px', fontSize: 21, fontWeight: 700 }}>
            {mode === 'login' ? 'Welcome back, Trainee' : 'Create Trainee Profile'}
          </h2>
          <p className="muted text-sm" style={{ margin: '0 0 18px' }}>
            {mode === 'login' ? 'Sign in to access your saved cases, rubrics, and revision analytics.' : 'Your attempts, notes, and uploaded teaching materials persist locally in SQLite.'}
          </p>

          {error && (
            <div style={{ padding: '9px 12px', borderRadius: 'var(--radius-sm)', background: 'var(--crimson-soft)', color: 'var(--crimson)', fontSize: 13, marginBottom: 14 }}>
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} style={{ display: 'grid', gap: 13 }}>
            {mode === 'register' && (
              <div className="field">
                <label>Full Name</label>
                <input className="input" placeholder="Dr. Muhammad Usman" required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
              </div>
            )}
            <div className="field">
              <label>Email Address</label>
              <input className="input" type="email" placeholder="trainee@hospital.pk" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
            </div>
            <div className="field">
              <label>Password</label>
              <input className="input" type="password" placeholder="Min 6 characters" required value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} />
            </div>
            {mode === 'register' && (
              <div className="grid-even-2" style={{ gap: 10 }}>
                <div className="field">
                  <label>Hospital / Unit</label>
                  <input className="input" placeholder="Optional" value={form.hospital} onChange={(e) => setForm({ ...form, hospital: e.target.value })} />
                </div>
                <div className="field">
                  <label>Exam Session</label>
                  <input className="input" placeholder="e.g. Nov 2027" value={form.exam_session} onChange={(e) => setForm({ ...form, exam_session: e.target.value })} />
                </div>
              </div>
            )}
            <button type="submit" className="btn btn-primary btn-lg" disabled={loading} style={{ marginTop: 4 }}>
              {loading ? 'Please wait…' : mode === 'login' ? 'Sign In to Workspace' : 'Create Account & Start'}
            </button>
          </form>

          <div style={{ display: 'flex', alignItems: 'center', gap: 10, margin: '18px 0' }}>
            <div style={{ flex: 1, height: 1, background: 'var(--border)' }} />
            <span className="text-xs muted">OR</span>
            <div style={{ flex: 1, height: 1, background: 'var(--border)' }} />
          </div>

          <button type="button" className="btn btn-secondary" style={{ width: '100%' }} onClick={handleDemo} disabled={loading}>
            Explore Demo Trainee Account (Sample Progress)
          </button>
          <p className="text-xs muted" style={{ textAlign: 'center', margin: '10px 0 0' }}>
            Demo: <span className="mono">demo@fcps-toacs.pk</span> / <span className="mono">demo1234</span>
          </p>
        </div>
      </section>
    </div>
  );
}
