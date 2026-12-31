import React from 'react';
import { UnifiedTopBar } from './UnifiedNavShell';
import { SiteFooter } from './SiteFooter';

interface StudentSidebarLayoutProps {
  children: React.ReactNode;
}

export const StudentSidebarLayout: React.FC<StudentSidebarLayoutProps> = ({ children }) => {
  return (
    <div className="min-h-dvh flex flex-col bg-background text-on-background">
      <UnifiedTopBar />
      <main id="main-content" tabIndex={-1} className="flex-1 min-w-0">
        {children}
      </main>
      <SiteFooter />
    </div>
  );
};
