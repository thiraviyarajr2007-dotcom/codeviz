import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { BrandLogo } from './BrandLogo';
import { EscapeFooter, ThemeIconButton } from './ThemeToggle';
import { useAppState } from '../state/AppContext';

interface AdminSidebarLayoutProps {
  children: React.ReactNode;
}

export const AdminSidebarLayout: React.FC<AdminSidebarLayoutProps> = ({ children }) => {
  const { state } = useAppState();
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);

  const pendingApps = state.applications.filter(
    (a) => a.status === 'Under Review' || a.status === 'Submitted (Demo)'
  ).length;

  const navItems = [
    { label: 'Dashboard', to: '/admin', icon: 'dashboard' },
    { label: 'Courses & Pricing', to: '/admin/courses', icon: 'school' },
    { label: 'Visualizations', to: '/visualize/bubble-sort', icon: 'hub' },
    { label: 'Internships', to: '/admin/internships', icon: 'work', badge: pendingApps },
    { label: 'Feature Flags', to: '/admin/settings', icon: 'flag' },
  ];

  const isActive = (to: string) => location.pathname === to;

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-background text-on-background">
      {/* Mobile Header */}
      <header className="md:hidden flex items-center justify-between px-4 py-3 bg-surface-container-lowest border-b border-outline-variant sticky top-0 z-30">
        <div className="flex items-center gap-2.5">
          <BrandLogo to="/" size="sm" />
          <span className="text-xs font-semibold px-2 py-0.5 rounded bg-secondary-fixed text-on-secondary-fixed">
            Admin Demo
          </span>
        </div>
        <div className="flex items-center gap-1.5">
          <ThemeIconButton compact variant="outline" />
          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Toggle admin navigation"
            className="min-h-[40px] min-w-[40px] p-2 rounded-lg text-on-surface-variant hover:bg-surface-container-low"
          >
            <span aria-hidden="true" className="material-symbols-outlined">{mobileOpen ? 'close' : 'menu'}</span>
          </button>
        </div>
      </header>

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
          <Link
            to="/dashboard"
            onClick={() => setMobileOpen(false)}
            className="block px-3 py-2 rounded-lg text-sm font-medium text-primary-ink hover:bg-surface-container-low"
          >
            Back to Student App
          </Link>
        </div>
      )}

      {/* Desktop Admin Sidebar */}
      <aside className="hidden md:flex flex-col justify-between w-64 shrink-0 bg-surface-container-lowest border-r border-outline-variant px-4 py-6 md:fixed md:inset-y-0 md:left-0 z-30">
        <div className="flex flex-col gap-6">
          <div className="px-2">
            <BrandLogo to="/" size="sm" />
            <div className="font-caption-sm text-caption-sm text-on-surface-variant mt-1">
              Admin Workspace (Demo)
            </div>
          </div>

          <nav aria-label="Admin Navigation" className="flex flex-col gap-1">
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
                  <div className="flex items-center gap-3">
                    <span className={`material-symbols-outlined text-[20px] ${active ? 'fill-icon' : ''}`}>
                      {item.icon}
                    </span>
                    <span>{item.label}</span>
                  </div>
                  {item.badge !== undefined && (
                    <span className="px-2 py-0.5 rounded-full bg-primary-fixed text-primary-ink font-mono text-xs font-semibold">
                      {item.badge}
                    </span>
                  )}
                </Link>
              );
            })}

            <Link
              to="/pricing"
              className="flex items-center justify-between px-3 py-2.5 rounded-lg text-outline text-sm font-medium hover:bg-surface-container-low transition-colors"
            >
              <div className="flex items-center gap-3">
                <span aria-hidden="true" className="material-symbols-outlined text-[20px]">payments</span>
                <span>Revenue</span>
              </div>
              <span className="px-1.5 py-0.5 rounded bg-surface-container text-on-surface-variant text-[11px] font-semibold">
                Inactive
              </span>
            </Link>
          </nav>

          <div className="pt-4 border-t border-outline-variant/60">
            <Link
              to="/dashboard"
              className="flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm font-medium text-on-surface-variant hover:bg-surface-container-low hover:text-on-surface"
            >
              <span aria-hidden="true" className="material-symbols-outlined text-[18px]">arrow_back</span>
              <span>Student Workspace</span>
            </Link>
          </div>
        </div>

        <div className="pt-4 border-t border-outline-variant space-y-2.5">
          <ThemeIconButton compact={false} showLabel variant="outline" className="w-full justify-between" />
          <div className="flex items-center gap-3 px-2">
            <div className="w-8 h-8 rounded-full bg-secondary-fixed text-on-secondary-fixed flex items-center justify-center text-xs font-semibold shrink-0">
              AK
            </div>
            <div className="min-w-0 flex-1">
              <div className="text-sm font-medium text-on-surface truncate">Alex Kim (Demo)</div>
              <div className="text-xs text-on-surface-variant truncate">Local Admin Preview</div>
            </div>
          </div>
        </div>
      </aside>

      <main className="flex-1 min-w-0 md:ml-64 flex flex-col">
        <div className="bg-amber-50 dark:bg-amber-950/40 border-b border-amber-200 dark:border-amber-800 px-4 sm:px-6 lg:px-8 py-2 text-xs text-amber-900 dark:text-amber-100 flex items-center gap-2">
          <span aria-hidden="true" className="material-symbols-outlined text-[16px] text-amber-700 dark:text-amber-300">info</span>
          <span>
            <strong>Demo Admin Console:</strong> Changes are stored locally in browser state and do not enforce server-side authentication or production security.
          </span>
        </div>
        <div className="flex-1">{children}</div>
        <EscapeFooter />
      </main>
    </div>
  );
};
