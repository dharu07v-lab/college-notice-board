import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { DEPARTMENTS } from '../../data/sampleData';
import { UserRole } from '../../types/notice';
import { Button } from '../common/Button';

interface RegisterFormProps {
  onSwitchToLogin: () => void;
}

export const RegisterForm: React.FC<RegisterFormProps> = ({ onSwitchToLogin }) => {
  const { register } = useApp();
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [role, setRole] = useState<UserRole>('student');
  const [department, setDepartment] = useState(DEPARTMENTS[0]);
  const [identifier, setIdentifier] = useState('');
  const [semesterOrTitle, setSemesterOrTitle] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    setError('');

    if (!fullName.trim() || !email.trim() || !identifier.trim() || !password) {
      setError('Please complete all required fields.');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }

    if (password.length < 6) {
      setError('Password must be at least 6 characters long.');
      return;
    }

    if (password !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }

    const result = register({
      fullName,
      email,
      password,
      role,
      department,
      identifier,
      semesterOrTitle:
        semesterOrTitle.trim() ||
        (role === 'student' ? 'Undergraduate Student' : 'Department Coordinator'),
    });

    if (!result.ok && result.error) {
      setError(result.error);
    }
  };

  return (
    <div className="auth-form-wrap">
      <div className="auth-form-header">
        <h2>Register Demo Account</h2>
        <p>Create a local session account to explore either dashboard.</p>
      </div>

      {error && (
        <div className="form-alert form-alert-error" role="alert">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="stack-form" noValidate>
        <div className="role-selector" role="radiogroup" aria-label="Account role">
          <button
            type="button"
            className={`role-option ${role === 'student' ? 'active' : ''}`}
            onClick={() => setRole('student')}
          >
            Student Account
          </button>
          <button
            type="button"
            className={`role-option ${role === 'admin' ? 'active' : ''}`}
            onClick={() => setRole('admin')}
          >
            Admin / Faculty
          </button>
        </div>

        <div className="form-row-2">
          <div className="form-group">
            <label htmlFor="reg-name">Full Name *</label>
            <input
              id="reg-name"
              type="text"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              placeholder="e.g., Priya Nair"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="reg-id">
              {role === 'student' ? 'Roll Number *' : 'Staff / Faculty ID *'}
            </label>
            <input
              id="reg-id"
              type="text"
              value={identifier}
              onChange={(e) => setIdentifier(e.target.value)}
              placeholder={role === 'student' ? 'e.g., CS-2025-118' : 'e.g., FAC-204'}
              required
            />
          </div>
        </div>

        <div className="form-group">
          <label htmlFor="reg-email">College Email *</label>
          <input
            id="reg-email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="priya.nair@college.edu"
            required
          />
        </div>

        <div className="form-row-2">
          <div className="form-group">
            <label htmlFor="reg-dept">Department</label>
            <select
              id="reg-dept"
              value={department}
              onChange={(e) => setDepartment(e.target.value)}
            >
              {DEPARTMENTS.map((dept) => (
                <option key={dept} value={dept}>
                  {dept}
                </option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="reg-meta">
              {role === 'student' ? 'Program / Semester' : 'Designation'}
            </label>
            <input
              id="reg-meta"
              type="text"
              value={semesterOrTitle}
              onChange={(e) => setSemesterOrTitle(e.target.value)}
              placeholder={role === 'student' ? 'e.g., B.Tech • Sem 3' : 'e.g., HOD / Advisor'}
            />
          </div>
        </div>

        <div className="form-row-2">
          <div className="form-group">
            <label htmlFor="reg-pass">Password *</label>
            <input
              id="reg-pass"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Min. 6 characters"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="reg-confirm">Confirm Password *</label>
            <input
              id="reg-confirm"
              type="password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              placeholder="Repeat password"
              required
            />
          </div>
        </div>

        <Button type="submit" variant="primary" size="lg" fullWidth>
          Create Demo Account &amp; Enter
        </Button>
      </form>

      <p className="auth-switch-text">
        Already have a demo account?{' '}
        <button type="button" className="text-link-btn" onClick={onSwitchToLogin}>
          Sign in instead
        </button>
      </p>
    </div>
  );
};
