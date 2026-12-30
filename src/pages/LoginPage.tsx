import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { BrandLogo } from '../components/BrandLogo';
import { ThemeIconButton } from '../components/ThemeToggle';
import { useAppState } from '../state/AppContext';

export const LoginPage: React.FC = () => {
  const { isFirebaseConfigured, loginWithEmail, loginWithProvider, signInDemo } = useAppState();
  const navigate = useNavigate();
  const location = useLocation();
  const redirectTo = (location.state as { from?: string } | null)?.from || '/dashboard';

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !email.includes('@')) {
      setError('Please enter a valid email address.');
      return;
    }
    if (password.length < 4) {
      setError('Please enter at least 4 characters.');
      return;
    }
    setError('');

    if (isFirebaseConfigured) {
      try {
        setSubmitting(true);
        await loginWithEmail(email, password);
        navigate(redirectTo, { replace: true });
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Unable to sign in with Firebase Auth.');
      } finally {
        setSubmitting(false);
      }
      return;
    }

    const derivedName = email.split('@')[0].replace(/[._-]+/g, ' ');
    signInDemo(derivedName, email, 'student');
    navigate(redirectTo, { replace: true });
  };

  const handleOAuth = async (provider: 'google' | 'github') => {
    setError('');
    if (isFirebaseConfigured) {
      try {
        setSubmitting(true);
        await loginWithProvider(provider);
        navigate(redirectTo, { replace: true });
      } catch (err) {
        setError(err instanceof Error ? err.message : `Unable to sign in with ${provider}.`);
      } finally {
        setSubmitting(false);
      }
      return;
    }

    const label = provider === 'github' ? 'GitHub' : 'Google';
    signInDemo(`${label} Demo Learner`, `demo.${provider}@codeviz.local`, 'student');
    navigate(redirectTo, { replace: true });
  };

  return (
    <div className="viz-grid-bg bg-background text-on-surface font-body-base antialiased min-h-dvh flex flex-col justify-center items-center px-4 py-10">
      <main className="w-full max-w-[420px] flex flex-col items-center">
        <div className="w-full flex items-center justify-between gap-2 mb-6">
          <BrandLogo
            to="/"
            size="lg"
            className="bg-transparent dark:[&_img]:mix-blend-screen dark:[&_img]:invert dark:[&_img]:hue-rotate-180"
          />
          <ThemeIconButton compact variant="outline" />
        </div>

        <div className="w-full bg-surface-container-lowest border border-outline-variant/80 rounded-xl p-6 sm:p-8 animate-fade-slide-in hero-stage">
          <div className="text-center mb-6">
            <h1 className="font-headline-md text-headline-md text-on-surface mb-1">Welcome back</h1>
            <p className="text-sm text-on-surface-variant">
              Sign in to continue your visual learning journey
            </p>
          </div>

          {!isFirebaseConfigured && (
            <div className="mb-4 p-3 rounded-lg bg-primary-fixed/50 border border-primary-fixed-dim text-xs text-on-primary-fixed">
              <strong>Local Prototype Mode:</strong> Firebase environment variables are not configured. Signing in starts a local demo session without storing your password.
            </div>
          )}

          {error && (
            <div role="alert" className="mb-4 p-3 rounded-lg bg-error-container text-on-error-container text-xs font-medium">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4" noValidate>
            <div>
              <label htmlFor="email" className="block text-xs font-medium text-on-surface mb-1">
                Email
              </label>
              <div className="relative">
                <span aria-hidden="true" className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant text-[18px] pointer-events-none">
                  mail
                </span>
                <input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  required
                  className="w-full pl-10 pr-3 py-2.5 bg-surface-container-lowest border border-outline-variant rounded-lg text-sm text-on-surface placeholder:text-on-surface-variant focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
                />
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-1">
                <label htmlFor="password" className="block text-xs font-medium text-on-surface">
                  Password
                </label>
                <Link
                  to="/forgot-password"
                  className="text-xs font-medium text-primary-ink hover:underline"
                >
                  Forgot password?
                </Link>
              </div>
              <div className="relative">
                <span aria-hidden="true" className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant text-[18px] pointer-events-none">
                  lock
                </span>
                <input
                  id="password"
                  name="password"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  required
                  className="w-full pl-10 pr-10 py-2.5 bg-surface-container-lowest border border-outline-variant rounded-lg text-sm text-on-surface placeholder:text-on-surface-variant focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((v) => !v)}
                  aria-label="Toggle password visibility"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-on-surface-variant hover:text-on-surface p-1 rounded"
                >
                  <span aria-hidden="true" className="material-symbols-outlined text-[18px]">
                    {showPassword ? 'visibility_off' : 'visibility'}
                  </span>
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full py-2.5 px-4 bg-primary-container hover:bg-primary text-on-primary text-sm font-semibold rounded-lg shadow-sm transition-[transform,background-color,border-color,color,opacity] active:scale-[0.98] disabled:opacity-60"
            >
              {submitting ? 'Signing in...' : isFirebaseConfigured ? 'Log in' : 'Log in (Demo Session)'}
            </button>
          </form>

          <div className="relative my-6">
            <div aria-hidden="true" className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-surface-variant" />
            </div>
            <div className="relative flex justify-center">
              <span className="bg-surface-container-lowest px-2 text-xs uppercase text-on-surface-variant font-semibold">
                or
              </span>
            </div>
          </div>

          <div className="space-y-2">
            <button
              type="button"
              disabled={submitting}
              onClick={() => void handleOAuth('github')}
              className="w-full flex items-center justify-center gap-2 py-2.5 px-4 bg-surface-container-low hover:bg-surface-container text-on-surface border border-outline-variant/80 text-sm font-medium rounded-lg transition-[background-color,border-color,color,opacity] disabled:opacity-60"
            >
              <span>{isFirebaseConfigured ? 'Continue with GitHub' : 'Continue with GitHub (Demo)'}</span>
            </button>
            <button
              type="button"
              disabled={submitting}
              onClick={() => void handleOAuth('google')}
              className="w-full flex items-center justify-center gap-2 py-2.5 px-4 bg-surface-container-low hover:bg-surface-container text-on-surface border border-outline-variant/80 text-sm font-medium rounded-lg transition-[background-color,border-color,color,opacity] disabled:opacity-60"
            >
              <span>{isFirebaseConfigured ? 'Continue with Google' : 'Continue with Google (Demo)'}</span>
            </button>
          </div>
        </div>

        <p className="mt-6 text-xs text-on-surface-variant text-center">
          Don&apos;t have an account?{' '}
          <Link to="/signup" className="font-semibold text-primary-ink hover:underline">
            Sign up
          </Link>
        </p>
      </main>
    </div>
  );
};
