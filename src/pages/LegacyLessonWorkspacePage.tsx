import { useScratchpad } from '../lib/useScratchpad';
import { CodeEditor } from '../components/CodeEditor';
import { WorkspaceDrawers } from '../components/WorkspaceDrawers';

const LazyWorkspaceResourcesTab = lazy(() => import('../components/workspace/WorkspaceResourcesTab'));
import { PythonCodeRunnerPanel } from '../components/PythonCodeRunnerPanel';
import { SqlCodeRunnerPanel } from '../components/SqlCodeRunnerPanel';
import { AiHintAssistant } from '../components/AiHintAssistant';
import { RichText } from '../components/workspace/RichText';
import { Icon } from '../codeviz-six/CodeVizViews';
import React, { Suspense, lazy, useEffect, useMemo, useRef, useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import type { GlossaryTrackSlug } from '../data/glossary';
import { BrandLogo } from '../components/BrandLogo';
import { EscapeFooter, ThemeIconButton } from '../components/ThemeToggle';
import { TraceEngineViewer } from '../components/TraceEngineViewer';
import { useActiveLineGlide } from '../lib/useScrubGuard';
import { COURSES, getOrderedCourseLessons } from '../data/catalog';
import { useAppState } from '../state/AppContext';

import { parseSortedValues, generateBinarySearchSteps, BINARY_SEARCH_CODE } from '../lib/binarySearch';

export type WorkspacePane = 'explain' | 'code' | 'canvas';
export type WorkspaceFocus = 'code' | 'canvas' | 'split';

export function WorkspaceViewPicker<T extends string>({ label, options, value, onChange, className }: {
  label: string;
  options: ReadonlyArray<readonly [T, string]>;
  value: T;
  onChange: (value: T) => void;
  className: string;
}) {
  return (
    <div role="group" aria-label={label} className={className}>
      <div className="flex gap-1 rounded-xl border border-outline-variant bg-surface-container p-1">
        {options.map(([key, title]) => (
          <button key={key} type="button" aria-pressed={key === value} onClick={() => onChange(key)}
            className={`min-h-[44px] flex-1 whitespace-nowrap rounded-lg px-3 text-xs font-semibold ${key === value
              ? 'bg-surface-container-lowest text-primary-ink shadow-sm'
              : 'text-on-surface-variant hover:bg-surface-container-lowest'}`}>
            {title}
          </button>
        ))}
      </div>
    </div>
  );
}

export const workspacePanes = [['explain', 'Explain'], ['code', 'Code'], ['canvas', 'Visualize']] as const;
export const workspaceFocusModes = [['code', 'Focus Code'], ['canvas', 'Focus Canvas'], ['split', 'Split View']] as const;

export function WorkspacePlaybackStyles({ scope }: { scope: 'legacy' | 'alias' }) {
  const workspace = `[data-workspace-studio="${scope}"]`;
  const controls = scope === 'legacy' ? '.trace-controls, .binary-workspace-playback' : '.cv6-canvas .cv6-playback';
  const anchored = `${workspace} :is(${controls})`;
  return (
    <style>{`
      @media (width < 768px) {
        ${anchored} { flex-wrap: wrap; gap: 0.375rem; }
        ${anchored} :is(button, select) { min-width: 40px; min-height: 40px; }
      }
      ${workspace}[data-force-mobile] :is(${controls}) :is(button, select) {
        min-width: 40px; min-height: 40px;
      }
    `}</style>
  );
}

interface LessonWorkspacePageProps {
  forceMobile?: boolean;
}

export const LegacyLessonWorkspacePage: React.FC<LessonWorkspacePageProps> = ({ forceMobile = false }) => {
  const { state, toggleLessonComplete, toggleProblemComplete, markProblemVerified, recordQuizAnswer, toggleBookmarkLesson, saveLessonNote, isFirebaseConfigured } = useAppState();
  const [activeDrawer, setActiveDrawer] = useState<'glossary' | 'notes' | null>(null);
  const [workspaceMode, setWorkspaceMode] = useState<'learn' | 'check' | 'practice' | 'resources'>('learn');
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const courseParam = searchParams.get('course');
  const lessonParam = searchParams.get('lesson');

  const requestedSlug = courseParam ?? 'dsa';
  const resolvedCourse = COURSES.find((c) => c.slug === requestedSlug);
  const courseInvalid = !resolvedCourse;
  const course = resolvedCourse ?? COURSES[0];

  const allLessons = useMemo(() => getOrderedCourseLessons(course), [course]);
  const orderedAvailable = useMemo(
    () => allLessons.filter((l) => l.availability !== 'planned'),
    [allLessons]
  );

  // Explicit lesson ids are validated against the canonical curriculum so a
  // planned or mistyped id never silently opens an unrelated lesson.
  const hasLessonParam = lessonParam !== null;
  const requestedLesson = lessonParam
    ? allLessons.find((l) => l.id === lessonParam)
    : undefined;
  const lessonUnavailable: 'invalid-course' | 'invalid-lesson' | 'planned' | null = courseInvalid
    ? 'invalid-course'
    : hasLessonParam && !requestedLesson
      ? 'invalid-lesson'
      : requestedLesson?.availability === 'planned'
        ? 'planned'
        : null;

  const currentIdx = requestedLesson
    ? Math.max(0, orderedAvailable.findIndex((l) => l.id === requestedLesson.id))
    : 0;
  const lesson = orderedAvailable[currentIdx] ?? orderedAvailable[0] ?? allLessons[0];
  const currentModule = course.modules.find((m) => m.id === lesson.moduleId) ?? course.modules[0];
  const currentSection = course.sections?.find((s) => s.id === lesson.sectionId);

  const prevLesson = currentIdx > 0 ? orderedAvailable[currentIdx - 1] : null;
  const nextLesson = currentIdx < orderedAvailable.length - 1 ? orderedAvailable[currentIdx + 1] : null;

  const isBinarySearchLesson = lesson.id === 'dsa-1' || lesson.id === 'py-5';
  const simSteps = lesson.visualSpec?.mode === 'simulation' ? lesson.visualSpec.steps ?? [] : [];

  const sharedValues = searchParams.get('values');
  const parsedShared = sharedValues !== null && sharedValues.length <= 100 ? parseSortedValues(sharedValues) : null;
  const initialArray = parsedShared ?? [2, 5, 8, 12, 16, 23, 38, 56, 72, 91];
  const rawTarget = searchParams.get('target') ?? '23';
  const sharedTarget = /^\d{1,2}$/.test(rawTarget) ? Number(rawTarget) : NaN;
  const initialTarget = Number.isInteger(sharedTarget) && sharedTarget >= 0 && sharedTarget <= 99 ? sharedTarget : 23;
  const [searchArray, setSearchArray] = useState(initialArray);
  const [arrayInput, setArrayInput] = useState(initialArray.join(', '));
  const [arrayError, setArrayError] = useState(sharedValues !== null && !parsedShared ? 'Invalid shared array. Showing the default values.' : '');
  const [target, setTarget] = useState(initialTarget);
  const [targetInput, setTargetInput] = useState(String(initialTarget));
  const [stepIdx, setStepIdx] = useState(0);
  const [simIdx, setSimIdx] = useState(0);
  const [simSpeed, setSimSpeed] = useState(1);
  const [simPlaying, setSimPlaying] = useState(false);
  const [mobileTab, setMobileTab] = useState<WorkspacePane>('canvas');
  const [focus, setFocus] = useState<WorkspaceFocus>('split');
  const canvasRef = useRef<HTMLElement>(null);
  const walkthroughRef = useRef<HTMLOListElement>(null);
  const [revealTrace, setRevealTrace] = useState(false);
  const [detailTab, setDetailTab] = useState<'walkthrough' | 'mistake' | 'check'>('walkthrough');

  const [qcChoice, setQcChoice] = useState<number | null>(null);
  const [qcChecked, setQcChecked] = useState(false);

  const moduleProblems = useMemo(() => {
    const ids = lesson.problemIds ?? currentModule.problemIds ?? [];
    return (course.codingProblems ?? []).filter((p) => ids.includes(p.id));
  }, [course.codingProblems, lesson.problemIds, currentModule.problemIds]);

  const [activeProbIdx, setActiveProbIdx] = useState(0);
  const [showHint, setShowHint] = useState(false);
  const [showWalkthrough, setShowWalkthrough] = useState(false);
  const [showSolution, setShowSolution] = useState(false);

  const savedCheck = state.quizAnswers[`checkpoint-${lesson.id}`];

  useEffect(() => {
    const sharedStep = Number(searchParams.get('step') ?? 0);
    setStepIdx(Number.isInteger(sharedStep) && sharedStep >= 0 ? Math.min(sharedStep, 200) : 0);
    setSimIdx(0);
    setSimPlaying(false);
    setQcChoice(null);
    setQcChecked(false);
    setActiveProbIdx(0);
    setDetailTab('walkthrough');
    setShowHint(false);
    setShowWalkthrough(false);
    setShowSolution(false);
  }, [lesson.id]);

  const activeProblem = moduleProblems[activeProbIdx] ?? null;
  const draftScope = isFirebaseConfigured ? `account:${state.user.uid ?? 'guest'}:` : '';
  const draftKey = activeProblem ? `codeviz_draft_${draftScope}${activeProblem.id}` : '';


  const pad = useScratchpad(draftKey, activeProblem?.starterCode);
  useEffect(() => {
    setShowHint(false);
    setShowWalkthrough(false);
    setShowSolution(false);
  }, [activeProblem?.id, activeProblem?.starterCode, draftKey]);

  useEffect(() => {
    if (!simPlaying) return;
    if (simIdx >= simSteps.length - 1) {
      setSimPlaying(false);
      return;
    }
    const timer = window.setTimeout(() => setSimIdx(simIdx + 1), 1200 / simSpeed);
    return () => window.clearTimeout(timer);
  }, [simPlaying, simIdx, simSteps.length, simSpeed, lesson.id]);

  const steps = useMemo(() => generateBinarySearchSteps(searchArray, target), [searchArray, target]);
  const safeIdx = Math.min(stepIdx, steps.length - 1);
  const step = steps[safeIdx];

  const safeSimIdx = Math.min(simIdx, Math.max(0, simSteps.length - 1));
  const simStep = simSteps[safeSimIdx];
  const hasTrace = isBinarySearchLesson || simSteps.length > 0;

  useEffect(() => {
    if (!revealTrace) return;
    canvasRef.current?.focus();
    setRevealTrace(false);
  }, [revealTrace]);

  const openWalkthrough = () => {
    setDetailTab('walkthrough');
    if (hasTrace) {
      setMobileTab('canvas');
      if (focus === 'code') setFocus('split');
      setRevealTrace(true);
    } else {
      requestAnimationFrame(() => walkthroughRef.current?.focus());
    }
  };

  const isCompleted = state.completedLessons.includes(lesson.id);

  const handleTargetChange = (newTarget: number) => {
    const clamped = Math.max(0, Math.min(99, newTarget));
    setTarget(clamped);
    setTargetInput(String(clamped));
    setStepIdx(0);
  };

  const displayCodeLines = isBinarySearchLesson
    ? BINARY_SEARCH_CODE
    : (lesson.codeExample || '# Select a simulation or practice quiz below').split('\n');

  const activeCodeLine = isBinarySearchLesson
    ? step.line
    : simStep?.activeLine ?? -1;

  const { containerRef: workspaceCodeRef, metrics: workspaceGlide } = useActiveLineGlide<HTMLElement>(
    activeCodeLine,
    displayCodeLines.length,
  );

  if (lessonUnavailable) {
    const copy =
      lessonUnavailable === 'invalid-course'
        ? {
            title: 'Course not found',
            body: `There is no course with the slug "${requestedSlug}". It may have been renamed or the link is outdated.`,
          }
        : lessonUnavailable === 'invalid-lesson'
          ? {
              title: 'Lesson not found',
              body: `"${lessonParam}" is not a lesson in the ${course.title} curriculum. Check the link or browse the course syllabus.`,
            }
          : {
              title: 'Lesson planned',
              body: `"${requestedLesson?.title ?? lessonParam}" is part of the ${course.title} roadmap but its content is not available yet.`,
            };
    return (
      <div className="min-h-dvh flex flex-col bg-background text-on-background">
        <header className="border-b border-outline-variant/60 bg-surface-container-lowest">
          <div className="max-w-[1440px] mx-auto px-4 sm:px-6 h-14 flex items-center justify-between gap-3">
            <BrandLogo to="/dashboard" size="sm" />
            <div className="flex items-center gap-2">
              <ThemeIconButton compact variant="outline" />
              <Link
                to="/courses"
                className="px-3 py-1.5 rounded-lg border border-outline-variant bg-surface-container-lowest text-xs font-semibold text-on-surface hover:bg-surface-container-low"
              >
                Courses
              </Link>
              <Link
                to="/dashboard"
                className="cv-tactile inline-flex items-center justify-center min-h-[40px] sm:min-h-[36px] px-3 py-1.5 rounded-lg bg-primary-container text-on-primary text-xs font-semibold hover:bg-primary"
              >
                Dashboard
              </Link>
            </div>
          </div>
        </header>
        <main className="flex-1 flex items-center justify-center px-4 py-12">
          <div className="max-w-md w-full bg-surface-container-lowest border border-outline-variant rounded-xl p-6 sm:p-8 text-center space-y-4 depth-card">
            <span aria-hidden="true" className="material-symbols-outlined text-[44px] text-secondary-ink">menu_book</span>
            <h1 className="font-headline-md text-headline-md text-on-surface">{copy.title}</h1>
            <p className="text-sm text-on-surface-variant leading-relaxed">{copy.body}</p>
            <div className="flex flex-wrap items-center justify-center gap-2 pt-2">
              <Link
                to={`/courses/${course.slug}`}
                className="px-4 py-2 rounded-lg bg-primary-container text-on-primary text-sm font-semibold hover:bg-primary active:scale-[0.97] transition-transform duration-100"
              >
                Browse {course.title}
              </Link>
              <Link
                to="/courses"
                className="px-4 py-2 rounded-lg border border-outline-variant bg-surface-container-lowest text-sm font-semibold text-on-surface hover:bg-surface-container-low active:scale-[0.97] transition-transform duration-100"
              >
                All Courses
              </Link>
            </div>
          </div>
        </main>
        <EscapeFooter />
      </div>
    );
  }

  return (
    <div data-workspace-studio="legacy" data-force-mobile={forceMobile || undefined}
      className="min-h-dvh flex flex-col bg-background text-on-background [--workspace-dock-background:var(--cv-color-surface)] [--workspace-dock-border:var(--cv-color-outline-variant)]">
      <WorkspacePlaybackStyles scope="legacy" />
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:px-4 focus:py-2.5 focus:rounded-[10px] focus:bg-primary-ink focus:text-white focus:text-sm focus:font-semibold focus:shadow-lg"
      >
        Skip to content
      </a>
      {/* Workspace Header */}
      <header className="sticky top-0 z-30 glass-chrome border-b border-outline-variant/60">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 min-h-14 py-2 flex items-center justify-between gap-2 sm:gap-3">
          <div className="flex items-center gap-2 sm:gap-3 min-w-0">
            <BrandLogo to="/dashboard" size="sm" />
            <span className="text-outline-variant hidden sm:inline">/</span>
            <Link
              to={`/courses/${course.slug}`}
              className="inline-flex items-center min-h-[36px] text-xs font-semibold text-primary-ink hover:underline hidden sm:inline truncate"
            >
              {course.title}
            </Link>
            <span className="text-outline-variant hidden md:inline">/</span>
            <h1
              title={lesson.title}
              className="text-sm font-semibold text-on-surface leading-snug line-clamp-2 break-words"
            >
              {lesson.title}
            </h1>
          </div>

          <div className="flex flex-wrap items-center justify-end gap-1.5 sm:gap-2 min-w-0">
            <Link
              to="/courses"
              className="hidden sm:inline-flex items-center min-h-[40px] px-3 py-1.5 rounded-lg border border-outline-variant bg-surface-container-lowest text-xs font-semibold text-on-surface hover:bg-surface-container-low"
            >
              Courses
            </Link>
            <ThemeIconButton compact variant="outline" />
            <button
              type="button"
              aria-pressed={(state.bookmarkedLessons ?? []).includes(lesson.id)}
              aria-label={(state.bookmarkedLessons ?? []).includes(lesson.id) ? 'Remove lesson bookmark' : 'Bookmark lesson'}
              onClick={() => toggleBookmarkLesson(lesson.id)}
              className={`px-2.5 py-1.5 min-h-[40px] min-w-[40px] justify-center rounded-lg text-xs font-semibold border transition-colors flex items-center gap-1 ${
                (state.bookmarkedLessons ?? []).includes(lesson.id)
                  ? 'bg-secondary-fixed border-secondary text-secondary-ink'
                  : 'bg-surface-container-lowest border-outline-variant text-on-surface hover:bg-surface-container-low'
              }`}
            >
              <span aria-hidden="true" className={`material-symbols-outlined text-[18px] ${(state.bookmarkedLessons ?? []).includes(lesson.id) ? 'fill-icon' : ''}`}>
                bookmark
              </span>
            </button>
            <button
              type="button"
              aria-pressed={isCompleted}
              aria-label={isCompleted ? 'Mark lesson incomplete' : 'Mark lesson complete'}
              onClick={() => toggleLessonComplete(lesson.id)}
              className={`px-2.5 sm:px-3 py-1.5 min-h-[40px] min-w-[40px] justify-center rounded-lg text-xs font-semibold border transition-colors flex items-center gap-1.5 ${
                isCompleted
                  ? 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-300 dark:border-emerald-700 text-emerald-800 dark:text-emerald-200'
                  : 'bg-surface-container-lowest border-outline-variant text-on-surface hover:bg-surface-container-low'
              }`}
            >
              <svg aria-hidden="true" width="18" height="18" viewBox="0 0 20 20" stroke="currentColor" fill="none" strokeWidth="1.75">
                <circle cx="10" cy="10" r="8"/>
                {isCompleted && <path d="M6 10l3 3 5-6"/>}
              </svg>
              <span className="hidden md:inline">{isCompleted ? 'Mark lesson incomplete' : 'Mark lesson complete'}</span>
            </button>
            <Link
              to={`/practice?course=${course.slug}&module=${currentModule.id}`}
              className="inline-flex items-center justify-center min-h-[40px] px-3 py-1.5 rounded-lg bg-primary-container text-on-primary text-xs font-semibold hover:bg-primary"
            >
              Quiz
            </Link>
            <Link
              to="/dashboard"
              className="hidden lg:inline-flex items-center min-h-[40px] px-3 py-1.5 rounded-lg border border-outline-variant bg-surface-container-lowest text-xs font-semibold text-on-surface hover:bg-surface-container-low"
            >
              Dashboard
            </Link>
          </div>
        </div>
      </header>

      <main
        id="main-content"
        tabIndex={-1}
        className={`flex-1 w-full mx-auto px-4 py-5 space-y-5 ${
          forceMobile ? 'max-w-3xl sm:px-6' : 'max-w-[1440px] sm:px-6'
        }`}
      >
        <details className="rounded-xl border border-outline-variant bg-surface-container-lowest px-4 py-2.5">
          <summary className="cursor-pointer select-none flex items-center justify-between gap-2 text-xs font-semibold text-on-surface">
            <span className="flex items-center gap-1.5">
              <span aria-hidden="true" className="material-symbols-outlined text-[16px] text-primary-ink">edit_note</span>
              My Study Notes
            </span>
            <span className="text-[11px] font-medium text-on-surface-variant">
              {(state.lessonNotes ?? {})[lesson.id] ? 'Saved locally' : 'Empty'}
            </span>
          </summary>
          <div className="pt-2.5 space-y-1.5">
            <textarea
              aria-label="Personal study notes for this lesson"
              value={(state.lessonNotes ?? {})[lesson.id] ?? ''}
              onChange={(e) => saveLessonNote(lesson.id, e.target.value)}
              rows={3}
              maxLength={4000}
              placeholder="Write your own summary, edge cases, or interview takeaways..."
              className="w-full rounded-lg border border-outline-variant bg-surface-container-low text-on-surface text-xs p-2.5 placeholder:text-on-surface-variant focus:outline-none focus:ring-2 focus:ring-primary/40"
            />
            <div className="flex items-center justify-between text-[11px] text-on-surface-variant tabular-nums">
              <span>Auto-saved locally in your browser</span>
              <span>{((state.lessonNotes ?? {})[lesson.id] ?? '').length} / 4000</span>
            </div>
          </div>
        </details>
        {forceMobile && (
          <div className="flex flex-wrap items-center justify-between gap-2 px-3 py-2 rounded-lg bg-surface-container-low border border-outline-variant text-xs">
            <span className="font-semibold text-primary-ink">Focused Single-Column View</span>
            <Link
              to={`/workspace?course=${course.slug}&lesson=${lesson.id}`}
              className="inline-flex items-center min-h-[40px] sm:min-h-[36px] font-semibold text-on-surface hover:underline"
            >
              Switch to Split Desktop View →
            </Link>
          </div>
        )}
        {/* Lesson Context & Previous/Next Navigation Bar */}
        <div className="bg-surface-container-lowest border border-outline-variant rounded-xl px-4 py-3 flex flex-wrap items-center justify-between gap-3 depth-card">
          <div className="space-y-0.5 min-w-0">
            <button type="button" title="Save this lesson's concept, code, and walkthrough as a text file" className="text-xs text-primary-ink underline min-h-[44px] px-1 active:scale-[0.97] transition-transform duration-100" onClick={() => {
              const content = [lesson.title, lesson.objective, lesson.explanation, '', lesson.codeExample ?? '', '', ...(lesson.walkthroughSteps ?? []), '', 'Code Viz educational simulation; not executed learner code.'].join('\n');
              const url = URL.createObjectURL(new Blob([content], { type: 'text/plain;charset=utf-8' }));
              const link = document.createElement('a'); link.href = url; link.download = `${lesson.id}-notes.txt`; link.click();
              setTimeout(() => URL.revokeObjectURL(url), 1000);
            }}>Download lesson notes</button>
            <div className="text-xs font-semibold text-primary-ink">
              {currentSection ? `${currentSection.title} • ` : ''}
              {currentModule.title}
            </div>
            <div className="flex flex-wrap items-center gap-2 text-xs text-on-surface-variant">
              <span>{lesson.type}</span>
              <span>•</span>
              <span>{lesson.duration}</span>
              {lesson.availability === 'simulation' && (
                <>
                  <span>•</span>
                  <span className="px-2 py-0.5 rounded-full bg-secondary-fixed text-on-secondary-fixed-variant font-semibold">
                    Curated Simulation
                  </span>
                </>
              )}
            </div>
          </div>

          <div className="flex items-center gap-2">
            {prevLesson ? (
              <Link
                to={`/workspace?course=${course.slug}&lesson=${prevLesson.id}`}
                className="cv-tactile inline-flex items-center justify-center min-h-[40px] sm:min-h-[36px] px-3 py-1.5 rounded-lg border border-outline-variant text-xs font-semibold text-on-surface hover:bg-surface-container-low"
              >
                ← Prev Lesson
              </Link>
            ) : (
              <span className="px-3 py-1.5 rounded-lg border border-outline-variant/40 text-xs text-on-surface-variant">
                ← Prev Lesson
              </span>
            )}
            {nextLesson ? (
              <Link
                to={`/workspace?course=${course.slug}&lesson=${nextLesson.id}`}
                className="cv-tactile inline-flex items-center justify-center min-h-[40px] sm:min-h-[36px] px-3 py-1.5 rounded-lg bg-primary-container text-on-primary text-xs font-semibold hover:bg-primary"
              >
                Next Lesson →
              </Link>
            ) : (
              <Link
                to={`/practice?course=${course.slug}`}
                className="cv-tactile inline-flex items-center justify-center min-h-[36px] px-3 py-1.5 rounded-lg bg-secondary-ink text-on-secondary text-xs font-semibold"
              >
                Course Quiz →
              </Link>
            )}
          </div>
        </div>

        {/* 4-Step Segmented Mode Switcher + Workspace Focus Controls */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div
            role="tablist"
            aria-label="Lesson workspace modes"
            className="flex items-center gap-1.5 p-1 rounded-xl border border-outline-variant bg-surface-container-low overflow-x-auto max-w-full"
          >
            {([
              ['learn', '1. Learn & Trace'],
              ['check', `2. Quick Check${savedCheck?.isCorrect ? ' ✓' : ''}`],
              ['practice', `3. Practice${activeProblem && (state.verifiedProblems.includes(activeProblem.id) || state.completedProblems.includes(activeProblem.id)) ? ' ✓' : ''}`],
              ['resources', '4. Resources'],
            ] as const).map(([modeId, label]) => (
              <button
                key={modeId}
                type="button"
                role="tab"
                aria-selected={workspaceMode === modeId}
                onClick={() => {
                  setWorkspaceMode(modeId);
                  if (modeId === 'check') {
                    setDetailTab('check');
                    setMobileTab('explain');
                  } else if (modeId === 'learn') {
                    setDetailTab('walkthrough');
                  }
                }}
                className={`min-h-[40px] sm:min-h-[36px] px-3.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors ${
                  workspaceMode === modeId
                    ? 'bg-primary-container text-on-primary shadow-sm'
                    : 'text-on-surface-variant hover:text-on-surface hover:bg-surface-container-lowest'
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          <WorkspaceViewPicker<WorkspacePane> label="Workspace pane" options={workspacePanes} value={mobileTab}
            onChange={setMobileTab} className={forceMobile ? 'block w-full' : 'md:hidden w-full'} />
          {!forceMobile && <WorkspaceViewPicker<WorkspaceFocus> label="Workspace focus" options={workspaceFocusModes}
            value={focus} onChange={setFocus} className="hidden md:block shrink-0" />}
        </div>

        {workspaceMode === 'resources' && (
          <Suspense fallback={<div className="p-6 text-sm text-on-surface-variant">Loading course resources...</div>}>
            <LazyWorkspaceResourcesTab
              courseSlug={course.slug}
              onSelectLesson={(targetId) => {
                const target = COURSES.flatMap((c) => getOrderedCourseLessons(c)).find((l) => l.id === targetId);
                if (target?.route) navigate(target.route);
              }}
            />
          </Suspense>
        )}

        {/* Binary Search Stepper Bar */}
        {isBinarySearchLesson && (
          <div className={`${mobileTab === 'canvas' ? 'flex' : forceMobile ? 'hidden' : 'hidden md:flex'} bg-surface-container-lowest border border-outline-variant rounded-xl px-4 py-3 flex-wrap items-center justify-between gap-3 depth-card`}>
            <form className="w-full flex flex-wrap items-center gap-2" onSubmit={(event) => {
              event.preventDefault();
              const values = parseSortedValues(arrayInput);
              if (!values) {
                setArrayError('Use up to 20 sorted integers from 0 to 99, separated by commas.'); return;
              }
              setSearchArray(values); setStepIdx(0); setArrayError('');
            }}>
              <label htmlFor="search-array" className="text-xs font-semibold">Sorted array</label>
              <input id="search-array" className="min-w-0 flex-1 rounded-lg border border-outline-variant bg-surface-container-lowest text-on-surface text-sm" value={arrayInput} onChange={event => setArrayInput(event.target.value)} aria-describedby="search-array-help" />
              <button className="inline-flex items-center min-h-[40px] sm:min-h-[36px] px-3 py-2 rounded-lg bg-primary text-on-primary text-xs font-semibold">Apply array</button>
              <p id="search-array-help" className="w-full text-xs text-on-surface-variant">0–20 sorted integers, 0–99. Duplicates and empty arrays are supported.</p>
              {arrayError && <p role="alert" className="text-xs text-error">{arrayError}</p>}
            </form>
            <a className="inline-flex items-center min-h-[36px] text-xs font-semibold text-primary-ink underline" href={`/workspace?${new URLSearchParams({ course: course.slug, lesson: lesson.id, values: searchArray.join(','), target: String(target), step: String(safeIdx) })}`}>Share this search state</a>
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-semibold text-on-surface-variant">Target:</span>
              {[23, 12, 56, 40].map((val) => (
                <button
                  key={val}
                  type="button"
                  onClick={() => handleTargetChange(val)}
                  className={`cv-tactile inline-flex items-center justify-center min-h-[36px] px-2.5 py-1 rounded-lg text-xs font-mono font-semibold border transition-colors ${
                    target === val
                      ? 'bg-primary-fixed border-primary text-primary-ink'
                      : 'bg-surface-container-low border-outline-variant text-on-surface-variant'
                  }`}
                >
                  {val}
                </button>
              ))}
              <label htmlFor="binary-search-target-input" className="text-xs text-on-surface-variant ml-1">
                Custom:
              </label>
              <input
                id="binary-search-target-input"
                type="number"
                min={0}
                max={99}
                aria-label="Custom target value (0-99)"
                value={targetInput}
                onChange={(e) => {
                  const raw = e.target.value;
                  setTargetInput(raw);
                  if (raw === '') return;
                  const parsed = /^\d{1,2}$/.test(raw) ? Number(raw) : NaN;
                  if (!Number.isNaN(parsed)) {
                    const clamped = Math.max(0, Math.min(99, parsed));
                    setTarget(clamped);
                    setStepIdx(0);
                  }
                }}
                aria-invalid={!/^\d{1,2}$/.test(targetInput)}
                onBlur={() => setTargetInput(String(target))}
                className="w-16 px-2 py-1 rounded-lg border border-outline-variant bg-surface-container-lowest text-xs font-mono text-on-surface"
              />
              {!/^\d{1,2}$/.test(targetInput) && <span className="text-xs text-error" role="alert">Enter 0 to 99. Still searching for {target}.</span>}
            </div>

            <div className="binary-workspace-playback flex items-center gap-2">
              <button
                type="button"
                onClick={() => setStepIdx((s) => Math.max(0, Math.min(s, steps.length - 1) - 1))}
                disabled={safeIdx === 0}
                aria-label="Previous Step"
                className="min-w-[40px] min-h-[40px] sm:min-w-0 sm:min-h-0 p-2 rounded-lg border border-outline-variant disabled:opacity-40 hover:bg-surface-container-low"
              >
                <Icon name="prev"/>
              </button>
              <span className="font-mono text-xs font-semibold text-primary-ink tabular-nums px-2">
                Step {safeIdx + 1} / {steps.length}
              </span>
              <button
                type="button"
                onClick={() => setStepIdx((s) => Math.min(steps.length - 1, s + 1))}
                disabled={safeIdx >= steps.length - 1}
                aria-label="Next Step"
                className="inline-flex items-center justify-center min-w-[40px] min-h-[40px] sm:min-w-[36px] sm:min-h-[36px] p-2 rounded-lg bg-primary-container text-on-primary disabled:opacity-40 hover:bg-primary"
              >
                <Icon name="next"/>
              </button>
              <button
                type="button"
                onClick={() => setStepIdx(0)}
                aria-label="Reset"
                className="min-w-[40px] min-h-[40px] sm:min-w-0 sm:min-h-0 p-2 rounded-lg border border-outline-variant hover:bg-surface-container-low"
              >
                <Icon name="reset"/>
              </button>
            </div>
          </div>
        )}

        <div className={forceMobile ? 'grid grid-cols-1 gap-5 w-full min-w-0' : 'grid grid-cols-1 gap-5 md:grid-cols-12 w-full min-w-0'}>
          {/* Code & Progressive Disclosure Notes Pane */}
          <section
            className={`${mobileTab !== 'canvas' ? 'block' : 'hidden'} ${forceMobile ? 'w-full min-w-0' : focus === 'canvas' ? 'md:hidden' : focus === 'code' ? 'md:block md:col-span-12 w-full min-w-0' : 'md:block md:col-span-5 w-full min-w-0'} min-w-0 bg-surface-container-lowest border border-outline-variant rounded-xl p-3.5 sm:p-5 space-y-4 depth-card`}
          >
            <div className={mobileTab === 'code' ? 'block' : forceMobile ? 'hidden' : 'hidden md:block'}>
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-on-surface-variant">
                {isBinarySearchLesson ? 'binary_search.py' : `Code example (${lesson.codeLanguage || 'python'})`}
              </span>
              {activeCodeLine > 0 && (
                <span className="font-mono text-xs text-primary-ink font-semibold">Line {activeCodeLine}</span>
              )}
            </div>
            <pre
              tabIndex={0}
              role="region"
              aria-label="Lesson code example"
              style={{ '--speed': simSpeed } as React.CSSProperties}
              className="max-w-full font-code-base text-xs sm:text-code-base leading-relaxed overflow-x-auto bg-surface-container-low p-3 rounded-lg border border-outline-variant/60"
            >
              <code ref={workspaceCodeRef} className="cv-code-track block space-y-0.5 min-w-max">
                {workspaceGlide && (
                  <span
                    aria-hidden="true"
                    data-cv-motion=""
                    className="cv-code-glide"
                    style={{
                      height: `${workspaceGlide.h}px`,
                      transform: `translate3d(0, ${workspaceGlide.y}px, 0)`,
                    }}
                  />
                )}
                {displayCodeLines.map((line, i) => {
                  const num = i + 1;
                  const active = num === activeCodeLine;
                  return (
                    <div
                      key={num}
                      data-code-line={num}
                      className={`relative z-[1] px-2 py-0.5 rounded ${
                        active
                          ? workspaceGlide
                            ? 'text-on-primary-fixed font-semibold'
                            : 'bg-primary-fixed text-on-primary-fixed font-semibold border-l-[3px] border-primary-container'
                          : 'text-on-surface'
                      }`}
                    >
                      <span className="text-on-surface-variant select-none mr-3 tabular-nums">{num}</span>
                      <span>{line}</span>
                    </div>
                  );
                })}
              </code>
            </pre>
            </div>

            {/* Progressive Disclosure Tabs for Walkthrough, Common Mistake, and Quick Check */}
            <div className={mobileTab === 'explain' ? 'block' : forceMobile ? 'hidden' : 'hidden md:block'}>
              <div className="max-w-[65ch] space-y-3 pt-1">
                {lesson.explanation && <p className="break-words text-sm leading-relaxed text-on-surface-variant">{lesson.explanation}</p>}
                <div className="flex flex-wrap gap-1 p-1 rounded-lg bg-surface-container border border-outline-variant">
                  {(lesson.walkthroughSteps?.length || hasTrace) ? (
                    <button
                      type="button"
                      onClick={openWalkthrough}
                      aria-pressed={detailTab === 'walkthrough'}
                      className={`cv-tactile flex-1 inline-flex items-center justify-center min-h-[36px] py-1.5 px-2 rounded-md text-xs font-semibold transition-colors ${
                        detailTab === 'walkthrough'
                          ? 'bg-surface-container-lowest text-primary-ink shadow-sm'
                          : 'text-on-surface-variant'
                      }`}
                    >
                      Walkthrough
                    </button>
                  ) : (
                    <p className="px-2 py-1.5 text-xs text-on-surface-variant">Walkthrough unavailable for this lesson.</p>
                  )}
                  {lesson.commonMistake && (
                    <button
                      type="button"
                      onClick={() => setDetailTab('mistake')}
                      className={`cv-tactile flex-1 inline-flex items-center justify-center min-h-[36px] py-1.5 px-2 rounded-md text-xs font-semibold transition-colors ${
                        detailTab === 'mistake'
                          ? 'bg-surface-container-lowest text-amber-800 shadow-sm'
                          : 'text-on-surface-variant'
                      }`}
                    >
                      Mistake
                    </button>
                  )}
                  {lesson.quickCheck && (
                    <button
                      type="button"
                      onClick={() => setDetailTab('check')}
                      className={`cv-tactile flex-1 inline-flex items-center justify-center min-h-[36px] py-1.5 px-2 rounded-md text-xs font-semibold transition-colors ${
                        detailTab === 'check'
                          ? 'bg-surface-container-lowest text-secondary-ink shadow-sm'
                          : 'text-on-surface-variant'
                      }`}
                    >
                      Quick Check
                    </button>
                  )}
                </div>

                {detailTab === 'walkthrough' && !hasTrace && Boolean(lesson.walkthroughSteps?.length) && (
                  <p className="text-xs text-on-surface-variant">This lesson has a written walkthrough.</p>
                )}
                {detailTab === 'walkthrough' && Boolean(lesson.walkthroughSteps?.length) && (
                  <ol ref={walkthroughRef} tabIndex={-1} className="cv-panel-swap list-decimal list-inside space-y-2 text-[15px] text-on-surface-variant p-4 rounded-lg bg-surface-container-low/60 border border-outline-variant/60">
                    {lesson.walkthroughSteps?.map((ws, i) => (
                      <li key={i}><RichText text={ws} /></li>
                    ))}
                  </ol>
                )}

                {detailTab === 'mistake' && lesson.commonMistake && (
                  <div className="cv-panel-swap p-4 rounded-xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800/50 space-y-2.5">
                    <div className="grid grid-cols-1 gap-1.5 font-mono text-[14px]">
                      <div className="p-2.5 rounded bg-error-container/50 text-on-error-container">
                        <span className="font-bold">Avoid:</span> {lesson.commonMistake.wrongCode}
                      </div>
                      <div className="p-2.5 rounded bg-emerald-50 dark:bg-emerald-950/40 text-emerald-900 dark:text-emerald-200">
                        <span className="font-bold">Use:</span> {lesson.commonMistake.fixedCode}
                      </div>
                    </div>
                    <p className="text-[15px] text-amber-900 dark:text-amber-200 leading-relaxed">
                      <RichText text={lesson.commonMistake.explanation} />
                    </p>
                  </div>
                )}

                {detailTab === 'check' && lesson.quickCheck && (
                  <div className="cv-panel-swap border border-outline-variant rounded-xl p-3.5 space-y-3">
                    {savedCheck && !qcChecked && (
                      <div className="text-[11px] text-on-surface-variant flex flex-wrap items-center justify-between gap-2 bg-surface-container-low px-2.5 py-1.5 rounded-lg">
                        <span>Previously answered in Practice — pick an option to test recall.</span>
                        <button
                          type="button"
                          onClick={() => {
                            setQcChoice(savedCheck.selectedIndex);
                            setQcChecked(true);
                          }}
                          className="cv-tactile inline-flex items-center min-h-[36px] font-semibold text-primary-ink underline"
                        >
                          Show saved answer
                        </button>
                      </div>
                    )}
                    <p className="text-xs sm:text-sm font-medium text-on-surface">{lesson.quickCheck.prompt}</p>
                    <div className="space-y-1.5" role="radiogroup" aria-label="Lesson quick check">
                      {lesson.quickCheck.options.map((opt, idx) => (
                        <button
                          key={idx}
                          type="button"
                          role="radio"
                          aria-checked={qcChoice === idx}
                          onClick={() => {
                            setQcChoice(idx);
                            setQcChecked(false);
                          }}
                          className={`cv-tactile w-full text-left min-h-[36px] px-3 py-2 rounded-lg border text-xs transition-colors ${
                            qcChoice === idx
                              ? 'border-primary bg-primary-fixed/50 font-medium'
                              : 'border-outline-variant hover:bg-surface-container-low'
                          }`}
                        >
                          {opt}
                        </button>
                      ))}
                    </div>
                    <div className="flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        disabled={qcChoice === null}
                        onClick={() => { setQcChecked(true); if (qcChoice !== null && lesson.quickCheck) recordQuizAnswer(`checkpoint-${lesson.id}`, qcChoice, qcChoice === lesson.quickCheck.correctIndex); }}
                        className="cv-tactile inline-flex items-center justify-center min-h-[36px] px-3.5 py-1.5 rounded-lg bg-primary-container text-on-primary text-xs font-semibold disabled:opacity-40"
                      >
                        Check Quick Answer
                      </button>
                      {qcChecked && (
                        <button
                          type="button"
                          onClick={() => {
                            setQcChoice(null);
                            setQcChecked(false);
                          }}
                          className="cv-tactile inline-flex items-center justify-center min-h-[40px] sm:min-h-[36px] px-3 py-1.5 rounded-lg border border-outline-variant text-xs font-semibold text-on-surface hover:bg-surface-container-low"
                        >
                          Try Again
                        </button>
                      )}
                      {qcChecked && qcChoice !== null && (
                        <span
                          className={`text-xs font-semibold ${
                            qcChoice === lesson.quickCheck.correctIndex ? 'text-emerald-700' : 'text-error'
                          }`}
                        >
                          {qcChoice === lesson.quickCheck.correctIndex ? 'Correct! ' : 'Not quite. '}
                          {lesson.quickCheck.explanation}
                        </span>
                      )}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </section>

          {/* Visual Representation Centerpiece */}
          <section
            ref={canvasRef}
            tabIndex={-1}
            aria-label="Lesson visualization"
            className={`${mobileTab === 'canvas' ? 'block' : 'hidden'} ${forceMobile ? 'w-full min-w-0' : focus === 'code' ? 'md:hidden' : focus === 'canvas' ? 'md:block md:col-span-12 w-full min-w-0' : 'md:block md:col-span-7 w-full min-w-0'} min-w-0 bg-surface-container-lowest border border-outline-variant rounded-xl p-3.5 sm:p-5 space-y-4 depth-card`}
          >
            {isBinarySearchLesson ? (
              <>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-label-caps font-label-caps text-on-surface-variant uppercase">
                    Array &amp; Pointer Canvas
                  </span>
                  <div className="flex flex-wrap gap-2">
                    <span className="px-2.5 py-1 rounded-full bg-surface-container-low border border-outline-variant font-mono text-xs tabular-nums">
                      low = {step.low}
                    </span>
                    <span className="px-2.5 py-1 rounded-full bg-secondary-fixed text-on-secondary-fixed-variant font-mono text-xs tabular-nums">
                      mid = {step.mid >= 0 ? step.mid : '—'}
                    </span>
                    <span className="px-2.5 py-1 rounded-full bg-surface-container-low border border-outline-variant font-mono text-xs tabular-nums">
                      high = {step.high}
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-5 sm:grid-cols-10 gap-2">
                  {searchArray.map((val, idx) => {
                    const inRange = idx >= step.low && idx <= step.high;
                    const isMid = idx === step.mid;
                    const isFound = step.foundIdx === idx;
                    const tag = [
                      idx === step.low ? 'L' : '',
                      isMid ? 'M' : '',
                      idx === step.high ? 'H' : '',
                    ]
                      .filter(Boolean)
                      .join('/');

                    return (
                      <div
                        key={idx}
                        className={`flex flex-col items-center justify-center py-2.5 px-1.5 rounded-lg border transition-[background-color,border-color,color,opacity,transform,box-shadow] duration-150 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                          isFound
                            ? 'bg-emerald-50 border-emerald-600 text-emerald-900 font-bold depth-cell-active'
                            : isMid
                            ? 'bg-secondary-fixed border-secondary text-on-secondary-fixed-variant font-semibold depth-cell-active'
                            : inRange
                            ? 'bg-surface-container-lowest border-outline-variant text-on-surface'
                            : 'bg-surface-container-low border-outline-variant/60 text-on-surface-variant opacity-50'
                        }`}
                      >
                        <span className="font-mono text-sm font-semibold tabular-nums">{val}</span>
                        <span className="font-mono text-[11px] opacity-75 tabular-nums">[{idx}]</span>
                        <span className="text-[11px] font-bold text-primary-ink mt-1 h-4">{tag}</span>
                      </div>
                    );
                  })}
                </div>

                <div role="status" className="p-3.5 rounded-lg bg-primary-fixed/40 border border-primary-fixed-dim text-xs sm:text-sm text-on-primary-fixed">
                  {step.note}
                </div>
              </>
            ) : (
              <div className="space-y-4 w-full min-w-0">
                {lesson.conceptOneSentence && (
                  <div className="w-full min-w-0 border-l-4 border-primary pl-4 py-1.5 bg-primary-fixed/15 rounded-r-lg">
                    <div className="text-xs font-semibold text-primary-ink mb-0.5">Core Concept</div>
                    <p className="max-w-[65ch] w-full break-words text-[15px] font-medium text-on-surface leading-relaxed">
                      <RichText text={lesson.conceptOneSentence} />
                    </p>
                  </div>
                )}

                {lesson.visualSpec && (
                  <TraceEngineViewer
                    visualSpec={lesson.visualSpec}
                    simIdx={safeSimIdx}
                    simSpeed={simSpeed}
                    simPlaying={simPlaying}
                    onStepChange={(idx) => {
                      setSimPlaying(false);
                      setSimIdx(idx);
                    }}
                    onSpeedChange={setSimSpeed}
                    onTogglePlay={() => setSimPlaying((p) => !p)}
                    onReset={() => {
                      setSimPlaying(false);
                      setSimIdx(0);
                    }}
                  />
                )}

                {lesson.whyItMatters && (
                  <details className="w-full min-w-0 pt-3 border-t border-outline-variant/60 text-xs">
                    <summary className="font-semibold text-on-surface cursor-pointer select-none">
                      Why It Matters
                    </summary>
                    <p className="mt-2 max-w-[65ch] w-full break-words text-[15px] text-on-surface-variant leading-relaxed">
                      <RichText text={lesson.whyItMatters} />
                    </p>
                  </details>
                )}

                {lesson.visualizerRoute && (
                  <div>
                    <Link
                      to={lesson.visualizerRoute}
                      className="cv-tactile inline-flex items-center gap-2 min-h-[36px] px-4 py-2 rounded-lg bg-secondary-ink text-on-secondary text-xs font-semibold hover:opacity-95 transition-opacity"
                    >
                      <span aria-hidden="true" className="material-symbols-outlined text-[16px]">play_circle</span>
                      Open Standalone Interactive Visualizer
                    </Link>
                  </div>
                )}
              </div>
            )}
          </section>

          {/* Module Coding Problems & Wayfinding Pane */}
          <section
            className={forceMobile ? 'space-y-4 w-full min-w-0' : 'space-y-4 w-full min-w-0 md:col-span-12'}
          >
            {activeProblem && (
              <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-5 space-y-4 depth-card">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <span className="text-label-caps font-label-caps text-secondary-ink uppercase">
                      Module Coding Practice ({moduleProblems.length} {moduleProblems.length === 1 ? 'problem' : 'problems'})
                    </span>
                    <h2 className="font-headline-md text-headline-md text-on-surface mt-0.5">
                      {activeProblem.title}
                    </h2>
                  </div>

                  {moduleProblems.length > 1 && (
                    <div className="flex flex-wrap items-center gap-1.5">
                      {moduleProblems.map((p, idx) => (
                        <button
                          key={p.id}
                          aria-pressed={idx === activeProbIdx}
                          type="button"
                          onClick={() => setActiveProbIdx(idx)}
                          className={`cv-tactile inline-flex items-center justify-center min-h-[40px] sm:min-h-[36px] px-3 py-1.5 rounded-lg text-xs font-semibold border ${
                            idx === activeProbIdx
                              ? 'bg-primary-container text-on-primary border-primary-container'
                              : 'bg-surface-container-low border-outline-variant text-on-surface-variant'
                          }`}
                        >
                          Problem {idx + 1}
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                {(course.slug === 'python' || lesson.codeLanguage === 'python') ? (
                  <div className="p-3 rounded-lg bg-primary-fixed/40 border border-primary/25 text-xs text-on-surface">
                    <strong>Browser Python Sandbox (Pyodide):</strong> Runs locally in your browser via WebAssembly (5s timeout). First run loads the Python runtime.
                  </div>
                ) : (course.slug === 'sql-postgresql' || lesson.codeLanguage === 'sql') ? (
                  <div className="p-3 rounded-lg bg-primary-fixed/40 border border-primary/25 text-xs text-on-surface">
                    <strong>Browser SQL Sandbox (SQLite WASM):</strong> Standard SQL (<code className="font-mono">SELECT</code>, <code className="font-mono">JOIN</code>, CTEs, window functions, <code className="font-mono">ON CONFLICT</code>, <code className="font-mono">WITH RECURSIVE</code>) runs live in-browser. PostgreSQL-only procedural blocks (<code className="font-mono">DO $$</code>, <code className="font-mono">EXPLAIN ANALYZE</code>, MVCC locks) remain guided walkthroughs.
                  </div>
                ) : (
                  <div className="p-3 rounded-lg bg-amber-50 border border-amber-200 text-xs text-amber-900">
                    <strong>Code Execution Unavailable:</strong> Code running is not available here yet. Read the steps, try the starter code, and compare with the solution.
                  </div>
                )}

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
                  <div className="lg:col-span-6 space-y-3 text-sm">
                    <p className="text-on-surface">{activeProblem.statement}</p>
                    <div className="text-xs text-on-surface-variant space-y-1">
                      <div><strong>Input:</strong> {activeProblem.inputDescription}</div>
                      <div><strong>Output:</strong> {activeProblem.outputDescription}</div>
                      <div><strong>Constraints:</strong> {activeProblem.constraints.join(' • ')}</div>
                    </div>

                    <div className="space-y-2">
                      <div className="text-xs font-semibold uppercase text-on-surface-variant">Samples</div>
                      {activeProblem.samples.map((s, idx) => (
                        <div key={idx} className="p-3 rounded-lg bg-surface-container-low border border-outline-variant text-xs font-mono space-y-1.5">
                          <div>
                            <strong className="font-sans">Input:</strong>
                            <pre className="whitespace-pre-wrap break-words mt-0.5 font-mono text-xs">{s.input}</pre>
                          </div>
                          <div>
                            <strong className="font-sans">Output:</strong>
                            <pre className="whitespace-pre-wrap break-words mt-0.5 font-mono text-xs">{s.output}</pre>
                          </div>
                          <div className="font-sans text-on-surface-variant">{s.explanation}</div>
                        </div>
                      ))}
                    </div>

                    <div className="text-xs text-on-surface-variant">
                      <strong>Edge Cases:</strong> {activeProblem.edgeCases.join(' ')}
                    </div>
                  </div>

                  <div className="lg:col-span-6 space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <label htmlFor="problem-editor" className="block text-xs font-semibold uppercase text-on-surface-variant">
                        {course.slug === 'python' || lesson.codeLanguage === 'python'
                          ? 'Python Code Editor (Browser Sandbox)'
                          : course.slug === 'sql-postgresql' || lesson.codeLanguage === 'sql'
                            ? 'SQL Query Editor (Browser Sandbox)'
                            : 'Scratchpad (Not Auto-Evaluated)'}
                      </label>
                      <button
                        type="button"
                        onClick={pad.reset}
                        className="cv-tactile inline-flex items-center min-h-[40px] sm:min-h-[36px] px-2.5 py-1 rounded-lg border border-outline-variant text-xs font-semibold text-on-surface-variant hover:bg-surface-container-low hover:text-on-surface"
                      >
                        Reset to Starter Code
                      </button>
                    </div>
                    {pad.undo && <button type="button" className="cv-tactile inline-flex items-center min-h-[36px] text-sm underline" onClick={pad.undo}>Undo reset</button>}
                    {pad.failed && <p role="alert">Draft storage unavailable. Copy your work before leaving.</p>}
                    <CodeEditor
                      id="problem-editor"
                      rows={7}
                      value={pad.value}
                      ariaLabel="Code scratchpad editor"
                      language={
                        course.slug === 'python' || lesson.codeLanguage === 'python'
                          ? 'python'
                          : course.slug === 'sql-postgresql' || lesson.codeLanguage === 'sql'
                            ? 'sql'
                            : 'c'
                      }
                      onChange={pad.change}
                    />

                    {(course.slug === 'python' || lesson.codeLanguage === 'python') && (
                      <PythonCodeRunnerPanel
                        code={pad.value}
                        samples={activeProblem.samples}
                        problemId={activeProblem.id}
                        isVerified={state.verifiedProblems.includes(activeProblem.id)}
                        onVerified={markProblemVerified}
                      />
                    )}
                    {(course.slug === 'sql-postgresql' || lesson.codeLanguage === 'sql') && (
                      <SqlCodeRunnerPanel
                        sql={pad.value}
                        problemId={activeProblem.id}
                        referenceSolution={activeProblem.referenceSolution}
                        isVerified={state.verifiedProblems.includes(activeProblem.id)}
                        onVerified={markProblemVerified}
                      />
                    )}

                    <details open className="rounded-xl border border-outline-variant bg-surface-container-low/60 p-3 space-y-2.5">
                      <summary className="text-xs font-semibold uppercase tracking-wide text-on-surface-variant cursor-pointer select-none">
                        Learning Aids
                      </summary>
                      <div className="flex flex-wrap gap-2 pt-1">
                        <button
                          type="button"
                          onClick={() => setShowHint((v) => !v)}
                          className="cv-tactile inline-flex items-center justify-center min-h-[40px] sm:min-h-[36px] px-3 py-1.5 rounded-lg border border-outline-variant bg-surface-container-lowest text-xs font-semibold hover:bg-surface-container-low"
                        >
                          {showHint ? 'Hide Hints' : 'Show Hints'}
                        </button>
                        <button
                          type="button"
                          onClick={() => setShowWalkthrough((v) => !v)}
                          className="cv-tactile inline-flex items-center justify-center min-h-[40px] sm:min-h-[36px] px-3 py-1.5 rounded-lg border border-outline-variant bg-surface-container-lowest text-xs font-semibold hover:bg-surface-container-low"
                        >
                          {showWalkthrough ? 'Hide guided walkthrough' : 'Show guided walkthrough'}
                        </button>
                        <button
                          type="button"
                          onClick={() => setShowSolution((v) => !v)}
                          className="cv-tactile inline-flex items-center justify-center min-h-[40px] sm:min-h-[36px] px-3 py-1.5 rounded-lg bg-secondary-fixed text-on-secondary-fixed-variant text-xs font-semibold"
                        >
                          {showSolution ? 'Hide Reference Solution' : 'Reveal Reference Solution'}
                        </button>
                      </div>
                    </details>

                    {showHint && (
                      <ul className="p-3 rounded-lg bg-primary-fixed/30 border border-primary-fixed-dim text-xs space-y-1 list-disc list-inside">
                        {activeProblem.hints.map((h, i) => <li key={i}>{h}</li>)}
                      </ul>
                    )}

                    <AiHintAssistant
                      topicTitle={activeProblem.title}
                      problemStatement={activeProblem.statement}
                      starterCode={activeProblem.starterCode}
                      deterministicHints={activeProblem.hints}
                    />

                    {showWalkthrough && (
                      <div className="p-3 rounded-lg bg-surface-container-low border border-outline-variant text-xs space-y-1">
                        <div className="font-semibold text-on-surface">Guided walkthrough:</div>
                        {activeProblem.visualWalkthrough.map((w, i) => (
                          <div key={i} className="font-mono text-on-surface-variant">• {w}</div>
                        ))}
                      </div>
                    )}

                    {showSolution && (
                      <pre tabIndex={0} role="region" aria-label="Reference solution code" className="p-3 rounded-lg bg-inverse-surface text-inverse-on-surface font-mono text-xs overflow-x-auto">
                        <code>{activeProblem.referenceSolution}</code>
                      </pre>
                    )}

                    <label className="inline-flex items-center gap-2 text-xs text-on-surface-variant pt-1">
                      <input
                        type="checkbox"
                        checked={state.completedProblems.includes(activeProblem.id)}
                        onChange={() => toggleProblemComplete(activeProblem.id)}
                        className="h-4 w-4 rounded border-outline-variant text-primary-ink"
                      />
                      <span>Mark practice complete (self-reported)</span>
                    </label>
                  </div>
                </div>
              </div>
            )}

            <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="text-xs text-on-surface-variant">
                <strong className="text-on-surface">Objective:</strong> {lesson.objective}
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <Link
                  to={`/courses/${course.slug}`}
                  className="cv-tactile inline-flex items-center min-h-[36px] px-3.5 py-2 rounded-lg border border-outline-variant text-xs font-semibold hover:bg-surface-container-low"
                >
                  Course Syllabus
                </Link>
                {forceMobile && (
                  <Link
                    to={`/workspace?course=${course.slug}&lesson=${lesson.id}`}
                    className="cv-tactile inline-flex items-center min-h-[44px] sm:min-h-[36px] px-3.5 py-2 rounded-lg bg-primary-fixed text-on-primary-fixed-variant text-xs font-semibold hover:bg-primary-fixed-dim/60"
                  >
                    Desktop View
                  </Link>
                )}
              </div>
            </div>
          </section>
        </div>

        {/* Off-page Lesson Study Resources (Drawers & Study Guide Route) */}
        <section className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-outline-variant" aria-label="Lesson study resources">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setActiveDrawer('glossary')}
              className="inline-flex items-center gap-1.5 min-h-[44px] sm:min-h-[36px] px-3.5 rounded-lg border border-outline-variant bg-surface-container-lowest text-xs font-semibold text-on-surface hover:bg-surface-container-low"
            >
              <span aria-hidden="true" className="material-symbols-outlined text-[16px]">menu_book</span>
              Lesson Glossary
            </button>
            <button
              type="button"
              onClick={() => setActiveDrawer('notes')}
              className="inline-flex items-center gap-1.5 min-h-[44px] sm:min-h-[36px] px-3.5 rounded-lg border border-outline-variant bg-surface-container-lowest text-xs font-semibold text-on-surface hover:bg-surface-container-low"
            >
              <span aria-hidden="true" className="material-symbols-outlined text-[16px]">edit_note</span>
              My Study Notes
            </button>
            <Link
              to={`/study-guide/${course.slug}`}
              className="inline-flex items-center gap-1.5 min-h-[44px] sm:min-h-[36px] px-3.5 rounded-lg border border-outline-variant bg-surface-container-lowest text-xs font-semibold text-primary-ink hover:bg-surface-container-low"
            >
              <span aria-hidden="true" className="material-symbols-outlined text-[16px]">article</span>
              Track Study Guide →
            </Link>
          </div>
        </section>
      </main>
      <WorkspaceDrawers
        activeDrawer={activeDrawer}
        onClose={() => setActiveDrawer(null)}
        trackSlug={course.slug as GlossaryTrackSlug}
        lessonTitle={lesson.title}
        noteValue={state.lessonNotes?.[lesson.id] ?? ''}
        onNoteChange={(val) => saveLessonNote(lesson.id, val)}
      />
    </div>
  );
};
