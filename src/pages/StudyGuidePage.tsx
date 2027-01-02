import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { StudyGuideView } from '../components/StudyGuideView';
import { COURSES } from '../data/catalog';
import type { StudyGuideTrackSlug } from '../data/studyGuides';
import { UnifiedTopBar } from '../components/UnifiedNavShell';
import { SiteFooter } from '../components/SiteFooter';

export const StudyGuidePage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const course = COURSES.find((c) => c.slug === slug) || COURSES[0];

  return (
    <div className="min-h-screen flex flex-col bg-background text-on-surface">
      <UnifiedTopBar />
      <main id="main-content" className="flex-1 max-w-5xl w-full mx-auto px-4 sm:px-6 py-8 space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-outline-variant pb-4 print:hidden">
          <div>
            <Link to={`/courses/${course.slug}`} className="text-xs font-semibold text-primary-ink hover:underline">
              ← Back to {course.title}
            </Link>
            <h1 className="text-2xl font-bold text-on-surface mt-1">
              {course.title} — Study Guide
            </h1>
          </div>
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-1.5 min-h-[44px] sm:min-h-[36px] px-3.5 rounded-lg border border-outline-variant bg-surface-container-lowest text-xs font-semibold text-on-surface hover:bg-surface-container-low"
          >
            <span aria-hidden="true" className="material-symbols-outlined text-[16px]">print</span>
            Print Study Guide
          </button>
        </div>

        <StudyGuideView trackSlug={course.slug as StudyGuideTrackSlug} />
      </main>
      <SiteFooter />
    </div>
  );
};

export default StudyGuidePage;
