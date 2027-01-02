import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { BrandLogo } from '../BrandLogo';
import { ThemeIconButton } from '../ThemeToggle';

interface LessonHeaderProps {
  courseSlug: string;
  courseTitle: string;
  lessonTitle: string;
  progressPct: number;
  isBookmarked: boolean;
  onToggleBookmark: () => void;
  onOpenGlossary: () => void;
  onOpenNotes: () => void;
  onDownloadNotes: () => void;
}

export const LessonHeader: React.FC<LessonHeaderProps> = ({
  courseSlug,
  courseTitle,
  lessonTitle,
  progressPct,
  isBookmarked,
  onToggleBookmark,
  onOpenGlossary,
  onOpenNotes,
  onDownloadNotes,
}) => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-30 border-b border-outline-variant bg-surface-container-lowest/95 backdrop-blur">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between gap-3">
        <div className="flex items-center gap-2.5 min-w-0">
          <BrandLogo to="/courses" size="sm" />
          <nav aria-label="Breadcrumb" className="hidden sm:flex items-center gap-1.5 text-xs text-on-surface-variant min-w-0">
            <span>/</span>
            <Link to={`/courses/${courseSlug}`} className="hover:text-on-surface truncate max-w-[140px]">
              {courseTitle}
            </Link>
            <span>/</span>
            <span className="font-medium text-on-surface truncate max-w-[220px]">{lessonTitle}</span>
          </nav>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <span className="hidden md:inline-flex items-center px-2.5 py-1 rounded-full bg-surface-container-low text-xs font-semibold text-on-surface-variant">
            {progressPct}% complete
          </span>
          <ThemeIconButton compact variant="outline" />
          <div className="relative">
            <button
              type="button"
              onClick={() => setMenuOpen((v) => !v)}
              aria-expanded={menuOpen}
              aria-label="Lesson tools menu"
              className="inline-flex items-center justify-center gap-1 min-h-[44px] min-w-[44px] sm:min-h-[36px] sm:min-w-[36px] px-2.5 rounded-lg border border-outline-variant bg-surface-container-lowest text-xs font-semibold text-on-surface hover:bg-surface-container-low"
            >
              <span aria-hidden="true" className="material-symbols-outlined text-[18px]">more_horiz</span>
              <span className="hidden sm:inline">Menu</span>
            </button>
            {menuOpen && (
              <div
                role="menu"
                className="absolute right-0 mt-1.5 w-56 rounded-xl border border-outline-variant bg-surface-container-lowest shadow-xl py-1.5 z-50 text-xs"
              >
                <button
                  type="button"
                  role="menuitem"
                  onClick={() => { onToggleBookmark(); setMenuOpen(false); }}
                  className="w-full text-left px-3.5 py-2.5 hover:bg-surface-container-low text-on-surface flex items-center justify-between"
                >
                  <span>{isBookmarked ? 'Remove Bookmark' : 'Bookmark Lesson'}</span>
                  <span aria-hidden="true" className="material-symbols-outlined text-[16px]">
                    {isBookmarked ? 'bookmark' : 'bookmark_border'}
                  </span>
                </button>
                <button
                  type="button"
                  role="menuitem"
                  onClick={() => { onOpenNotes(); setMenuOpen(false); }}
                  className="w-full text-left px-3.5 py-2.5 hover:bg-surface-container-low text-on-surface"
                >
                  My Study Notes
                </button>
                <button
                  type="button"
                  role="menuitem"
                  onClick={() => { onOpenGlossary(); setMenuOpen(false); }}
                  className="w-full text-left px-3.5 py-2.5 hover:bg-surface-container-low text-on-surface"
                >
                  Lesson Glossary
                </button>
                <Link
                  to={`/study-guide/${courseSlug}`}
                  role="menuitem"
                  onClick={() => setMenuOpen(false)}
                  className="block px-3.5 py-2.5 hover:bg-surface-container-low text-on-surface"
                >
                  Track Study Guide
                </Link>
                <button
                  type="button"
                  role="menuitem"
                  onClick={() => { onDownloadNotes(); setMenuOpen(false); }}
                  className="w-full text-left px-3.5 py-2.5 hover:bg-surface-container-low text-on-surface"
                >
                  Download Notes (.md)
                </button>
                <div className="my-1 border-t border-outline-variant/60" />
                <Link
                  to="/courses"
                  role="menuitem"
                  onClick={() => setMenuOpen(false)}
                  className="block px-3.5 py-2.5 hover:bg-surface-container-low text-on-surface-variant"
                >
                  All Courses
                </Link>
                <Link
                  to="/dashboard"
                  role="menuitem"
                  onClick={() => setMenuOpen(false)}
                  className="block px-3.5 py-2.5 hover:bg-surface-container-low text-on-surface-variant"
                >
                  Dashboard
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};
