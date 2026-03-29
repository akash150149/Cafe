/**
 * Admin Login Page
 * Authenticates admin users and stores JWT token in AuthContext.
 */

import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import api from '../../api/axios';

export default function AdminLogin() {
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  // Redirect to originally requested page after login, or to dashboard
  const redirectTo = location.state?.from?.pathname || '/admin/dashboard';

  function handleChange(e) {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (error) setError('');
  }

  /**
   * Submits login credentials to POST /api/auth/login
   * On success, stores token via AuthContext and redirects.
   */
  async function handleSubmit(e) {
    e.preventDefault();
    setError('');

    if (!formData.email || !formData.password) {
      setError('Please enter both email and password.');
      return;
    }

    setIsLoading(true);
    try {
      const response = await api.post('/api/auth/login', {
        email: formData.email.toLowerCase().trim(),
        password: formData.password,
      });

      const { token, admin } = response.data;
      login(token, admin);
      navigate(redirectTo, { replace: true });
    } catch (err) {
      const msg = err.response?.data?.message || 'Login failed. Please try again.';
      setError(msg);
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div
      className="min-h-screen flex items-center justify-center px-4 py-16"
      style={{
        background: `
          radial-gradient(ellipse at 30% 40%, rgba(200,134,10,0.08) 0%, transparent 60%),
          var(--color-bg)
        `,
      }}
    >
      <div className="w-full max-w-md">

        {/* ── Logo ──────────────────────────────────── */}
        <div className="text-center mb-8">
          <div
            className="w-16 h-16 rounded-2xl flex items-center justify-center text-4xl mx-auto mb-4"
            style={{ background: 'linear-gradient(135deg, #c8860a, #f0a830)' }}
          >
            🐉
          </div>
          <h1
            className="text-2xl font-bold"
            style={{ fontFamily: 'var(--font-heading)', color: 'var(--color-text)' }}
          >
            Admin Portal
          </h1>
          <p className="text-sm mt-1" style={{ color: 'var(--color-text-muted)' }}>
            Silver-Dragon Café Management
          </p>
        </div>

        {/* ── Login Card ────────────────────────────── */}
        <div
          className="card p-8"
          style={{ border: '1px solid rgba(200,134,10,0.2)' }}
        >
          <form onSubmit={handleSubmit} className="space-y-5" noValidate>

            {/* Error Alert */}
            {error && (
              <div
                className="p-3 rounded-lg text-sm"
                style={{ background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.3)', color: '#f87171' }}
                role="alert"
              >
                ❌ {error}
              </div>
            )}

            {/* Email */}
            <div className="form-group">
              <label htmlFor="admin-email" className="form-label">Email Address</label>
              <input
                id="admin-email"
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="admin@silverdragon.com"
                className="form-input"
                autoComplete="email"
                autoFocus
              />
            </div>

            {/* Password */}
            <div className="form-group">
              <label htmlFor="admin-password" className="form-label">Password</label>
              <input
                id="admin-password"
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="••••••••"
                className="form-input"
                autoComplete="current-password"
              />
            </div>

            {/* Submit */}
            <button
              type="submit"
              id="admin-login-submit"
              disabled={isLoading}
              className="btn-primary w-full justify-center py-3.5"
              style={{ opacity: isLoading ? 0.7 : 1 }}
            >
              {isLoading ? (
                <>
                  <span className="inline-block w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  Signing in...
                </>
              ) : 'Sign In to Dashboard'}
            </button>
          </form>

          {/* Default credentials hint (development only) */}
          <div
            className="mt-6 p-3 rounded-lg text-xs text-center"
            style={{ background: 'rgba(200,134,10,0.05)', border: '1px solid rgba(200,134,10,0.1)', color: 'var(--color-text-muted)' }}
          >
            Default: <span style={{ color: 'var(--color-primary)' }}>admin@silverdragon.com</span> / <span style={{ color: 'var(--color-primary)' }}>admin123</span>
          </div>
        </div>
      </div>
    </div>
  );
}
