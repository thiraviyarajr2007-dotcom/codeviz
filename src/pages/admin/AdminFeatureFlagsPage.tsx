import React from 'react';
import { AdminSidebarLayout } from '../../components/AdminSidebarLayout';
import { useAppState } from '../../state/AppContext';

export const AdminFeatureFlagsPage: React.FC = () => {
  const { state, toggleFeatureFlag } = useAppState();

  return (
    <AdminSidebarLayout>
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6 animate-fade-slide-in">
        <header>
          <h1 className="font-display-lg-mobile sm:font-display-lg text-display-lg-mobile sm:text-display-lg text-on-surface">
            Feature Flags &amp; Platform Settings
          </h1>
          <p className="text-sm text-on-surface-variant mt-1">
            Toggle local prototype flags. Billing and monetization remain locked off.
          </p>
        </header>

        <div className="bg-surface-container-lowest border border-outline-variant rounded-xl divide-y divide-outline-variant/60">
          {state.featureFlags.map((flag) => {
            const locked = flag.scope.includes('Inactive');
            return (
              <div key={flag.id} className="p-5 flex items-center justify-between gap-4">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <h2 className="font-title-sm text-title-sm text-on-surface">{flag.name}</h2>
                    <span className="px-2 py-0.5 rounded bg-surface-container text-[11px] font-semibold text-on-surface-variant">
                      {flag.scope}
                    </span>
                  </div>
                  <p className="text-sm text-on-surface-variant">{flag.description}</p>
                </div>

                <button
                  type="button"
                  role="switch"
                  aria-checked={flag.enabled}
                  disabled={locked}
                  onClick={() => toggleFeatureFlag(flag.id)}
                  aria-label={`Toggle ${flag.name}`}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-colors shrink-0 ${
                    locked
                      ? 'bg-surface-container text-outline cursor-not-allowed'
                      : flag.enabled
                      ? 'bg-primary-container text-on-primary'
                      : 'bg-surface-container-high text-on-surface-variant'
                  }`}
                >
                  {locked ? 'Locked Off' : flag.enabled ? 'Enabled' : 'Disabled'}
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </AdminSidebarLayout>
  );
};
