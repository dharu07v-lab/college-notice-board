import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Button } from '../common/Button';
import { ShieldIcon, UserIcon } from '../common/Icons';

interface LoginFormProps {
  onSwitchToRegister: () => void;
}

export const LoginForm: React.FC<LoginFormProps> = ({ onSwitchToRegister }) => {
  const { login, quickDemoLogin } = useApp();
  const [email, setEmail] = useState('student@college.edu');
  const [password, setPassword] = useState('password123');
  const [error, setError] = useState('');

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    setError('');

    if (!email.trim() || !password) {
      setError('Please enter both your college email and password.');
      return;
    }

    const result = login(email, password);
    if (!result.ok && result.error) {
      setError(result.error);
    }
  };

  const fillPreset = (presetEmail: string) => {
    setEmail(presetEmail);
    setPassword('password123');
    setError('');
  };

  return (
    <div className="auth-form-wrap">
      <div className="auth-form-header">
        <h2>Sign in to CampusPulse</h2>
        <p>Access official academic circulars, exam schedules, and campus alerts.</p>
      </div>

      {error && (
        <div className="form-alert form-alert-error" role="alert">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="stack-form" noValidate>
        <div className="form-group">
          <label htmlFor="login-email">College Email</label>
          <input
            id="login-email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="name@college.edu"
            autoComplete="email"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="login-password">Password</label>
          <input
            id="login-password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter demo password"
            autoComplete="current-password"
            required
          />
        </div>

        <Button type="submit" variant="primary" size="lg" fullWidth>
          Sign In
        </Button>
      </form>

      <div className="demo-quick-box">
        <span className="demo-quick-label">Quick Demo Access (Sample Accounts)</span>
        <div className="demo-quick-grid">
          <button
            type="button"
            className="demo-preset-card"
            onClick={() => quickDemoLogin('student')}
          >
            <UserIcon size={17} />
            <div>
              <strong>Student Demo</strong>
              <span>student@college.edu</span>
            </div>
          </button>
          <button
            type="button"
            className="demo-preset-card"
            onClick={() => quickDemoLogin('admin')}
          >
            <ShieldIcon size={17} />
            <div>
              <strong>Admin Demo</strong>
              <span>admin@college.edu</span>
            </div>
          </button>
        </div>
        <div className="demo-fill-links">
          <button
            type="button"
            className="text-link-btn"
            onClick={() => fillPreset('student@college.edu')}
          >
            Fill Student Credentials
          </button>
          <span>•</span>
          <button
            type="button"
            className="text-link-btn"
            onClick={() => fillPreset('admin@college.edu')}
          >
            Fill Admin Credentials
          </button>
        </div>
      </div>

      <p className="auth-switch-text">
        New to the campus portal?{' '}
        <button type="button" className="text-link-btn" onClick={onSwitchToRegister}>
          Create a demo account
        </button>
      </p>
    </div>
  );
};
