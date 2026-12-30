import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { BrandLogo } from './BrandLogo';
import { useAppState } from '../state/AppContext';
import { useOptionalTheme } from '../state/ThemeContext';

interface StudentSidebarLayoutProps {
  children: React.ReactNode;
}

export const StudentSidebarLayout: React.FC<StudentSidebarLayoutProps> = ({ children }) => {
  const { state, isFirebaseConfigured, isAdminClaim } = useAppState();
  const themeCtx = useOptionalTheme();
  const isDark = themeCtx ? themeCtx.resolvedTheme === 'dark' : false;
  const showAdminLink = state.user.role === 'admin' || isAdminClaim;
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);

  const unreadCount = state.notifications.filter((n) => !n.read).length;

  const navItems = [
    { label: 'Dashboard', to: '/dashboard', icon: 'dashboard' },
    { label: 'My Learning', to: '/my-learning', icon: 'school' },
    { label: 'Workspace', to: '/workspace', icon: 'view_sidebar' },
    { label: 'Practice', to: '/practice', icon: 'code' },
    { label: 'Internships', to: '/internships', icon: 'work' },
    { label: 'Progress & Profile', to: '/profile', icon: 'trending_up' },
    { label: 'Notifications', to: '/notifications', icon: 'notifications', badge: unreadCount > 0 ? unreadCount : undefined },
    { label: 'FAQ & Support', to: '/support', icon: 'help' },
  ];

  const isActive = (to: string) =>
    location.pathname === to || (to === '/internships' && location.pathname.startsWith('/internships'));

  const initials = state.user.name
    .split(' ')
    .map((p) => p[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-background text-on-background">
      {/* Mobile Header */}
      <header className="md:hidden flex items-center justify-between px-4 py-3 bg-surface-container-lowest border-b border-outline-variant sticky top-0 z-30">
        <BrandLogo to="/" size="sm" />
        <div className="flex items-center gap-2">
          <Link to="/notifications" className="relative p-2 rounded-lg text-on-surface-variant hover:bg-surface-container-low" aria-label="Notifications">
            <span aria-hidden="true" className="material-symbols-outlined text-[20px]">notifications</span>
            {unreadCount > 0 && <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-primary-container" />}
          </Link>
          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Toggle navigation"
            className="p-2 rounded-lg text-on-surface-variant hover:bg-surface-container-low"
          >
            <span aria-hidden="true" className="material-symbols-outlined">{mobileOpen ? 'close' : 'menu'}</span>
          </button>
        </div>
      </header>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="md:hidden bg-surface-container-lowest border-b border-outline-variant px-4 py-3 space-y-1 z-20">
          {navItems.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              onClick={() => setMobileOpen(false)}
              className={`flex items-center justify-between px-3 py-2.5 rounded-lg text-sm font-medium ${
                isActive(item.to)
                  ? 'bg-surface-container-low text-primary-ink font-semibold'
                  : 'text-on-surface-variant hover:bg-surface-container-low'
              }`}
            >
              <span className="flex items-center gap-3">
                <span aria-hidden="true" className="material-symbols-outlined text-[20px]">{item.icon}</span>
                {item.label}
              </span>
              {item.badge !== undefined && (
                <span className="px-2 py-0.5 rounded-full bg-primary-fixed text-primary-ink text-xs font-semibold">
                  {item.badge}
                </span>
              )}
            </Link>
          ))}
          <div className="pt-2 border-t border-outline-variant/60 flex gap-2">
            <Link to="/courses" onClick={() => setMobileOpen(false)} className="flex-1 text-center px-3 py-2 rounded-lg border border-outline-variant text-xs font-medium">
              All Courses
            </Link>
            {showAdminLink && (
              <Link to="/admin" onClick={() => setMobileOpen(false)} className="flex-1 text-center px-3 py-2 rounded-lg border border-outline-variant text-xs font-medium">
                Admin (staff only)
              </Link>
            )}
          </div>
        </div>
      )}

      {/* Desktop Sidebar */}
      <aside className="hidden md:flex md:fixed md:inset-y-0 md:left-0 z-30 w-64 bg-surface-container-lowest border-r border-outline-variant flex-col justify-between px-4 py-6">
        <div className="space-y-6 overflow-y-auto">
          <div className="px-2 space-y-2">
            <BrandLogo to="/" size="md" />
            <div className="font-caption-sm text-caption-sm text-on-surface-variant">
              {isFirebaseConfigured ? 'Student Workspace (Account)' : 'Student Workspace (Local Demo)'}
            </div>
            <Link
              to="/courses"
              className="inline-flex items-center gap-1 text-xs font-semibold text-primary-ink hover:underline"
            >
              ← All Courses
            </Link>
          </div>

          <nav aria-label="Student Navigation" className="space-y-1">
            {navItems.map((item) => {
              const active = isActive(item.to);
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  aria-current={active ? 'page' : undefined}
                  className={`flex items-center justify-between px-3 py-2.5 rounded-lg text-sm transition-colors duration-150 active:scale-[0.98] ${
                    active
                      ? 'bg-surface-container-low text-primary-ink font-semibold'
                      : 'text-on-surface-variant font-medium hover:bg-surface-container-low hover:text-on-surface'
                  }`}
                >
                  <span className="flex items-center gap-3">
                    <span aria-hidden="true" className={`material-symbols-outlined text-[20px] ${active ? 'fill-icon' : ''}`}>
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

          <div className="pt-4 border-t border-outline-variant/60 space-y-1">
            <Link
              to="/courses"
              className="flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium text-on-surface-variant hover:bg-surface-container-low hover:text-on-surface"
            >
              <span aria-hidden="true" className="material-symbols-outlined text-[18px]">explore</span>
              <span>Browse Catalog</span>
            </Link>
            <Link
              to="/pricing"
              className="flex items-center justify-between px-3 py-2 rounded-lg text-sm font-medium text-on-surface-variant hover:bg-surface-container-low hover:text-on-surface"
            >
              <span className="flex items-center gap-3">
                <span aria-hidden="true" className="material-symbols-outlined text-[18px]">payments</span>
                <span>Future Plans</span>
              </span>
              <span className="text-[10px] px-1.5 py-0.5 rounded bg-surface-container text-on-surface-variant font-semibold">
                Inactive
              </span>
            </Link>
            {showAdminLink && (
              <Link
                to="/admin"
                className="flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium text-on-surface-variant hover:bg-surface-container-low hover:text-on-surface"
              >
                <span aria-hidden="true" className="material-symbols-outlined text-[18px]">admin_panel_settings</span>
                <span>Admin (staff only)</span>
              </Link>
            )}
          </div>
        </div>

        <div className="pt-4 border-t border-outline-variant space-y-2">
          {themeCtx && (
            <button
              type="button"
              onClick={() => themeCtx.setTheme(isDark ? 'light' : 'dark')}
              aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
              aria-pressed={isDark}
              className="w-full flex items-center justify-between px-3 py-2 rounded-lg border border-outline-variant text-xs font-semibold text-on-surface hover:bg-surface-container-low transition-colors"
            >
              <span className="flex items-center gap-2">
                <span aria-hidden="true" className="material-symbols-outlined text-[18px]">
                  {isDark ? 'light_mode' : 'dark_mode'}
                </span>
                <span>{isDark ? 'Light mode' : 'Dark mode'}</span>
              </span>
            </button>
          )}
          <Link
            to="/profile"
            className="flex items-center gap-3 px-2 py-2 rounded-lg hover:bg-surface-container-low transition-colors"
          >
            <div className="w-9 h-9 rounded-full bg-primary-fixed text-primary-ink font-semibold text-xs flex items-center justify-center shrink-0">
              {initials}
            </div>
            <div className="min-w-0 flex-1">
              <p className="font-medium text-sm text-on-surface truncate">{state.user.name}</p>
              <p className="font-caption-sm text-caption-sm text-on-surface-variant truncate">
                {isFirebaseConfigured ? (state.user.signedIn ? 'Account session' : 'Guest Mode') : 'Local demo session'}
              </p>
            </div>
            <span aria-hidden="true" className="material-symbols-outlined text-[18px] text-on-surface-variant">chevron_right</span>
          </Link>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 min-w-0 md:ml-64">
        {children}
      </main>
    </div>
  );
};
