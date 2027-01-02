import React from 'react';
import { Link } from 'react-router-dom';
import { StudentSidebarLayout } from '../components/StudentSidebarLayout';
import { useAppState } from '../state/AppContext';

export const InternshipApplicationStatusPage: React.FC = () => {
  const { state } = useAppState();

  const statusBadge = (status: string) => {
    switch (status) {
      case 'Shortlisted':
        return 'bg-emerald-50 text-emerald-800 border-emerald-200';
      case 'Interview Scheduled':
        return 'bg-primary-fixed text-on-primary-fixed-variant border-primary-fixed-dim';
      case 'Submitted (Demo)':
        return 'bg-secondary-fixed text-on-secondary-fixed-variant border-secondary-fixed-dim';
      default:
        return 'bg-amber-50 text-amber-800 border-amber-200';
    }
  };

  return (
    <StudentSidebarLayout>
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6 animate-fade-slide-in">
        <header className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="font-display-lg-mobile sm:font-display-lg text-display-lg-mobile sm:text-display-lg text-on-surface">
              Internship Applications
            </h1>
            <p className="text-sm text-on-surface-variant mt-1">
              Track your demo internship submissions stored locally in this browser.
            </p>
          </div>
          <Link
            to="/internships"
            className="px-4 py-2 rounded-lg bg-primary-container text-on-primary text-sm font-semibold hover:bg-primary"
          >
            Browse Opportunities
          </Link>
        </header>

        <div className="bg-surface-container-lowest border border-outline-variant rounded-xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-surface-container-low border-b border-outline-variant text-xs text-on-surface-variant uppercase">
                <tr>
                  <th className="px-5 py-3.5">Role &amp; Company</th>
                  <th className="px-5 py-3.5">Track</th>
                  <th className="px-5 py-3.5">Applied</th>
                  <th className="px-5 py-3.5">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-outline-variant/60">
                {state.applications.map((app) => (
                  <tr key={app.id} className="hover:bg-surface-container-low/40">
                    <td className="px-5 py-4">
                      <div className="font-semibold text-on-surface">{app.role}</div>
                      <div className="text-xs text-on-surface-variant">
                        {app.company} • {app.location}
                      </div>
                    </td>
                    <td className="px-5 py-4 text-xs text-on-surface-variant">{app.track}</td>
                    <td className="px-5 py-4 text-xs font-mono text-on-surface-variant whitespace-nowrap">{app.appliedDate}</td>
                    <td className="px-5 py-4">
                      <span className={`inline-flex items-center whitespace-nowrap px-2.5 py-1 rounded-full border text-xs font-semibold ${statusBadge(app.status)}`}>
                        {app.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </StudentSidebarLayout>
  );
};
