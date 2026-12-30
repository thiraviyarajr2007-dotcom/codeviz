import { COURSES, getCourseStats, VISUALIZER_LINKS } from '../data/catalog';
import React from 'react';
import { Link } from 'react-router-dom';

const stats = COURSES.map(course => getCourseStats(course));
const liveTracks = stats.filter(course => course.completableLessons > 0).length;
const plannedTracks = COURSES.length - liveTracks;
const lessons = stats.reduce((sum, course) => sum + course.completableLessons, 0);
const problems = stats.reduce((sum, course) => sum + course.problemCount, 0);

export const FutureRevenuePlanPage: React.FC = () => {
  return (
    <div className="flex-1 flex flex-col bg-background text-on-background">
      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8 animate-fade-slide-in">
        <div className="p-4 rounded-xl bg-amber-50 border border-amber-200 text-sm text-amber-900 flex items-start gap-3">
          <span aria-hidden="true" className="material-symbols-outlined text-amber-700 mt-0.5">lock</span>
          <div>
            <strong>Future Revenue Preview (Inactive):</strong> Subscriptions, paid tiers, and payment processing are not available right now. All {liveTracks} courses available now are free.
          </div>
        </div>

        <header className="text-center max-w-2xl mx-auto space-y-2">
          <span className="text-label-caps font-label-caps text-on-surface-variant uppercase">
            Pricing &amp; Future Revenue • Inactive
          </span>
          <h1 className="font-display-lg-mobile sm:font-display-lg text-display-lg-mobile sm:text-display-lg text-on-surface">
            Plan Comparison (Inactive Preview)
          </h1>
          <p className="text-body-base text-on-surface-variant">
            Explore the planned tier layout. Paid upgrades cannot be purchased or activated here.
          </p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Free Launch Tier */}
          <div className="bg-surface-container-lowest border-2 border-primary-container rounded-xl p-6 flex flex-col justify-between space-y-6 depth-card">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm font-bold text-primary-ink">Free Launch</span>
                <span className="px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-800 text-xs font-semibold">
                  Active Now
                </span>
              </div>
              <div className="text-3xl font-bold text-on-surface">Free</div>
              <p className="text-xs text-on-surface-variant">
                {liveTracks} live tracks and {VISUALIZER_LINKS.length} interactive labs
                {plannedTracks > 0 && <> ({plannedTracks} additional tracks planned)</>}.
              </p>
              <ul className="space-y-2 text-sm text-on-surface pt-2">
                <li className="flex items-center gap-2">
                  <span aria-hidden="true" className="material-symbols-outlined text-[16px] text-emerald-800">check</span>
                  {lessons} available lessons and {problems} coding problems
                </li>
                <li className="flex items-center gap-2">
                  <span aria-hidden="true" className="material-symbols-outlined text-[16px] text-emerald-800">check</span>
                  Interactive Stepper &amp; Quiz
                </li>
              </ul>
            </div>
            <Link
              to="/courses"
              className="w-full py-2.5 rounded-lg bg-primary-container text-on-primary text-sm font-semibold text-center hover:bg-primary"
            >
              Start Learning Free
            </Link>
          </div>

          {/* Pro Tier (Inactive) */}
          <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-6 flex flex-col justify-between space-y-6 depth-card">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm font-bold text-on-surface">Pro Studio</span>
                <span className="px-2.5 py-0.5 rounded-full bg-surface-container text-on-surface-variant text-xs font-semibold">
                  Inactive
                </span>
              </div>
              <div className="text-2xl font-bold text-on-surface-variant">Price not set yet</div>
              <p className="text-xs text-on-surface-variant">Planned future tier — payments and subscriptions are not enabled.</p>
              <ul className="space-y-2 text-sm text-on-surface-variant pt-2">
                <li>• Save your own practice steps</li>
                <li>• Verified certificate exports</li>
              </ul>
            </div>
            <div className="space-y-2">
              <button
                type="button"
                disabled
                className="w-full py-2.5 rounded-lg bg-surface-container text-on-surface-variant text-sm font-semibold cursor-not-allowed"
              >
                Checkout Disabled (Inactive)
              </button>
              <Link to="/checkout" className="block text-center text-xs text-primary-ink hover:underline">
                Inspect Inactive Checkout Screen →
              </Link>
            </div>
          </div>

          {/* University Cohort (Inactive) */}
          <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-6 flex flex-col justify-between space-y-6 depth-card">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm font-bold text-on-surface">University Cohort</span>
                <span className="px-2.5 py-0.5 rounded-full bg-surface-container text-on-surface-variant text-xs font-semibold">
                  Inactive
                </span>
              </div>
              <div className="text-2xl font-bold text-on-surface-variant">Price not set yet</div>
              <p className="text-xs text-on-surface-variant">Planned institutional workspace — not available yet.</p>
              <ul className="space-y-2 text-sm text-on-surface-variant pt-2">
                <li>• Instructor lab dashboards</li>
                <li>• Class progress view (planned)</li>
              </ul>
            </div>
            <button
              type="button"
              disabled
              className="w-full py-2.5 rounded-lg bg-surface-container text-on-surface-variant text-sm font-semibold cursor-not-allowed"
            >
              Not Available Yet
            </button>
          </div>
        </div>
      </main>
    </div>
  );
};
