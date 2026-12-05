import React, { useState } from 'react';
import { Link, Navigate, useNavigate, useSearchParams } from 'react-router-dom';
import { Eye, EyeOff, KeyRound, Loader2, Lock, Mail, ShieldCheck, ArrowLeft } from 'lucide-react';
import { useAdminAuth } from '../context/AdminAuthContext';
import { useToast } from '../context/ToastContext';
import adminApi from '../services/adminApi';
import { getApiErrorMessage } from '../services/api';
import SeoHead from '../components/SeoHead';

export default function AdminLoginPage() {
  const { admin, loading, login } = useAdminAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const resetToken = searchParams.get('resetToken');

  const [mode, setMode] = useState(resetToken ? 'reset' : 'login'); // 'login' | 'forgot' | 'reset'
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [newPassword, setNewPassword] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  if (!loading && admin) {
    return <Navigate to="/admin" replace />;
  }

  async function handleLogin(e) {
    e.preventDefault();
    setErrorMsg('');
    if (!email.trim() || !password) {
      setErrorMsg('Please enter your admin email and password.');
      return;
    }

    setSubmitting(true);
    const res = await login({ email: email.trim(), password, rememberMe });
    setSubmitting(false);

    if (res.success) {
      showToast('Welcome to the SAS Techs Admin Dashboard.', 'success');
      navigate('/admin', { replace: true });
    } else {
      setErrorMsg(res.message || 'Authentication failed.');
    }
  }

  async function handleForgot(e) {
    e.preventDefault();
    setErrorMsg('');
    if (!email.trim()) {
      setErrorMsg('Please enter your admin email address.');
      return;
    }
    setSubmitting(true);
    try {
      const res = await adminApi.post('/admin/auth/forgot-password', { email: email.trim() });
      showToast(res.data.message, 'info');
      setMode('login');
    } catch (err) {
      setErrorMsg(getApiErrorMessage(err));
    } finally {
      setSubmitting(false);
    }
  }

  async function handleResetPassword(e) {
    e.preventDefault();
    setErrorMsg('');
    if (!newPassword || newPassword.length < 8) {
      setErrorMsg('New password must be at least 8 characters.');
      return;
    }
    setSubmitting(true);
    try {
      const res = await adminApi.post('/admin/auth/reset-password', {
        token: resetToken,
        newPassword,
      });
      showToast(res.data.message, 'success');
      setMode('login');
      navigate('/admin/login', { replace: true });
    } catch (err) {
      setErrorMsg(getApiErrorMessage(err));
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-[#EAF4FC] via-[#F5F8FC] to-white px-4 py-12">
      <SeoHead title="Admin Login | SAS Techs" />

      <div className="w-full max-w-md">
        <Link
          to="/"
          className="mb-6 inline-flex items-center gap-1.5 text-sm font-semibold text-[#203B60] hover:text-[#08A9D5]"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to SAS Techs Website
        </Link>

        <div className="rounded-3xl border border-white bg-white p-8 shadow-glass">
          <div className="mb-6 text-center">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-[#203B60] to-[#08A9D5] text-white shadow-sm">
              <ShieldCheck className="h-6 w-6" />
            </div>
            <h1 className="mt-4 text-2xl font-extrabold text-[#203B60]">
              {mode === 'forgot'
                ? 'Forgot Admin Password'
                : mode === 'reset'
                ? 'Set New Admin Password'
                : 'SAS Techs Admin Portal'}
            </h1>
            <p className="mt-1 text-xs text-slate-500">
              Authorized administrators only. Protected with Bcrypt, JWT &amp; rate limiting.
            </p>
          </div>

          {errorMsg && (
            <div className="mb-4 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs font-medium text-red-700">
              {errorMsg}
            </div>
          )}

          {mode === 'login' && (
            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <label className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-[#203B60]/80">
                  Admin ID / Email
                </label>
                <div className="relative">
                  <Mail className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                  <input
                    type="email"
                    placeholder="admin@sastechs.in"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="input-field pl-10"
                    autoComplete="username"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-[#203B60]/80">
                  Password
                </label>
                <div className="relative">
                  <Lock className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    placeholder="Enter your password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="input-field pl-10 pr-10"
                    autoComplete="current-password"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((p) => !p)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-[#203B60]"
                    aria-label="Toggle password visibility"
                  >
                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
              </div>

              <div className="flex items-center justify-between text-xs">
                <label className="inline-flex cursor-pointer items-center gap-2 font-medium text-slate-600">
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                    className="h-4 w-4 rounded border-slate-300 text-[#08A9D5] focus:ring-[#08A9D5]"
                  />
                  Remember Me
                </label>
                <button
                  type="button"
                  onClick={() => {
                    setErrorMsg('');
                    setMode('forgot');
                  }}
                  className="font-semibold text-[#08A9D5] hover:underline"
                >
                  Forgot Password?
                </button>
              </div>

              <button type="submit" disabled={submitting} className="btn-cyan w-full py-3">
                {submitting ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Signing In...
                  </>
                ) : (
                  'Login to Dashboard'
                )}
              </button>
            </form>
          )}

          {mode === 'forgot' && (
            <form onSubmit={handleForgot} className="space-y-4">
              <div>
                <label className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-[#203B60]/80">
                  Admin Email Address
                </label>
                <input
                  type="email"
                  placeholder="Enter your registered admin email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="input-field"
                  required
                />
              </div>
              <button type="submit" disabled={submitting} className="btn-cyan w-full py-3">
                {submitting ? <Loader2 className="h-4 w-4 animate-spin" /> : <KeyRound className="h-4 w-4" />}
                Send Reset Link
              </button>
              <button
                type="button"
                onClick={() => setMode('login')}
                className="w-full text-center text-xs font-semibold text-slate-500 hover:text-[#203B60]"
              >
                Back to Admin Login
              </button>
            </form>
          )}

          {mode === 'reset' && (
            <form onSubmit={handleResetPassword} className="space-y-4">
              <div>
                <label className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-[#203B60]/80">
                  New Password (min 8 chars)
                </label>
                <input
                  type="password"
                  placeholder="Enter strong new password"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  className="input-field"
                  required
                />
              </div>
              <button type="submit" disabled={submitting} className="btn-cyan w-full py-3">
                {submitting ? <Loader2 className="h-4 w-4 animate-spin" /> : 'Reset Password'}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}

