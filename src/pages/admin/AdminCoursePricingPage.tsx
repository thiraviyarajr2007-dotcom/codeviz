import React from 'react';
import { AdminSidebarLayout } from '../../components/AdminSidebarLayout';
import { CoursePricingItem, useAppState } from '../../state/AppContext';

export const AdminCoursePricingPage: React.FC = () => {
  const { state, updateCoursePricingTier } = useAppState();

  return (
    <AdminSidebarLayout>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6 animate-fade-slide-in">
        <header>
          <h1 className="font-display-lg-mobile sm:font-display-lg text-display-lg-mobile sm:text-display-lg text-on-surface">
            Course &amp; Access Management
          </h1>
          <p className="text-sm text-on-surface-variant mt-1">
            Demo view for course access tiers. Paid checkout remains inactive in this prototype.
          </p>
        </header>

        <div className="bg-surface-container-lowest border border-outline-variant rounded-xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-surface-container-low border-b border-outline-variant text-xs text-on-surface-variant uppercase">
                <tr>
                  <th className="px-5 py-3.5">Course Title</th>
                  <th className="px-5 py-3.5">Track</th>
                  <th className="px-5 py-3.5">Enrolled (Demo)</th>
                  <th className="px-5 py-3.5">Access Tier</th>
                  <th className="px-5 py-3.5">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-outline-variant/60">
                {state.coursePricing.map((item) => (
                  <tr key={item.id}>
                    <td className="px-5 py-4 font-semibold text-on-surface">{item.title}</td>
                    <td className="px-5 py-4 text-xs text-on-surface-variant">{item.track}</td>
                    <td className="px-5 py-4 font-mono text-xs tabular-nums">{item.enrolledCount}</td>
                    <td className="px-5 py-4">
                      <select
                        aria-label={`Access tier for ${item.title}`}
                        value={item.accessTier}
                        onChange={(e) =>
                          updateCoursePricingTier(item.id, e.target.value as CoursePricingItem['accessTier'])
                        }
                        className="rounded-lg border border-outline-variant bg-surface-container-lowest text-on-surface text-xs font-medium py-1.5 px-2.5"
                      >
                        <option value="Free Core">Free Core</option>
                        <option value="University Cohort (Demo)">University Cohort (Demo)</option>
                        <option value="Pro Track (Inactive)">Pro Track (Inactive)</option>
                      </select>
                    </td>
                    <td className="px-5 py-4">
                      <span
                        className={`px-2.5 py-0.5 rounded-full text-xs font-semibold ${
                          item.status === 'Published'
                            ? 'bg-emerald-50 text-emerald-800'
                            : 'bg-surface-container text-on-surface-variant'
                        }`}
                      >
                        {item.status}
                      </span>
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
