import React, { useState } from 'react';
import { DemoBanner } from '../common/DemoBanner';
import { CheckCircleIcon, GraduationCapIcon } from '../common/Icons';
import { LoginForm } from './LoginForm';
import { RegisterForm } from './RegisterForm';

export const AuthScreen: React.FC = () => {
  const [mode, setMode] = useState<'login' | 'register'>('login');

  return (
    <div className="auth-page">
      <div className="auth-shell">
        <section className="auth-hero">
          <div className="auth-hero-brand">
            <div className="hero-logo-box" aria-hidden="true">
              <GraduationCapIcon size={28} />
            </div>
            <div>
              <span className="hero-eyebrow">Smart Campus Communication</span>
              <h1>CampusPulse Digital Notice Board</h1>
            </div>
          </div>

          <p className="hero-lead">
            A centralized blue-and-white campus portal for real-time academic announcements,
            examination schedules, placement drives, and urgent administrative circulars.
          </p>

          <ul className="hero-highlights">
            <li>
              <CheckCircleIcon size={18} />
              <span>Filter notices by category, priority level, or saved bookmarks</span>
            </li>
            <li>
              <CheckCircleIcon size={18} />
              <span>Dedicated Student Board and Admin Publishing Console</span>
            </li>
            <li>
              <CheckCircleIcon size={18} />
              <span>Pin urgent circulars, edit notices, and manage deadlines cleanly</span>
            </li>
          </ul>

          <div className="hero-credentials-card">
            <strong>Demo Credentials (Frontend Only)</strong>
            <div className="cred-row">
              <span>Student:</span>
              <code>student@college.edu / password123</code>
            </div>
            <div className="cred-row">
              <span>Admin:</span>
              <code>admin@college.edu / password123</code>
            </div>
          </div>
        </section>

        <section className="auth-card">
          <DemoBanner />

          <div className="auth-tabs" role="tablist" aria-label="Authentication mode">
            <button
              type="button"
              role="tab"
              aria-selected={mode === 'login'}
              className={`auth-tab ${mode === 'login' ? 'active' : ''}`}
              onClick={() => setMode('login')}
            >
              Login
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={mode === 'register'}
              className={`auth-tab ${mode === 'register' ? 'active' : ''}`}
              onClick={() => setMode('register')}
            >
              Register
            </button>
          </div>

          {mode === 'login' ? (
            <LoginForm onSwitchToRegister={() => setMode('register')} />
          ) : (
            <RegisterForm onSwitchToLogin={() => setMode('login')} />
          )}
        </section>
      </div>
    </div>
  );
};
