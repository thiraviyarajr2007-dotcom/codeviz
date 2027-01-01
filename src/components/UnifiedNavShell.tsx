import React, { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { BrandLogo } from './BrandLogo';
import { ThemeIconButton } from './ThemeToggle';
import { openCommandPalette } from '../lib/commandPaletteEvents';
import { useAppState } from '../state/AppContext';

export const UnifiedTopBar: React.FC = () => {
  const { state, isFirebaseConfigured } = useAppState();
  const location = useLocation();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  const unreadCount = state.notifications.filter((n) => !n.read).length;

  const initials = state.user.name
    .split(/\s+/)
    .map((p) => p[0])
    .join('')
    .slice(0, 2)
    .toUpperCase() || 'CV';

  const topNavLinks = [
    { label: 'Courses', to: '/courses' },
    { label: 'Visualizers', to: '/#interactive-labs' },
    { label: 'Practice', to: '/practice' },
    { label: 'Arena', to: '/arena' },
    { label: 'Workspace', to: '/workspace' },
  ];

  const drawerLinks = [
    { label: 'Dashboard', to: '/dashboard', icon: 'dashboard' },
    { label: 'My Learning', to: '/my-learning', icon: 'school' },
    { label: 'Workspace', to: '/workspace', icon: 'view_sidebar' },
    { label: 'Practice', to: '/practice', icon: 'code' },
    { label: 'Arena', to: '/arena', icon: 'sports_esports' },
    { label: 'Internships', to: '/internships', icon: 'work' },
    { label: 'Progress & Profile', to: '/profile', icon: 'trending_up' },
    {
      label: 'Notifications',
      to: '/notifications',
      icon: 'notifications',
      badge: unreadCount > 0 ? unreadCount : undefined,
    },
    { label: 'FAQ & Support', to: '/support', icon: 'help' },
    { label: 'Browse Catalog', to: '/courses', icon: 'explore' },
  ];

  const isActive = (path: string) =>
    location.pathname === path || (path !== '/' && location.pathname.startsWith(path));

  // Close drawer on route change
  useEffect(() => {
    setDrawerOpen(false);
  }, [location.pathname, location.search]);

  // Close drawer on Escape
  useEffect(() => {
    if (!drawerOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        setDrawerOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [drawerOpen]);

  return (
    <>
      <header className="sticky top-0 z-40 glass-chrome border-b border-outline-variant/60">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:px-4 focus:py-2.5 focus:rounded-[10px] focus:bg-primary-ink focus:text-white focus:text-sm focus:font-semibold focus:shadow-lg"
        >
          Skip to content
        </a>

        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 h-14 sm:h-16 flex items-center justify-between gap-3 min-w-0">
          {/* Left: Hamburger + Logo */}
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <button
              ref={menuButtonRef}
              type="button"
              onClick={() => setDrawerOpen((v) => !v)}
              aria-label="Open navigation menu"
              aria-expanded={drawerOpen}
              aria-controls="unified-nav-drawer"
              className="inline-flex items-center justify-center min-w-[40px] min-h-[40px] p-2 rounded-lg text-on-surface-variant hover:text-on-surface hover:bg-surface-container-low transition-colors"
            >
              <span aria-hidden="true" className="material-symbols-outlined text-[22px]">
                menu
              </span>
            </button>
            <BrandLogo to="/" size="md" />
          </div>

          {/* Center: Desktop Primary Links */}
          <nav aria-label="Main navigation" className="hidden lg:flex items-center gap-1 min-w-0">
            {topNavLinks.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                aria-current={isActive(item.to) ? 'page' : undefined}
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

          {/* Right: Search + Theme + Notifications + Dashboard / Profile Avatar */}
          <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
            <button
              type="button"
              onClick={openCommandPalette}
              aria-label="Search (Ctrl+K)"
              title="Search (Ctrl+K)"
              className="inline-flex items-center justify-center gap-1.5 min-w-[40px] min-h-[40px] sm:min-w-0 px-2 sm:px-2.5 py-1.5 rounded-lg border border-outline-variant bg-surface-container-lowest text-xs font-medium text-on-surface-variant hover:text-on-surface hover:bg-surface-container-low transition-colors shrink-0"
            >
              <span aria-hidden="true" className="material-symbols-outlined text-[16px]">
                search
              </span>
              <span className="hidden sm:inline">Search</span>
              <kbd className="hidden md:inline px-1.5 py-0.5 rounded bg-surface-container text-[10px] font-mono text-on-surface-variant">
                Ctrl+K
              </kbd>
            </button>

            <ThemeIconButton compact variant="ghost" />

            <Link
              to="/notifications"
              aria-label="Notifications"
              className="relative min-w-[40px] min-h-[40px] flex items-center justify-center rounded-lg text-on-surface-variant hover:text-on-surface hover:bg-surface-container-low transition-colors shrink-0"
            >
              <span aria-hidden="true" className="material-symbols-outlined text-[20px]">
                notifications
              </span>
              {unreadCount > 0 && (
                <span className="absolute top-2 right-2 w-2 h-2 rounded-full bg-primary-container" />
              )}
            </Link>

            <Link
              to="/dashboard"
              className="hidden sm:inline-flex items-center gap-1.5 min-h-[40px] px-3.5 py-2 rounded-lg bg-primary-container !text-white text-xs sm:text-sm font-semibold whitespace-nowrap hover:bg-primary transition-colors active:scale-[0.98]"
            >
              Dashboard
            </Link>

            {(isFirebaseConfigured || import.meta.env.DEV) ? (
              <Link
                to="/profile"
                aria-label={`Profile (${state.user.name})`}
                title={state.user.name}
                className="w-10 h-10 rounded-full bg-primary-fixed text-primary-ink font-semibold text-xs flex items-center justify-center shrink-0 hover:opacity-90 transition-opacity"
              >
                {initials}
              </Link>
            ) : (
              <Link
                to="/login"
                className="inline-flex items-center min-h-[40px] px-3 py-2 rounded-lg border border-outline-variant bg-surface-container-lowest text-xs sm:text-sm font-semibold text-on-surface hover:bg-surface-container-low transition-colors"
              >
                Sign In
              </Link>
            )}
          </div>
        </div>
      </header>

      {/* Unified Slide-Out Drawer */}
      {drawerOpen && (
        <div className="fixed inset-0 z-50 flex">
          <div
            className="fixed inset-0 bg-black/45 transition-opacity"
            aria-hidden="true"
            onClick={() => setDrawerOpen(false)}
          />
          <aside
            id="unified-nav-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Navigation drawer"
            className="relative z-10 w-72 max-w-[85vw] h-full bg-surface-container-lowest border-r border-outline-variant flex flex-col justify-between p-4 shadow-2xl overflow-y-auto"
          >
            <div className="space-y-5">
              <div className="flex items-center justify-between gap-2 pb-3 border-b border-outline-variant/60">
                <BrandLogo to="/" size="sm" />
                <button
                  type="button"
                  onClick={() => {
                    setDrawerOpen(false);
                    menuButtonRef.current?.focus();
                  }}
                  aria-label="Close navigation menu"
                  className="inline-flex items-center justify-center min-w-[40px] min-h-[40px] rounded-lg text-on-surface-variant hover:text-on-surface hover:bg-surface-container-low transition-colors"
                >
                  <span aria-hidden="true" className="material-symbols-outlined text-[20px]">
                    close
                  </span>
                </button>
              </div>

              <nav aria-label="Drawer navigation" className="space-y-1">
                {drawerLinks.map((item) => {
                  const active = isActive(item.to);
                  return (
                    <Link
                      key={item.to}
                      to={item.to}
                      aria-current={active ? 'page' : undefined}
                      onClick={() => setDrawerOpen(false)}
                      className={`flex items-center justify-between min-h-[40px] px-3 py-2 rounded-lg text-sm transition-colors ${
                        active
                          ? 'bg-primary-fixed/60 text-primary-ink font-semibold'
                          : 'text-on-surface-variant font-medium hover:bg-surface-container-low hover:text-on-surface'
                      }`}
                    >
                      <span className="flex items-center gap-3">
                        <span
                          aria-hidden="true"
                          className={`material-symbols-outlined text-[19px] ${active ? 'fill-icon' : ''}`}
                        >
                          {item.icon}
                        </span>
                        <span>{item.label}</span>
                      </span>
                      {item.badge !== undefined && (
                        <span className="px-2 py-0.5 rounded-full bg-primary-fixed text-primary-ink font-mono text-xs font-semibold">
                          {item.badge}
                        </span>
                      )}
                    </Link>
                  );
                })}
              </nav>
            </div>

            <div className="pt-4 border-t border-outline-variant space-y-2.5">
              <ThemeIconButton
                compact={false}
                showLabel
                variant="outline"
                className="w-full justify-start gap-3"
              />
              {state.user.signedIn && (isFirebaseConfigured || import.meta.env.DEV) ? (
                <Link
                  to="/profile"
                  onClick={() => setDrawerOpen(false)}
                  className="flex items-center gap-3 px-2.5 py-2 rounded-lg border border-outline-variant/60 bg-surface-container-low/60 hover:bg-surface-container-low transition-colors"
                >
                  <div className="w-9 h-9 rounded-full bg-primary-fixed text-primary-ink font-semibold text-xs flex items-center justify-center shrink-0">
                    {initials}
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="font-medium text-sm text-on-surface truncate">{state.user.name}</p>
                    <p className="text-xs text-on-surface-variant truncate">
                      {isFirebaseConfigured ? 'Account session' : 'Local demo session'}
                    </p>
                  </div>
                </Link>
              ) : (
                <div className="grid grid-cols-2 gap-2">
                  <Link
                    to="/login"
                    onClick={() => setDrawerOpen(false)}
                    className="inline-flex items-center justify-center min-h-[40px] px-3 py-2 rounded-lg border border-outline-variant bg-surface-container-lowest text-xs font-semibold text-on-surface hover:bg-surface-container-low transition-colors"
                  >
                    Sign In
                  </Link>
                  <Link
                    to="/signup"
                    onClick={() => setDrawerOpen(false)}
                    className="inline-flex items-center justify-center min-h-[40px] px-3 py-2 rounded-lg bg-primary-container !text-white text-xs font-semibold hover:bg-primary transition-colors"
                  >
                    Get Started
                  </Link>
                </div>
              )}
            </div>
          </aside>
        </div>
      )}
    </>
  );
};
