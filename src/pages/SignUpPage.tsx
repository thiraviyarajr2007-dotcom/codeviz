import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { BrandLogo } from '../components/BrandLogo';
import { ThemeIconButton } from '../components/ThemeToggle';
import { useAppState } from '../state/AppContext';

export const SignUpPage: React.FC = () => {
  const { isFirebaseConfigured, signUpWithEmail, signInDemo } = useAppState();
  const navigate = useNavigate();
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim()) {
      setError('Please enter your full name.');
      return;
    }
    if (!email.trim() || !email.includes('@')) {
      setError('Please enter a valid email address.');
      return;
    }
    if (password.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }
    setError('');

    if (isFirebaseConfigured) {
      try {
        setSubmitting(true);
        await signUpWithEmail(fullName, email, password);
        navigate('/dashboard', { replace: true });
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Unable to create Firebase account.');
      } finally {
        setSubmitting(false);
      }
      return;
    }

    signInDemo(fullName, email, 'student');
    navigate('/dashboard');
  };

  return (
    <div className="viz-grid-bg text-on-surface font-body-base antialiased min-h-dvh flex flex-col justify-center items-center px-4 py-10">
      <main className="w-full max-w-[440px] flex flex-col items-center">
        <div className="w-full flex items-center justify-between gap-2 mb-6">
          <BrandLogo to="/" size="lg" />
          <ThemeIconButton compact variant="outline" />
        </div>

        <div className="w-full bg-surface-container-lowest border border-outline-variant/80 rounded-xl p-6 sm:p-8 animate-fade-slide-in hero-stage">
          <div className="text-center mb-6">
            <h1 className="font-headline-md text-headline-md text-on-surface mb-1">Create your account</h1>
            <p className="text-sm text-on-surface-variant">
              Start mastering algorithms and memory visually
            </p>
          </div>

          {!isFirebaseConfigured && (
            <div className="mb-4 p-3 rounded-lg bg-primary-fixed/50 border border-primary-fixed-dim text-xs text-on-primary-fixed">
              <strong>Local Demo Sign-Up:</strong> Firebase is not configured. Submitting starts a local browser preview profile; no real account is created and passwords are never saved.
            </div>
          )}

          {error && (
            <div role="alert" className="mb-4 p-3 rounded-lg bg-error-container text-on-error-container text-xs font-medium">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4" noValidate>
            <div>
              <label htmlFor="fullname" className="block text-xs font-medium text-on-surface mb-1">
                Full Name
              </label>
              <input
                id="fullname"
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="Aarav Sharma"
                required
                className="w-full px-3 py-2.5 bg-surface-container-lowest border border-outline-variant rounded-lg text-sm text-on-surface placeholder:text-outline focus:border-primary focus:ring-2 focus:ring-primary/20"
              />
            </div>

            <div>
              <label htmlFor="signup-email" className="block text-xs font-medium text-on-surface mb-1">
                Email
              </label>
              <input
                id="signup-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                required
                className="w-full px-3 py-2.5 bg-surface-container-lowest border border-outline-variant rounded-lg text-sm text-on-surface placeholder:text-outline focus:border-primary focus:ring-2 focus:ring-primary/20"
              />
            </div>

            <div>
              <label htmlFor="signup-password" className="block text-xs font-medium text-on-surface mb-1">
                Password
              </label>
              <div className="relative">
                <input
                  id="signup-password"
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="At least 6 characters"
                  required
                  className="w-full pr-10 pl-3 py-2.5 bg-surface-container-lowest border border-outline-variant rounded-lg text-sm text-on-surface placeholder:text-outline focus:border-primary focus:ring-2 focus:ring-primary/20"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((v) => !v)}
                  aria-label="Toggle password visibility"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-outline hover:text-on-surface p-1"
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
              {submitting ? 'Creating account...' : isFirebaseConfigured ? 'Create Account' : 'Start Demo Workspace'}
            </button>
          </form>
        </div>

        <p className="mt-6 text-xs text-on-surface-variant text-center">
          Already have an account?{' '}
          <Link to="/login" className="font-semibold text-primary-ink hover:underline">
            Log in
          </Link>
        </p>
      </main>
    </div>
  );
};
