import React from 'react';
import { Link } from 'react-router-dom';
import { BrandLogo } from './BrandLogo';
import { useAppState } from '../state/AppContext';

const OPEN_PILOT_FEEDBACK_EVENT = 'codeviz:open-pilot-feedback';

export const SiteFooter: React.FC = () => {
  const { isFirebaseConfigured } = useAppState();

  return (
    <footer className="border-t border-outline-variant/60 bg-surface-container-lowest text-on-surface">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand Column */}
          <div className="space-y-3">
            <BrandLogo to="/" size="md" />
            <p className="text-xs leading-relaxed text-on-surface-variant max-w-[28ch]">
              Interactive visual learning for Python, DSA, C Memory, and SQL.
            </p>
          </div>

          {/* Learn Column */}
          <div className="space-y-3">
            <h3 className="text-xs font-semibold text-on-surface">Learn</h3>
            <ul className="space-y-0.5 text-xs text-on-surface-variant">
              <li>
                <Link to="/courses" className="inline-flex items-center min-h-[40px] min-w-[44px] sm:min-h-[36px] sm:min-w-0 hover:text-primary-ink transition-colors">
                  All Courses
                </Link>
              </li>
              <li>
                <Link to="/courses/python" className="inline-flex items-center min-h-[40px] min-w-[44px] sm:min-h-[36px] sm:min-w-0 hover:text-primary-ink transition-colors">
                  Python Programming
                </Link>
              </li>
              <li>
                <Link to="/courses/dsa" className="inline-flex items-center min-h-[40px] min-w-[44px] sm:min-h-[36px] sm:min-w-0 hover:text-primary-ink transition-colors">
                  DSA — Linear
                </Link>
              </li>
              <li>
                <Link to="/courses/dsa-nonlinear" className="inline-flex items-center min-h-[40px] min-w-[44px] sm:min-h-[36px] sm:min-w-0 hover:text-primary-ink transition-colors">
                  DSA — Non-Linear
                </Link>
              </li>
              <li>
                <Link to="/courses/c-pointers" className="inline-flex items-center min-h-[40px] min-w-[44px] sm:min-h-[36px] sm:min-w-0 hover:text-primary-ink transition-colors">
                  C Programming
                </Link>
              </li>
              <li>
                <Link to="/courses/sql-postgresql" className="inline-flex items-center min-h-[40px] min-w-[44px] sm:min-h-[36px] sm:min-w-0 hover:text-primary-ink transition-colors">
                  SQL &amp; PostgreSQL
                </Link>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => window.dispatchEvent(new CustomEvent(OPEN_PILOT_FEEDBACK_EVENT))}
                  className="inline-flex items-center min-h-[40px] min-w-[44px] sm:min-h-[36px] sm:min-w-0 hover:text-primary-ink transition-colors text-left"
                >
                  Send Pilot Feedback
                </button>
              </li>
            </ul>
          </div>

          {/* Interactive Tools Column */}
          <div className="space-y-3">
            <h3 className="text-xs font-semibold text-on-surface">Interactive Tools</h3>
            <ul className="space-y-0.5 text-xs text-on-surface-variant">
              <li>
                <Link to="/#interactive-labs" className="inline-flex items-center min-h-[40px] min-w-[44px] sm:min-h-[36px] sm:min-w-0 hover:text-primary-ink transition-colors">
                  Visualizers
                </Link>
              </li>
              <li>
                <Link to="/workspace" className="inline-flex items-center min-h-[40px] min-w-[44px] sm:min-h-[36px] sm:min-w-0 hover:text-primary-ink transition-colors">
                  Workspace
                </Link>
              </li>
              <li>
                <Link to="/practice" className="inline-flex items-center min-h-[40px] min-w-[44px] sm:min-h-[36px] sm:min-w-0 hover:text-primary-ink transition-colors">
                  Practice Quiz
                </Link>
              </li>
              <li>
                <Link to="/internships" className="inline-flex items-center min-h-[40px] min-w-[44px] sm:min-h-[36px] sm:min-w-0 hover:text-primary-ink transition-colors">
                  Internships
                </Link>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => window.dispatchEvent(new CustomEvent(OPEN_PILOT_FEEDBACK_EVENT))}
                  className="inline-flex items-center min-h-[40px] min-w-[44px] sm:min-h-[36px] sm:min-w-0 hover:text-primary-ink transition-colors text-left"
                >
                  Send Pilot Feedback
                </button>
              </li>
            </ul>
          </div>

          {/* Support Column */}
          <div className="space-y-3">
            <h3 className="text-xs font-semibold text-on-surface">Support</h3>
            <ul className="space-y-0.5 text-xs text-on-surface-variant">
              <li>
                <Link to="/support" className="inline-flex items-center min-h-[40px] min-w-[44px] sm:min-h-[36px] sm:min-w-0 hover:text-primary-ink transition-colors">
                  FAQ &amp; Support
                </Link>
              </li>
              <li>
                <Link to="/profile" className="inline-flex items-center min-h-[40px] min-w-[44px] sm:min-h-[36px] sm:min-w-0 hover:text-primary-ink transition-colors">
                  Progress &amp; Profile
                </Link>
              </li>
              {import.meta.env.DEV && !isFirebaseConfigured && (
                <li>
                  <Link to="/login" className="inline-flex items-center min-h-[40px] min-w-[44px] sm:min-h-[36px] sm:min-w-0 hover:text-primary-ink transition-colors">
                    Local Demo Info
                  </Link>
                </li>
              )}
              {!import.meta.env.DEV && !isFirebaseConfigured && (
                <li>
                  <Link to="/login" className="inline-flex items-center min-h-[40px] min-w-[44px] sm:min-h-[36px] sm:min-w-0 hover:text-primary-ink transition-colors">
                    Sign In
                  </Link>
                </li>
              )}
              <li>
                <button
                  type="button"
                  onClick={() => window.dispatchEvent(new CustomEvent(OPEN_PILOT_FEEDBACK_EVENT))}
                  className="inline-flex items-center min-h-[40px] min-w-[44px] sm:min-h-[36px] sm:min-w-0 hover:text-primary-ink transition-colors text-left"
                >
                  Send Pilot Feedback
                </button>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-outline-variant/60 flex flex-wrap items-center justify-between gap-3 text-xs text-on-surface-variant">
          <span>© {new Date().getFullYear()} CodeViz</span>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => window.dispatchEvent(new CustomEvent(OPEN_PILOT_FEEDBACK_EVENT))}
              className="inline-flex items-center gap-1.5 min-h-[40px] sm:min-h-[36px] px-3 py-1 rounded-lg border border-outline-variant bg-surface-container-low text-xs font-medium text-on-surface hover:border-primary/50 hover:text-primary-ink transition-colors"
            >
              <span aria-hidden="true" className="material-symbols-outlined text-[15px] text-primary">rate_review</span>
              Pilot Feedback
            </button>
            {(isFirebaseConfigured || import.meta.env.DEV) && (
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border border-outline-variant bg-surface-container-low text-[11px] font-medium text-on-surface-variant">
                {isFirebaseConfigured ? 'Account Session' : 'Local Demo Session'}
              </span>
            )}
          </div>
        </div>
      </div>
    </footer>
  );
};
