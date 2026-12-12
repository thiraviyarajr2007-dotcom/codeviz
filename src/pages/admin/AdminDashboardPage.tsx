import React from 'react';
import { Link } from 'react-router-dom';
import { AdminSidebarLayout } from '../../components/AdminSidebarLayout';
import { useAppState } from '../../state/AppContext';

export const AdminDashboardPage: React.FC = () => {
  const { state } = useAppState();
  const activeFlags = state.featureFlags.filter((f) => f.enabled).length;

  return (
    <AdminSidebarLayout>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 animate-fade-slide-in">
        <header className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="font-display-lg-mobile sm:font-display-lg text-display-lg-mobile sm:text-display-lg text-on-surface">
              Admin Dashboard
            </h1>
            <p className="text-body-base text-on-surface-variant mt-1">
              Platform health, launch track engagement, and local demo operational controls.
            </p>
          </div>
          <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary-fixed text-on-primary-fixed-variant border border-primary-fixed-dim text-xs font-semibold self-start">
            <span className="w-2 h-2 rounded-full bg-primary-container" />
            Launch Mode: Free-First Active
          </span>
        </header>

        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-5 depth-card">
            <div className="flex items-center justify-between">
              <div className="text-xs font-semibold text-on-surface-variant uppercase">Published Courses</div>
              <span aria-hidden="true" className="material-symbols-outlined text-[18px] text-primary-ink">menu_book</span>
            </div>
            <div className="text-2xl font-bold text-on-surface mt-2 tabular-nums">
              {state.coursePricing.length}
            </div>
            <Link to="/admin/courses" className="text-xs text-primary-ink font-semibold hover:underline mt-1 inline-block">
              Manage Courses →
            </Link>
          </div>
          <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-5 depth-card">
            <div className="flex items-center justify-between">
              <div className="text-xs font-semibold text-on-surface-variant uppercase">Internship Queue</div>
              <span aria-hidden="true" className="material-symbols-outlined text-[18px] text-primary-ink">work</span>
            </div>
            <div className="text-2xl font-bold text-on-surface mt-2 tabular-nums">
              {state.applications.length}
            </div>
            <Link to="/admin/internships" className="text-xs text-primary-ink font-semibold hover:underline mt-1 inline-block">
              Review Applications →
            </Link>
          </div>
          <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-5 depth-card">
            <div className="flex items-center justify-between">
              <div className="text-xs font-semibold text-on-surface-variant uppercase">Active Feature Flags</div>
              <span aria-hidden="true" className="material-symbols-outlined text-[18px] text-secondary-ink">toggle_on</span>
            </div>
            <div className="text-2xl font-bold text-secondary-ink mt-2 tabular-nums">
              {activeFlags} / {state.featureFlags.length}
            </div>
            <Link to="/admin/settings" className="text-xs text-secondary-ink font-semibold hover:underline mt-1 inline-block">
              Configure Flags →
            </Link>
          </div>
          <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-5 opacity-80 depth-card">
            <div className="flex items-center justify-between">
              <div className="text-xs font-semibold text-on-surface-variant uppercase">Revenue &amp; Billing</div>
              <span aria-hidden="true" className="material-symbols-outlined text-[18px] text-outline">lock</span>
            </div>
            <div className="text-2xl font-bold text-outline mt-2">Inactive</div>
            <Link to="/pricing" className="text-xs text-on-surface-variant font-semibold hover:underline mt-1 inline-block">
              View Inactive Plans →
            </Link>
          </div>
        </section>

        <section className="bg-surface-container-lowest border border-outline-variant rounded-xl p-6 space-y-4">
          <h2 className="font-title-sm text-title-sm text-on-surface">Recent Demo Activity</h2>
          <div className="divide-y divide-outline-variant/60 text-sm">
            {state.applications.slice(0, 3).map((a) => (
              <div key={a.id} className="py-3 flex items-center justify-between gap-4">
                <div>
                  <span className="font-semibold text-on-surface">{a.applicantName}</span>{' '}
                  <span className="text-on-surface-variant">applied for {a.role} ({a.company})</span>
                </div>
                <span className="px-2.5 py-0.5 rounded-full bg-surface-container text-xs font-semibold text-on-surface-variant">
                  {a.status}
                </span>
              </div>
            ))}
          </div>
        </section>
      </div>
    </AdminSidebarLayout>
  );
};
