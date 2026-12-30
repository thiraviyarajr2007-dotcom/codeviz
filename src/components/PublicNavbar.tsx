import React, { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { BrandLogo } from './BrandLogo';
import { openCommandPalette } from '../lib/commandPaletteEvents';
import { useAppState } from '../state/AppContext';
import { useOptionalTheme } from '../state/ThemeContext';

export const PublicNavbar: React.FC = () => {
  const { state, isAdminClaim } = useAppState();
  const showAdminLink = state.user.role === 'admin' || isAdminClaim;
  const themeCtx = useOptionalTheme();
  const [fallbackDark, setFallbackDark] = useState(
    () => typeof document !== 'undefined' && document.documentElement.dataset.theme === 'dark'
  );
  const isDark = themeCtx ? themeCtx.resolvedTheme === 'dark' : fallbackDark;
  const toggleTheme = () => {
    const next = isDark ? 'light' : 'dark';
    if (themeCtx) {
      themeCtx.setTheme(next);
    } else {
      setFallbackDark(next === 'dark');
      if (typeof document !== 'undefined') document.documentElement.dataset.theme = next;
    }
  };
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
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-2 sm:gap-4 min-w-0">
        <div className="flex items-center gap-4 xl:gap-8 min-w-0">
          <BrandLogo to="/" size="md" />
          <nav aria-label="Main navigation" className="hidden xl:flex items-center gap-1 min-w-0">
            {navLinks.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className={`px-3 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-colors ${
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

        <div className="flex items-center gap-1.5 sm:gap-3 shrink-0">
          <button
            type="button"
            onClick={openCommandPalette}
            aria-label="Search (Ctrl+K)"
            className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-outline-variant bg-surface-container-lowest text-xs font-medium text-on-surface-variant hover:text-on-surface hover:bg-surface-container-low transition-colors shrink-0"
          >
            <span aria-hidden="true" className="material-symbols-outlined text-[16px]">search</span>
            <span>Search (Ctrl+K)</span>
          </button>
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            aria-pressed={isDark}
            title={isDark ? 'Light mode' : 'Dark mode'}
            className="p-2 rounded-lg text-on-surface-variant hover:text-on-surface hover:bg-surface-container-low transition-colors shrink-0"
          >
            <span aria-hidden="true" className="material-symbols-outlined text-[20px]">
              {isDark ? 'light_mode' : 'dark_mode'}
            </span>
          </button>

          <Link
            to="/notifications"
            aria-label="Notifications"
            className="relative p-2 rounded-lg text-on-surface-variant hover:text-on-surface hover:bg-surface-container-low transition-colors shrink-0"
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
                className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-primary-container text-on-primary text-sm font-semibold whitespace-nowrap hover:bg-primary transition-colors shadow-sm active:scale-[0.97]"
              >
                <span aria-hidden="true" className="material-symbols-outlined text-[18px]">dashboard</span>
                <span>Dashboard</span>
              </Link>
              {showAdminLink && (
                <Link
                  to="/admin"
                  className="hidden xl:inline-flex items-center gap-1 px-3 py-2 rounded-lg border border-outline-variant bg-surface-container-lowest text-on-surface-variant text-sm font-medium whitespace-nowrap hover:bg-surface-container-low transition-colors"
                >
                  Admin (staff only)
                </Link>
              )}
            </>
          ) : (
            <>
              <Link
                to="/login"
                className="hidden sm:inline-flex px-3.5 py-2 rounded-lg text-sm font-medium whitespace-nowrap text-on-surface hover:bg-surface-container-low transition-colors"
              >
                Log in
              </Link>
              <Link
                to="/signup"
                className="hidden sm:inline-flex items-center px-3.5 py-2 rounded-lg bg-primary-container text-on-primary text-sm font-semibold whitespace-nowrap hover:bg-primary transition-colors shadow-sm active:scale-[0.97]"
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
            className="xl:hidden p-2 rounded-lg text-on-surface-variant hover:bg-surface-container-low shrink-0"
          >
            <span aria-hidden="true" className="material-symbols-outlined">{mobileOpen ? 'close' : 'menu'}</span>
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div id="mobile-nav-menu" className="xl:hidden border-t border-outline-variant bg-surface-container-lowest px-4 py-3 space-y-1">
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
          <div className="pt-2 border-t border-outline-variant/60 flex flex-wrap items-center gap-2">
            <Link
              to={state.user.signedIn ? '/dashboard' : '/signup'}
              onClick={() => setMobileOpen(false)}
              className="flex-1 text-center px-3 py-2 rounded-lg bg-primary-container text-on-primary text-sm font-semibold whitespace-nowrap"
            >
              {state.user.signedIn ? 'Student Dashboard' : 'Start Learning'}
            </Link>
            <Link
              to={state.user.signedIn ? '/profile' : '/login'}
              onClick={() => setMobileOpen(false)}
              className="px-3 py-2 rounded-lg border border-outline-variant text-sm font-medium text-on-surface whitespace-nowrap"
            >
              {state.user.signedIn ? 'Profile' : 'Log in'}
            </Link>
            {state.user.signedIn && showAdminLink && (
              <Link
                to="/admin"
                onClick={() => setMobileOpen(false)}
                className="px-3 py-2 rounded-lg border border-outline-variant text-sm font-medium text-on-surface-variant whitespace-nowrap"
              >
                Admin (staff only)
              </Link>
            )}
          </div>
        </div>
      )}
    </header>
  );
};
