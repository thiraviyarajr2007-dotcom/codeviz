import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { BrandLogo } from '../components/BrandLogo';
import { ThemeIconButton } from '../components/ThemeToggle';
import { useAppState } from '../state/AppContext';

export const ForgotPasswordPage: React.FC = () => {
  const { isFirebaseConfigured, sendPasswordReset } = useAppState();
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !email.includes('@')) {
      setError('Please enter a valid email address.');
      return;
    }
    setError('');

    if (isFirebaseConfigured) {
      try {
        setSubmitting(true);
        await sendPasswordReset(email);
        setSubmitted(true);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Unable to send password reset email.');
      } finally {
        setSubmitting(false);
      }
      return;
    }

    setSubmitted(true);
  };

  return (
    <div className="viz-grid-bg text-on-surface font-body-base antialiased min-h-dvh flex flex-col justify-center items-center px-4 py-10">
      <main className="w-full max-w-[420px] flex flex-col items-center">
        <div className="w-full flex items-center justify-between gap-2 mb-6">
          <BrandLogo to="/" size="lg" />
          <ThemeIconButton compact variant="outline" />
        </div>

        <div className="w-full bg-surface-container-lowest border border-outline-variant/80 rounded-xl p-6 sm:p-8 animate-fade-slide-in hero-stage">
          <div className="text-center mb-6">
            <h1 className="font-headline-md text-headline-md text-on-surface mb-1">Reset your password</h1>
            <p className="text-sm text-on-surface-variant">
              {isFirebaseConfigured
                ? 'Enter your email to receive a Firebase password reset link'
                : 'Enter your email to preview the password reset flow'}
            </p>
          </div>

          {submitted ? (
            <div className="space-y-4">
              {isFirebaseConfigured ? (
                <div className="p-4 rounded-lg bg-emerald-50 border border-emerald-200 text-xs text-emerald-900 space-y-1">
                  <p className="font-semibold">Reset Request Submitted</p>
                  <p>
                    If an account exists for <strong>{email}</strong>, Firebase Auth will send a password reset email.
                  </p>
                </div>
              ) : (
                <div className="p-4 rounded-lg bg-amber-50 border border-amber-200 text-xs text-amber-900 space-y-1">
                  <p className="font-semibold">Local Prototype Notice</p>
                  <p>
                    No real reset email was sent to <strong>{email}</strong> because Firebase environment variables are not configured.
                  </p>
                </div>
              )}
              <Link
                to="/login"
                className="block w-full text-center py-2.5 px-4 bg-primary-container text-on-primary text-sm font-semibold rounded-lg hover:bg-primary transition-colors"
              >
                Return to Log in
              </Link>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4" noValidate>
              {error && (
                <div role="alert" className="p-3 rounded-lg bg-error-container text-on-error-container text-xs font-medium">
                  {error}
                </div>
              )}
              <div>
                <label htmlFor="reset-email" className="block text-xs font-medium text-on-surface mb-1">
                  Email address
                </label>
                <input
                  id="reset-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  required
                  className="w-full px-3 py-2.5 bg-surface-container-lowest border border-outline-variant rounded-lg text-sm text-on-surface placeholder:text-outline focus:border-primary focus:ring-2 focus:ring-primary/20"
                />
              </div>
              {isFirebaseConfigured ? (
                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full min-h-[44px] py-2.5 px-4 bg-primary-container hover:bg-primary text-on-primary text-sm font-semibold rounded-lg shadow-sm transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  {submitting ? 'Sending...' : 'Send Reset Email'}
                </button>
              ) : (
                <div
                  role="status"
                  className="p-3 rounded-lg border border-outline-variant bg-surface-container-low text-xs font-medium text-on-surface-variant text-center"
                >
                  Password recovery is not available in Local Demo mode. Return to{' '}
                  <Link to="/login" className="font-semibold text-primary-ink hover:underline">
                    Log in
                  </Link>{' '}
                  to continue.
                </div>
              )}
            </form>
          )}
        </div>

        <p className="mt-6 text-xs text-on-surface-variant text-center">
          Remembered your password?{' '}
          <Link to="/login" className="font-semibold text-primary-ink hover:underline">
            Back to Log in
          </Link>
        </p>
      </main>
    </div>
  );
};
