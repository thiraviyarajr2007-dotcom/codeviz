import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { StudentSidebarLayout } from '../components/StudentSidebarLayout';
import { COURSES, INTERNSHIP_LISTINGS, QUIZ_QUESTIONS, getOrderedCourseLessons } from '../data/catalog';
import { useAppState } from '../state/AppContext';

export const InternshipOpportunitiesPage: React.FC = () => {
  const { state, applyToInternship, isFirebaseConfigured } = useAppState();
  const [search, setSearch] = useState('');
  const [appliedMessage, setAppliedMessage] = useState('');

  const filtered = INTERNSHIP_LISTINGS.filter(
    (item) =>
      item.role.toLowerCase().includes(search.toLowerCase()) ||
      item.company.toLowerCase().includes(search.toLowerCase()) ||
      item.track.toLowerCase().includes(search.toLowerCase())
  );

  const handleApply = (item: (typeof INTERNSHIP_LISTINGS)[number]) => {
    applyToInternship({
      company: item.company,
      role: item.role,
      location: item.location,
      track: item.track,
    });
    setAppliedMessage(`Demo application recorded for ${item.role} at ${item.company} (saved locally).`);
  };

  return (
    <StudentSidebarLayout>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6 animate-fade-slide-in">
        <header className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <span className="text-label-caps font-label-caps text-secondary-ink uppercase">
              Career Bridge • Demo Portal
            </span>
            <h1 className="font-display-lg-mobile sm:font-display-lg text-display-lg-mobile sm:text-display-lg text-on-surface mt-1">
              Internship Opportunities
            </h1>
            <p className="text-sm text-on-surface-variant mt-1">
              Curated engineering internship tracks connected to CodeViz visual mastery.
            </p>
          </div>
          <Link
            to="/internships/applications"
            className="px-4 py-2.5 rounded-lg bg-surface-container-lowest border border-outline-variant text-sm font-semibold text-on-surface hover:bg-surface-container-low inline-flex items-center gap-2"
          >
            <span aria-hidden="true" className="material-symbols-outlined text-[18px] text-primary-ink">assignment</span>
            <span>Application Status ({state.applications.length})</span>
          </Link>
        </header>

        {appliedMessage && (
          <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-sm text-emerald-900 flex items-center justify-between gap-3">
            <span>{appliedMessage}</span>
            <Link to="/internships/applications" className="font-semibold underline shrink-0">
              View Status →
            </Link>
          </div>
        )}

        <div className="p-3.5 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-900">
          <strong>Sample / Demo Listings:</strong> These internship tracks are curated prototype examples. Submitting records a local demo entry rather than sending an external employer application.
        </div>

        <div className="relative max-w-md">
          <span aria-hidden="true" className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-outline text-[18px]">
            search
          </span>
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Filter by role, company, or track..."
            aria-label="Search internships"
            className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-outline-variant bg-surface-container-lowest text-sm"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filtered.map((item) => {
            const courseSlugs = item.id === 'int-1' ? ['c-pointers'] : item.id === 'int-2' ? ['sql-postgresql'] : item.id === 'int-3' ? ['python', 'dsa'] : [];
            const courses = COURSES.filter(course => courseSlugs.includes(course.slug));
            const prerequisites = courses.flatMap(getOrderedCourseLessons).filter(lesson => lesson.availability !== 'planned');
            const practice = courses.flatMap(course => course.codingProblems ?? []);
            const checks = QUIZ_QUESTIONS.filter(question => courseSlugs.includes(question.courseSlug));
            const alreadyApplied = state.applications.some(
              (a) => a.company === item.company && a.role === item.role
            );
            const completedLessonsCount = prerequisites.filter((lesson) => state.completedLessons.includes(lesson.id)).length;
            const correctQuizzesCount = checks.filter((question) => state.quizAnswers[question.id]?.isCorrect).length;
            const completedProblemsCount = practice.filter((problem) => state.completedProblems.includes(problem.id)).length;
            const verifiedProblemsCount = practice.filter((problem) => state.verifiedProblems.includes(problem.id)).length;
            const totalEvidence = prerequisites.length + checks.length + practice.length;
            const earnedEvidence = completedLessonsCount + correctQuizzesCount + completedProblemsCount;
            const readinessPct = totalEvidence > 0 ? Math.round((earnedEvidence / totalEvidence) * 100) : 0;
            const readinessBadge =
              readinessPct >= 75
                ? { label: 'Ready to Apply', cls: 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-500/30' }
                : readinessPct >= 25
                  ? { label: 'Building Skills', cls: 'bg-primary-fixed text-primary-ink border-primary/30' }
                  : { label: 'Just Starting', cls: 'bg-surface-container text-on-surface-variant border-outline-variant' };

            return (
              <article
                key={item.id}
                className="bg-surface-container-lowest border border-outline-variant rounded-xl p-6 flex flex-col justify-between space-y-4 depth-card"
              >
                <div className="space-y-3">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-start gap-3">
                      <div className="w-10 h-10 rounded-lg bg-primary-fixed text-primary-ink flex items-center justify-center shrink-0 depth-cell">
                        <span aria-hidden="true" className="material-symbols-outlined text-[20px]">work</span>
                      </div>
                      <div>
                        <div className="text-xs font-semibold text-primary-ink uppercase">{item.company}</div>
                        <h2 className="font-title-sm text-title-sm text-on-surface mt-0.5">{item.role}</h2>
                      </div>
                    </div>
                    <span className="px-2.5 py-0.5 rounded-full bg-surface-container-low border border-outline-variant text-xs font-medium text-on-surface-variant shrink-0">
                      {item.duration}
                    </span>
                  </div>

                  <div className="flex flex-wrap gap-3 text-xs text-on-surface-variant">
                    <span className="inline-flex items-center gap-1">
                      <span aria-hidden="true" className="material-symbols-outlined text-[15px]">location_on</span>
                      {item.location}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <span aria-hidden="true" className="material-symbols-outlined text-[15px]">school</span>
                      {item.track}
                    </span>
                  </div>

                  <div className="flex flex-wrap gap-1.5">
                    {item.skills.map((s) => (
                      <span
                        key={s}
                        className="px-2.5 py-0.5 rounded-full bg-primary-fixed/60 text-on-primary-fixed-variant text-xs font-medium"
                      >
                        {s}
                      </span>
                    ))}
                  </div>

                  <div className="rounded-lg border border-outline-variant bg-surface-container-low p-3 space-y-2">
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className="font-semibold text-on-surface">Skill Readiness: {readinessPct}%</span>
                      <span className={`px-2 py-0.5 rounded-full border text-[11px] font-semibold ${readinessBadge.cls}`}>
                        {readinessBadge.label}
                      </span>
                    </div>
                    <div
                      role="progressbar"
                      aria-label={`Skill readiness for ${item.role}`}
                      aria-valuenow={readinessPct}
                      aria-valuemin={0}
                      aria-valuemax={100}
                      className="h-2 rounded-full bg-surface-container overflow-hidden"
                    >
                      <div className="h-full bg-primary-container rounded-full transition-[width]" style={{ width: `${readinessPct}%` }} />
                    </div>
                    {courses.length > 0 && readinessPct < 100 && (
                      <Link to={`/courses/${courses[0].slug}`} className="cv-tactile inline-flex items-center min-h-[36px] text-xs font-semibold text-primary-ink hover:underline">
                        Continue Track →
                      </Link>
                    )}
                  </div>

                  <div className="text-xs text-on-surface-variant space-y-1" aria-label="Learning evidence">
                    <h3 className="font-semibold text-on-surface">Learning evidence — sample prerequisites</h3>
                    {courses.length ? <>
                      <p>{completedLessonsCount}/{prerequisites.length} lessons marked complete (self-reported).</p>
                      <p>{correctQuizzesCount}/{checks.length} quiz questions answered correctly.</p>
                      <p>{completedProblemsCount}/{practice.length} practice problems marked complete ({verifiedProblemsCount} auto-verified).</p>
                      <p>Project requirement: build and explain an original project using these skills. Project review is unavailable.</p>
                      {courses.map(course => <Link key={course.slug} className="inline-flex items-center min-h-[36px] text-primary-ink underline" to={`/courses/${course.slug}`}>Review {course.title} prerequisites</Link>)}
                    </> : <p>React and TypeScript prerequisites are not covered by the current curriculum.</p>}
                    <p>This evidence is not a verified credential, employer assessment, or guarantee of readiness.</p>
                  </div>
                </div>

                <div className="pt-4 border-t border-outline-variant/60 flex items-center justify-between">
                  <span className="text-xs text-outline">Deadline: {item.deadline}</span>
                  <button
                    type="button"
                    disabled={alreadyApplied || isFirebaseConfigured}
                    onClick={() => handleApply(item)}
                    className={`cv-tactile inline-flex items-center justify-center min-h-[40px] sm:min-h-[36px] px-4 py-2 rounded-lg text-xs font-semibold transition-colors ${
                      alreadyApplied
                        ? 'bg-emerald-50 dark:bg-emerald-950/40 text-emerald-800 dark:text-emerald-200 border border-emerald-200 dark:border-emerald-700 cursor-default'
                        : 'bg-primary-container text-on-primary hover:bg-primary'
                    }`}
                  >
                    {isFirebaseConfigured ? 'Sample only — applications unavailable' : alreadyApplied ? 'Applied (Demo)' : 'Apply (Demo)'}
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </StudentSidebarLayout>
  );
};
