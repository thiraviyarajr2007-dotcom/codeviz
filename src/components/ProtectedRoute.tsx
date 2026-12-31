import React from 'react';
import { Link, Navigate, useLocation } from 'react-router-dom';
import { useAppState } from '../state/AppContext';

interface ProtectedRouteProps {
  requireAdmin?: boolean;
  children: React.ReactNode;
}

export const ProtectedRoute: React.FC<ProtectedRouteProps> = ({
  requireAdmin = false,
  children,
}) => {
  const { state, isFirebaseConfigured, authLoading, isAdminClaim } = useAppState();
  const location = useLocation();

  // In unconfigured Local Demo Mode, allow browsing the prototype screens
  // (admin screens display a clear "Local Demo Only" banner).
  if (!isFirebaseConfigured) {
    return <>{children}</>;
  }

  if (authLoading) {
    return (
      <div className="min-h-dvh flex items-center justify-center bg-background text-on-surface">
        <div className="bg-surface-container-lowest border border-outline-variant rounded-xl px-6 py-5 text-sm font-medium flex items-center gap-3 shadow-sm">
          <span className="w-4 h-4 rounded-full border-2 border-primary border-t-transparent animate-spin" />
          <span>Verifying Firebase session...</span>
        </div>
      </div>
    );
  }

  if (!state.user.signedIn) {
    return <Navigate to="/login" state={{ from: `${location.pathname}${location.search}${location.hash}` }} replace />;
  }

  if (requireAdmin && !isAdminClaim) {
    return (
      <div className="min-h-dvh flex items-center justify-center bg-background px-4">
        <div className="max-w-md w-full bg-surface-container-lowest border border-outline-variant rounded-xl p-6 space-y-4 text-center shadow-sm">
          <span aria-hidden="true" className="material-symbols-outlined text-[40px] text-error">lock</span>
          <h1 className="font-headline-md text-headline-md text-on-surface">
            Admin Authorization Required
          </h1>
          <p className="text-sm text-on-surface-variant">
            Your account is signed in, but does not hold a server-enforced{' '}
            <code className="font-mono text-xs bg-surface-container px-1.5 py-0.5 rounded">admin: true</code>{' '}
            Firebase Auth custom claim.
          </p>
          <Link
            to="/dashboard"
            className="inline-block px-4 py-2 rounded-lg bg-primary-container text-on-primary text-sm font-semibold hover:bg-primary"
          >
            Return to Student Dashboard
          </Link>
        </div>
      </div>
    );
  }

  return <>{children}</>;
};
