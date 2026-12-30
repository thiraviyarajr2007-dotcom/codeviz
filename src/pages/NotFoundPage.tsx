import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { BrandLogo } from '../components/BrandLogo';
import { EscapeFooter, ThemeIconButton } from '../components/ThemeToggle';

export const NotFoundPage: React.FC = () => {
  const location = useLocation();
  return (
    <div className="min-h-screen flex flex-col bg-background text-on-background">
      <header className="border-b border-outline-variant/60 bg-surface-container-lowest">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 h-14 flex items-center justify-between gap-3">
          <BrandLogo to="/" size="sm" />
          <ThemeIconButton compact variant="outline" />
        </div>
      </header>
      <main className="flex-1 flex items-center justify-center px-4 py-12">
        <div className="max-w-[65ch] w-full bg-surface-container-lowest border border-outline-variant rounded-xl p-6 sm:p-8 text-center space-y-4 depth-card">
          <span aria-hidden="true" className="material-symbols-outlined text-[44px] text-primary-ink">explore_off</span>
          <p className="font-mono text-xs text-on-surface-variant break-all">{location.pathname}</p>
          <h1 className="font-headline-md text-headline-md text-on-surface">Page not found</h1>
          <p className="text-sm text-on-surface-variant leading-relaxed">
            This page does not exist or may have moved. Return to the homepage or browse the course catalog.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-2 pt-2">
            <Link
              to="/"
              className="px-4 py-2 rounded-lg bg-primary-container text-on-primary text-sm font-semibold hover:bg-primary active:scale-[0.97] transition-transform duration-100"
            >
              Go Home
            </Link>
            <Link
              to="/courses"
              className="px-4 py-2 rounded-lg border border-outline-variant bg-surface-container-lowest text-sm font-semibold text-on-surface hover:bg-surface-container-low active:scale-[0.97] transition-transform duration-100"
            >
              Browse Courses
            </Link>
          </div>
        </div>
      </main>
      <EscapeFooter />
    </div>
  );
};
