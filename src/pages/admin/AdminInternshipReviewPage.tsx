import React from 'react';
import { AdminSidebarLayout } from '../../components/AdminSidebarLayout';
import { InternshipApplication, useAppState } from '../../state/AppContext';

export const AdminInternshipReviewPage: React.FC = () => {
  const { state, updateApplicationStatus } = useAppState();

  return (
    <AdminSidebarLayout>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6 animate-fade-slide-in">
        <header>
          <h1 className="font-display-lg-mobile sm:font-display-lg text-display-lg-mobile sm:text-display-lg text-on-surface">
            Internship Application Review
          </h1>
          <p className="text-sm text-on-surface-variant mt-1">
            Review student demo applications and update statuses locally.
          </p>
        </header>

        <div className="bg-surface-container-lowest border border-outline-variant rounded-xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-surface-container-low border-b border-outline-variant text-xs text-on-surface-variant uppercase">
                <tr>
                  <th className="px-5 py-3.5">Applicant</th>
                  <th className="px-5 py-3.5">Role &amp; Company</th>
                  <th className="px-5 py-3.5">Track</th>
                  <th className="px-5 py-3.5">Applied</th>
                  <th className="px-5 py-3.5">Status (Demo)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-outline-variant/60">
                {state.applications.map((app) => (
                  <tr key={app.id}>
                    <td className="px-5 py-4">
                      <div className="font-semibold text-on-surface">{app.applicantName}</div>
                      <div className="text-xs text-on-surface-variant">{app.applicantEmail}</div>
                    </td>
                    <td className="px-5 py-4">
                      <div className="font-medium text-on-surface">{app.role}</div>
                      <div className="text-xs text-on-surface-variant">{app.company}</div>
                    </td>
                    <td className="px-5 py-4 text-xs text-on-surface-variant">{app.track}</td>
                    <td className="px-5 py-4 font-mono text-xs text-on-surface-variant">{app.appliedDate}</td>
                    <td className="px-5 py-4">
                      <select
                        aria-label={`Status for ${app.applicantName} ${app.role}`}
                        value={app.status}
                        onChange={(e) =>
                          updateApplicationStatus(app.id, e.target.value as InternshipApplication['status'])
                        }
                        className="rounded-lg border border-outline-variant bg-surface-container-lowest text-on-surface text-xs font-semibold py-1.5 px-2.5"
                      >
                        <option value="Submitted (Demo)">Submitted (Demo)</option>
                        <option value="Under Review">Under Review</option>
                        <option value="Shortlisted">Shortlisted</option>
                        <option value="Interview Scheduled">Interview Scheduled</option>
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </AdminSidebarLayout>
  );
};
