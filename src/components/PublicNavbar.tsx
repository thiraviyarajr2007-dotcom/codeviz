import React, { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { BrandLogo } from './BrandLogo';
import { useAppState } from '../state/AppContext';

export const PublicNavbar: React.FC = () => {
  const { state } = useAppState();
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        setMobileOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  const unreadCount = state.notifications.filter((n) => !n.read).length;

  const navLinks = [
    { label: 'Courses', to: '/courses' },
    { label: 'Visualizers', to: '/visualize/bubble-sort' },
    { label: 'Workspace', to: '/workspace' },
    { label: 'Practice', to: '/practice' },
    { label: 'Internships', to: '/internships' },
    { label: 'Support', to: '/support' },
  ];

  const isActive = (path: string) =>
    location.pathname === path || (path !== '/' && location.pathname.startsWith(path));

  return (
    <header className="sticky top-0 z-40 glass-chrome border-b border-outline-variant/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        <div className="flex items-center gap-8">
          <BrandLogo to="/" size="md" />
          <nav aria-label="Main navigation" className="hidden lg:flex items-center gap-1">
            {navLinks.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                  isActive(item.to)
                    ? 'bg-primary-fixed/60 text-primary-ink font-semibold'
                    : 'text-on-surface-variant hover:text-on-surface hover:bg-surface-container-low'
                }`}
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>

        <div className="flex items-center gap-2 sm:gap-3">
          <Link
            to="/notifications"
            aria-label="Notifications"
            className="relative p-2 rounded-lg text-on-surface-variant hover:text-on-surface hover:bg-surface-container-low transition-colors"
          >
            <span aria-hidden="true" className="material-symbols-outlined text-[20px]">notifications</span>
            {unreadCount > 0 && (
              <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-primary-container" />
            )}
          </Link>

          {state.user.signedIn ? (
            <>
              <Link
                to="/dashboard"
                className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-primary-container text-on-primary text-sm font-semibold hover:bg-primary transition-colors shadow-sm active:scale-[0.97]"
              >
                <span aria-hidden="true" className="material-symbols-outlined text-[18px]">dashboard</span>
                <span>Dashboard</span>
              </Link>
              <Link
                to="/admin"
                className="hidden lg:inline-flex items-center gap-1 px-3 py-2 rounded-lg border border-outline-variant bg-surface-container-lowest text-on-surface-variant text-sm font-medium hover:bg-surface-container-low transition-colors"
              >
                Admin (staff only)
              </Link>
            </>
          ) : (
            <>
              <Link
                to="/login"
                className="hidden sm:inline-flex px-3.5 py-2 rounded-lg text-sm font-medium text-on-surface hover:bg-surface-container-low transition-colors"
              >
                Log in
              </Link>
              <Link
                to="/signup"
                className="inline-flex items-center px-3.5 py-2 rounded-lg bg-primary-container text-on-primary text-sm font-semibold hover:bg-primary transition-colors shadow-sm active:scale-[0.97]"
              >
                Start Learning
              </Link>
            </>
          )}

          <button
            ref={menuButtonRef}
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Toggle menu"
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-menu"
            className="lg:hidden p-2 rounded-lg text-on-surface-variant hover:bg-surface-container-low"
          >
            <span aria-hidden="true" className="material-symbols-outlined">{mobileOpen ? 'close' : 'menu'}</span>
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div id="mobile-nav-menu" className="lg:hidden border-t border-outline-variant bg-surface-container-lowest px-4 py-3 space-y-1">
          {navLinks.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              onClick={() => setMobileOpen(false)}
              className={`block px-3 py-2.5 rounded-lg text-sm font-medium ${
                isActive(item.to)
                  ? 'bg-primary-fixed/60 text-primary-ink font-semibold'
                  : 'text-on-surface-variant hover:bg-surface-container-low'
              }`}
            >
              {item.label}
            </Link>
          ))}
          <div className="pt-2 border-t border-outline-variant/60 flex items-center gap-2">
            <Link
              to="/dashboard"
              onClick={() => setMobileOpen(false)}
              className="flex-1 text-center px-3 py-2 rounded-lg bg-primary-container text-on-primary text-sm font-semibold"
            >
              Student Dashboard
            </Link>
            <Link
              to={state.user.signedIn ? '/profile' : '/login'}
              onClick={() => setMobileOpen(false)}
              className="px-3 py-2 rounded-lg border border-outline-variant text-sm font-medium text-on-surface"
            >
              {state.user.signedIn ? 'Profile' : 'Log in'}
            </Link>
          </div>
        </div>
      )}
    </header>
  );
};
