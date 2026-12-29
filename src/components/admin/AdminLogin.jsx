import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { LockKeyhole, Leaf, ArrowLeft, Eye, EyeOff, ShieldAlert } from 'lucide-react';
import { ADMIN_CREDENTIALS, storageService } from '../../services/storage';

export function AdminLogin({ shop, onSuccess }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    const ok = storageService.login(username, password);
    if (ok) {
      onSuccess();
    } else {
      setError('Invalid username or password. Check the demo credentials below.');
    }
  };

  const fillDemo = () => {
    setUsername(ADMIN_CREDENTIALS.username);
    setPassword(ADMIN_CREDENTIALS.password);
    setError('');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50/70 via-white to-teal-50/50 flex flex-col justify-center px-4 py-12">
      <div className="mx-auto w-full max-w-md space-y-6">
        <div className="text-center space-y-2">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-600 to-teal-600 text-white shadow-md">
            <Leaf className="h-6 w-6" />
          </div>
          <h1 className="text-2xl font-extrabold tracking-tight text-slate-900">
            {shop.name}
          </h1>
          <p className="text-sm font-medium text-slate-500">
            Information Management &amp; Admin Panel
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-card space-y-6">
          <div className="flex items-center gap-2.5 border-b border-slate-100 pb-4">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-emerald-50 text-emerald-700">
              <LockKeyhole className="h-[18px] w-[18px]" />
            </div>
            <div>
              <h2 className="text-base font-bold text-slate-900">Sign In</h2>
              <p className="text-xs text-slate-500">Manage stock, licence, pharmacist &amp; shop info</p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label
                htmlFor="admin-username"
                className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5"
              >
                Username
              </label>
              <input
                id="admin-username"
                type="text"
                required
                autoComplete="username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Enter username"
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 focus:border-emerald-500 focus:bg-white"
              />
            </div>

            <div>
              <label
                htmlFor="admin-password"
                className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5"
              >
                Password
              </label>
              <div className="relative">
                <input
                  id="admin-password"
                  type={showPassword ? 'text' : 'password'}
                  required
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter password"
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 pr-10 text-sm text-slate-900 focus:border-emerald-500 focus:bg-white"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded p-1 text-slate-400 hover:text-slate-600"
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>

            {error && (
              <div className="flex items-start gap-2 rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-xs font-medium text-rose-700">
                <ShieldAlert className="h-4 w-4 shrink-0 mt-0.5" />
                <span>{error}</span>
              </div>
            )}

            <button
              type="submit"
              className="w-full rounded-xl bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-emerald-700 transition-colors"
            >
              Sign In to Dashboard
            </button>
          </form>

          {/* Demo credentials box */}
          <div className="rounded-xl border border-emerald-200/80 bg-emerald-50/70 p-4 space-y-2">
            <div className="flex items-center justify-between gap-2">
              <p className="text-xs font-bold uppercase tracking-wider text-emerald-800">
                Demo Credentials (Testing)
              </p>
              <button
                type="button"
                onClick={fillDemo}
                className="rounded-md bg-white px-2.5 py-1 text-[11px] font-semibold text-emerald-700 border border-emerald-200 hover:bg-emerald-100 transition-colors"
              >
                Auto-fill
              </button>
            </div>
            <div className="grid grid-cols-2 gap-2 text-xs">
              <div className="rounded-lg bg-white px-2.5 py-1.5 border border-emerald-100">
                <span className="text-slate-500">User: </span>
                <code className="font-mono font-bold text-slate-900">
                  {ADMIN_CREDENTIALS.username}
                </code>
              </div>
              <div className="rounded-lg bg-white px-2.5 py-1.5 border border-emerald-100">
                <span className="text-slate-500">Pass: </span>
                <code className="font-mono font-bold text-slate-900">
                  {ADMIN_CREDENTIALS.password}
                </code>
              </div>
            </div>
            <p className="text-[11px] text-emerald-900/75 leading-snug">
              This MVP uses client-side auth + localStorage. See <code>README.md</code> for updating
              credentials and connecting Supabase/Firebase.
            </p>
          </div>
        </div>

        <div className="text-center">
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-600 hover:text-emerald-700 transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Public Website
          </Link>
        </div>
      </div>
    </div>
  );
}
