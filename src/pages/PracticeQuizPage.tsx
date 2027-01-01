import React, { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { StudentSidebarLayout } from '../components/StudentSidebarLayout';
import { ProgressRing } from '../components/ProgressRing';
import { COURSES, QUIZ_QUESTIONS, type QuizQuestion } from '../data/catalog';
import { useAppState } from '../state/AppContext';

type ReviewFilter = 'all' | 'mistakes' | 'unanswered';

function getVisualizerForQuestion(q: QuizQuestion): string {
  const text = `${q.topic} ${q.prompt}`.toLowerCase();
  if (q.courseSlug === 'sql-postgresql') {
    if (text.includes('mvcc') || text.includes('isolation') || text.includes('b-tree') || text.includes('index') || text.includes('explain')) {
      return '/visualize/postgresql';
    }
    return '/visualize/sql-joins';
  }
  if (q.courseSlug === 'c-pointers') return '/visualize/c-pointers';
  if (q.courseSlug === 'dsa-nonlinear') return '/visualize/binary-trees-graph-traversal';
  if (q.courseSlug === 'dsa') {
    if (text.includes('sort') || text.includes('bubble')) return '/visualize/bubble-sort';
    return '/visualize/stack-queue-linked-list';
  }
  if (q.courseSlug === 'python') return '/visualize/python-tracing';
  return COURSES.find((c) => c.slug === q.courseSlug)?.visualizerRoute || '/visualize/python-tracing';
}

export const PracticeQuizPage: React.FC = () => {
  const { state, recordQuizAnswer, resetQuizAnswers } = useAppState();
  const [searchParams, setSearchParams] = useSearchParams();

  const moduleFilter = searchParams.get('module') || '';
  const originalCourse = searchParams.get('course');
  const requestedCourse = originalCourse === 'dsa' && moduleFilter === 'dsa-m3'
    ? 'dsa-nonlinear' : originalCourse;
  const moduleCourse = moduleFilter ? QUIZ_QUESTIONS.find(item => item.moduleId === moduleFilter)?.courseSlug : undefined;
  const courseFilter = requestedCourse && requestedCourse !== 'all' ? requestedCourse : moduleCourse || 'all';

  const [reviewFilter, setReviewFilter] = useState<ReviewFilter>('all');
  const [retriedIds, setRetriedIds] = useState<Record<string, boolean>>({});
  const [quizMode, setQuizMode] = useState<'practice' | 'sprint'>('practice');
  const [sprintLength, setSprintLength] = useState<5 | 10>(5);
  const [sprintPhase, setSprintPhase] = useState<'setup' | 'running' | 'done'>('setup');
  const [sprintQuestions, setSprintQuestions] = useState<QuizQuestion[]>([]);
  const [sprintIdx, setSprintIdx] = useState(0);
  const [sprintAnswers, setSprintAnswers] = useState<Record<string, { selected: number; correct: boolean }>>({});
  const [sprintSecondsLeft, setSprintSecondsLeft] = useState(180);
  const [sprintDuration, setSprintDuration] = useState(180);

  const filteredQuestions = useMemo(() => {
    return QUIZ_QUESTIONS.filter((q) => {
      if (courseFilter !== 'all' && q.courseSlug !== courseFilter) return false;
      if (moduleFilter && q.moduleId !== moduleFilter) return false;
      return true;
    });
  }, [courseFilter, moduleFilter]);

  const mistakeCount = useMemo(
    () => filteredQuestions.filter((q) => state.quizAnswers[q.id] && !state.quizAnswers[q.id].isCorrect).length,
    [filteredQuestions, state.quizAnswers]
  );
  const unansweredCount = useMemo(
    () => filteredQuestions.filter((q) => !state.quizAnswers[q.id]).length,
    [filteredQuestions, state.quizAnswers]
  );

  const activeList = useMemo(() => {
    if (reviewFilter === 'mistakes') {
      return filteredQuestions.filter((q) => state.quizAnswers[q.id] && !state.quizAnswers[q.id].isCorrect);
    }
    if (reviewFilter === 'unanswered') {
      return filteredQuestions.filter((q) => !state.quizAnswers[q.id]);
    }
    return filteredQuestions;
  }, [filteredQuestions, reviewFilter, state.quizAnswers]);

  const [currentIdx, setCurrentIdx] = useState(0);
  const [pendingChoice, setPendingChoice] = useState<number | null>(null);

  useEffect(() => {
    setCurrentIdx(0);
    setPendingChoice(null);
  }, [courseFilter, moduleFilter, reviewFilter]);

  useEffect(() => {
    const handleOptionShortcut = (event: KeyboardEvent) => {
      const target = event.target;
      if (target instanceof HTMLElement && target.closest('input, textarea, select')) return;
      if (!/^[1-4]$/.test(event.key)) return;

      const question = activeList[Math.min(currentIdx, activeList.length - 1)];
      if (!question || (state.quizAnswers[question.id] && !retriedIds[question.id])) return;

      const optionIndex = Number(event.key) - 1;
      if (optionIndex >= question.options.length) return;

      event.preventDefault();
      setPendingChoice(optionIndex);
    };

    window.addEventListener('keydown', handleOptionShortcut);
    return () => window.removeEventListener('keydown', handleOptionShortcut);
  }, [activeList, currentIdx, state.quizAnswers, retriedIds]);

  useEffect(() => {
    if (quizMode !== 'sprint' || sprintPhase !== 'running') return;
    const timer = window.setInterval(() => {
      setSprintSecondsLeft((prev) => {
        if (prev <= 1) {
          setSprintPhase('done');
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [quizMode, sprintPhase]);

  const startSprint = (pool?: QuizQuestion[]) => {
    const source = pool && pool.length > 0 ? pool : filteredQuestions;
    const count = Math.min(pool ? pool.length : sprintLength, source.length);
    const chosen = source.slice(0, count);
    const totalSec = count <= 5 ? 180 : 360;
    setSprintQuestions(chosen);
    setSprintIdx(0);
    setSprintAnswers({});
    setSprintDuration(totalSec);
    setSprintSecondsLeft(totalSec);
    setSprintPhase('running');
  };

  if (!filteredQuestions.length) {
    const course = COURSES.find(item => item.slug === courseFilter);
    return (
      <StudentSidebarLayout>
        <div className="max-w-5xl mx-auto px-4 py-8 space-y-4">
          <h1 className="font-headline-md text-headline-md">No matching practice questions</h1>
          <p role="status">This course and module combination has no quiz. Choose a different set to practice.</p>
          <div className="flex flex-wrap gap-4">
            {course && moduleFilter && QUIZ_QUESTIONS.some(item => item.courseSlug === course.slug) &&
              <Link className="underline" to={'/practice?course=' + course.slug}>Practice {course.title}</Link>}
            <Link className="underline" to="/practice">Browse all questions</Link>
          </div>
        </div>
      </StudentSidebarLayout>
    );
  }

  const answeredCount = filteredQuestions.filter((item) => Boolean(state.quizAnswers[item.id])).length;
  const correctCount = filteredQuestions.filter((item) => state.quizAnswers[item.id]?.isCorrect).length;

  const safeIdx = activeList.length > 0 ? Math.min(currentIdx, activeList.length - 1) : 0;
  const q = activeList[safeIdx];
  const rawRecorded = q ? state.quizAnswers[q.id] : undefined;
  const recorded = q && !retriedIds[q.id] ? rawRecorded : undefined;
  const selected = recorded ? recorded.selectedIndex : pendingChoice;

  const handleCheck = () => {
    if (!q || pendingChoice === null) return;
    setRetriedIds((prev) => {
      if (!prev[q.id]) return prev;
      const next = { ...prev };
      delete next[q.id];
      return next;
    });
    recordQuizAnswer(q.id, pendingChoice, pendingChoice === q.correctIndex);
  };

  const handleRetryQuestion = () => {
    if (!q) return;
    setRetriedIds((prev) => ({ ...prev, [q.id]: true }));
    setPendingChoice(null);
  };

  const handleSelectQuestion = (idx: number) => {
    setCurrentIdx(idx);
    setPendingChoice(null);
  };

  const handleCourseChange = (slug: string) => {
    if (slug === 'all') {
      setSearchParams({});
    } else {
      setSearchParams({ course: slug });
    }
  };

  return (
    <StudentSidebarLayout>
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6 animate-fade-slide-in">
        <header className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <span className="text-label-caps font-label-caps text-primary-ink uppercase">
              Practice &amp; Checkpoints
            </span>
            <h1 className="font-display-lg-mobile sm:font-display-lg text-display-lg-mobile sm:text-display-lg text-on-surface mt-1">
              Practice Quiz
            </h1>
            <p className="text-sm text-on-surface-variant mt-1">
              Course-aligned tracing and concept checks with immediate explanations.
            </p>
          </div>
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2.5 px-3.5 py-2 rounded-xl bg-surface-container-lowest border border-outline-variant depth-card">
              <ProgressRing
                percent={answeredCount > 0 ? Math.round((correctCount / answeredCount) * 100) : 0}
                size={40}
                strokeWidth={4}
              />
              <div className="text-xs leading-tight">
                <div className="font-bold text-on-surface tabular-nums">
                  {answeredCount > 0 ? `${correctCount} / ${answeredCount} correct` : 'Not started'}
                </div>
                <div className="text-[11px] text-on-surface-variant">{answeredCount} of {filteredQuestions.length} answered</div>
              </div>
            </div>
            <button
              type="button"
              onClick={() => {
                resetQuizAnswers();
                setRetriedIds({});
                setPendingChoice(null);
                setCurrentIdx(0);
              }}
              className="cv-tactile inline-flex items-center min-h-[40px] sm:min-h-[36px] px-3 py-2 rounded-lg border border-outline-variant bg-surface-container-lowest text-xs font-semibold text-on-surface-variant hover:bg-surface-container-low"
            >
              Reset Quiz
            </button>
          </div>
        </header>

        {/* Mode Toggle: Practice vs Timed Sprint */}
        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex rounded-lg border border-outline-variant bg-surface-container-low p-0.5">
            <button
              type="button"
              aria-pressed={quizMode === 'practice'}
              onClick={() => setQuizMode('practice')}
              className={`cv-tactile inline-flex items-center justify-center min-h-[40px] sm:min-h-[36px] px-3 py-1.5 rounded-md text-xs font-semibold transition-colors ${
                quizMode === 'practice' ? 'bg-surface-container-lowest text-primary-ink shadow-sm' : 'text-on-surface-variant'
              }`}
            >
              Practice Mode
            </button>
            <button
              type="button"
              aria-pressed={quizMode === 'sprint'}
              onClick={() => setQuizMode('sprint')}
              className={`cv-tactile inline-flex items-center justify-center min-h-[40px] sm:min-h-[36px] px-3 py-1.5 rounded-md text-xs font-semibold transition-colors ${
                quizMode === 'sprint' ? 'bg-surface-container-lowest text-primary-ink shadow-sm' : 'text-on-surface-variant'
              }`}
            >
              Timed Sprint
            </button>
          </div>
        </div>

        {quizMode === 'sprint' ? (
          <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-6 space-y-5 depth-card">
            {sprintPhase === 'setup' && (
              <div className="space-y-4">
                <div>
                  <h2 className="text-lg font-bold text-on-surface">Timed Interview Sprint</h2>
                  <p className="text-sm text-on-surface-variant mt-1">
                    Answer a rapid countdown set from the active track filter and get a weak-topic breakdown.
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    aria-pressed={sprintLength === 5}
                    onClick={() => setSprintLength(5)}
                    className={`cv-tactile inline-flex items-center justify-center min-h-[40px] sm:min-h-[36px] px-3.5 py-2 rounded-lg border text-xs font-semibold ${
                      sprintLength === 5 ? 'bg-primary-fixed text-primary-ink border-primary' : 'bg-surface-container-low border-outline-variant text-on-surface'
                    }`}
                  >
                    5 Questions · 3 min
                  </button>
                  <button
                    type="button"
                    aria-pressed={sprintLength === 10}
                    onClick={() => setSprintLength(10)}
                    className={`cv-tactile inline-flex items-center justify-center min-h-[40px] sm:min-h-[36px] px-3.5 py-2 rounded-lg border text-xs font-semibold ${
                      sprintLength === 10 ? 'bg-primary-fixed text-primary-ink border-primary' : 'bg-surface-container-low border-outline-variant text-on-surface'
                    }`}
                  >
                    10 Questions · 6 min
                  </button>
                </div>
                <button
                  type="button"
                  onClick={() => startSprint()}
                  className="px-5 py-2.5 rounded-lg bg-primary-container text-on-primary text-sm font-semibold hover:bg-primary"
                >
                  Start Sprint
                </button>
              </div>
            )}

            {sprintPhase === 'running' && sprintQuestions[sprintIdx] && (() => {
              const sq = sprintQuestions[sprintIdx];
              const mins = Math.floor(sprintSecondsLeft / 60);
              const secs = String(sprintSecondsLeft % 60).padStart(2, '0');
              return (
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-outline-variant pb-3">
                    <span className="text-xs font-semibold text-on-surface-variant tabular-nums">
                      Sprint Question {sprintIdx + 1} of {sprintQuestions.length}
                    </span>
                    <span className="px-2.5 py-1 rounded-full bg-primary-fixed text-primary-ink font-mono text-xs font-bold tabular-nums">
                      {mins}:{secs}
                    </span>
                  </div>
                  <h2 className="text-base font-semibold text-on-surface">{sq.prompt}</h2>
                  {sq.codeSnippet && (
                    <pre className="p-3 rounded-lg bg-surface-container-low border border-outline-variant text-xs font-mono overflow-x-auto text-on-surface">
                      {sq.codeSnippet}
                    </pre>
                  )}
                  <div className="grid grid-cols-1 gap-2">
                    {sq.options.map((opt, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => {
                          const correct = idx === sq.correctIndex;
                          setSprintAnswers((prev) => ({ ...prev, [sq.id]: { selected: idx, correct } }));
                          recordQuizAnswer(sq.id, idx, correct);
                          if (sprintIdx + 1 < sprintQuestions.length) {
                            setSprintIdx((i) => i + 1);
                          } else {
                            setSprintPhase('done');
                          }
                        }}
                        className="w-full text-left px-4 py-3 rounded-lg border border-outline-variant bg-surface-container-low hover:bg-surface-container text-sm text-on-surface transition-colors"
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                </div>
              );
            })()}

            {sprintPhase === 'done' && (() => {
              const total = sprintQuestions.length || 1;
              const score = sprintQuestions.filter((sq) => sprintAnswers[sq.id]?.correct).length;
              const pct = Math.round((score / total) * 100);
              const elapsed = Math.max(0, sprintDuration - sprintSecondsLeft);
              const missed = sprintQuestions.filter((sq) => !sprintAnswers[sq.id]?.correct);
              const weakTopics = [...new Set(missed.map((m) => m.topic))];
              return (
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <h2 className="text-lg font-bold text-on-surface">Interview Readiness Summary</h2>
                      <p className="text-xs text-on-surface-variant mt-0.5 tabular-nums">
                        Score: {score} / {total} ({pct}%) · Time taken: {elapsed}s
                      </p>
                    </div>
                    <span className="px-3 py-1 rounded-full bg-primary-fixed text-primary-ink font-mono text-sm font-bold tabular-nums">
                      {pct}%
                    </span>
                  </div>
                  {weakTopics.length > 0 && (
                    <div className="rounded-lg border border-outline-variant bg-surface-container-low p-3 space-y-2">
                      <div className="text-xs font-semibold text-on-surface">Weakest Topics to Review</div>
                      <ul className="space-y-1 text-xs">
                        {missed.slice(0, 4).map((m) => (
                          <li key={m.id} className="flex flex-wrap items-center justify-between gap-2">
                            <span className="text-on-surface-variant">{m.topic}</span>
                            <Link to={getVisualizerForQuestion(m)} className="text-primary-ink font-semibold underline">
                              Review in Visualizer →
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                  <div className="flex flex-wrap items-center gap-2">
                    {missed.length > 0 && (
                      <button
                        type="button"
                        onClick={() => startSprint(missed)}
                        className="cv-tactile inline-flex items-center justify-center min-h-[40px] sm:min-h-[36px] px-4 py-2 rounded-lg bg-primary-container text-on-primary text-xs font-semibold hover:bg-primary"
                      >
                        Retry Missed Questions ({missed.length})
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => setSprintPhase('setup')}
                      className="cv-tactile inline-flex items-center justify-center min-h-[40px] sm:min-h-[36px] px-4 py-2 rounded-lg border border-outline-variant bg-surface-container-lowest text-xs font-semibold text-on-surface hover:bg-surface-container"
                    >
                      New Sprint
                    </button>
                  </div>
                </div>
              );
            })()}
          </div>
        ) : (
        <>
        {/* Course Filter Tabs */}
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            aria-pressed={courseFilter === 'all'}
            onClick={() => handleCourseChange('all')}
            className={`cv-tactile inline-flex items-center justify-center min-h-[40px] sm:min-h-[36px] px-3 py-1.5 rounded-full text-xs font-semibold transition-colors ${
              courseFilter === 'all'
                ? 'bg-primary-container text-on-primary'
                : 'bg-surface-container-low text-on-surface-variant hover:bg-surface-container'
            }`}
          >
            All Courses ({QUIZ_QUESTIONS.length})
          </button>
          {COURSES.map((c) => {
            const count = QUIZ_QUESTIONS.filter((item) => item.courseSlug === c.slug).length;
            return (
              <button
                key={c.slug}
                type="button"
                aria-pressed={courseFilter === c.slug}
                onClick={() => handleCourseChange(c.slug)}
                className={`cv-tactile inline-flex items-center justify-center min-h-[40px] sm:min-h-[36px] px-3 py-1.5 rounded-full text-xs font-semibold transition-colors ${
                  courseFilter === c.slug
                    ? 'bg-primary-container text-on-primary'
                    : 'bg-surface-container-low text-on-surface-variant hover:bg-surface-container'
                }`}
              >
                {c.title} ({count})
              </button>
            );
          })}
        </div>

        {/* Review Mode Filter Pills */}
        <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Review mode filter">
          {(
            [
              ['all', `All (${filteredQuestions.length})`],
              ['mistakes', `Mistakes (${mistakeCount})`],
              ['unanswered', `Unanswered (${unansweredCount})`],
            ] as const
          ).map(([id, label]) => (
            <button
              key={id}
              type="button"
              aria-pressed={reviewFilter === id}
              onClick={() => setReviewFilter(id)}
              className={`cv-tactile inline-flex items-center justify-center min-h-[40px] sm:min-h-[36px] px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors ${
                reviewFilter === id
                  ? 'bg-secondary-fixed text-on-secondary-fixed-variant border-secondary/40'
                  : 'bg-surface-container-lowest text-on-surface-variant border-outline-variant hover:bg-surface-container-low'
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        {activeList.length === 0 ? (
          <div className="max-w-[720px] mx-auto bg-surface-container-lowest border border-outline-variant rounded-xl p-8 text-center space-y-3 depth-card">
            <p className="text-sm text-on-surface font-semibold">
              {reviewFilter === 'mistakes'
                ? 'No incorrect answers in this set.'
                : 'All questions in this set have been answered.'}
            </p>
            <button
              type="button"
              onClick={() => setReviewFilter('all')}
              className="cv-tactile inline-flex items-center justify-center min-h-[40px] sm:min-h-[36px] px-4 py-2 rounded-lg bg-primary-container text-on-primary text-xs font-semibold hover:bg-primary"
            >
              Show all questions
            </button>
          </div>
        ) : q && (
          <>
            {/* Question Pills */}
            <div className="flex flex-wrap gap-2">
              {activeList.map((item, idx) => {
                const ans = state.quizAnswers[item.id];
                const active = idx === safeIdx;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleSelectQuestion(idx)}
                    className={`cv-tactile inline-flex items-center justify-center min-h-[40px] sm:min-h-[36px] px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors ${
                      active
                        ? 'bg-primary-container text-on-primary border-primary-container'
                        : ans
                        ? ans.isCorrect
                          ? 'bg-emerald-50 text-emerald-800 border-emerald-300'
                          : 'bg-error-container text-on-error-container border-error/40'
                        : 'bg-surface-container-lowest text-on-surface-variant border-outline-variant hover:bg-surface-container-low'
                    }`}
                  >
                    Q{idx + 1}: {item.topic}
                  </button>
                );
              })}
            </div>

            {/* Question Card */}
            <div key={q.id} className="cv-panel-swap max-w-[640px] mx-auto bg-surface-container-lowest border border-outline-variant rounded-xl p-6 space-y-5 depth-card">
              <div className="flex items-center justify-between gap-3">
                <span className="px-2.5 py-0.5 rounded-full bg-secondary-fixed text-on-secondary-fixed-variant text-xs font-semibold">
                  {q.topic}
                </span>
                <span className="text-xs font-mono text-on-surface-variant tabular-nums">
                  Question {safeIdx + 1} of {activeList.length}
                </span>
              </div>

              <h2 className="font-title-sm text-title-sm text-on-surface">{q.prompt}</h2>

              <div className="viz-grid-bg p-3 rounded-xl border border-outline-variant/70">
                <pre tabIndex={0} role="region" aria-label="Quiz code snippet" className="p-3.5 rounded-lg bg-surface-container-lowest border border-outline-variant/80 font-code-base text-code-base text-on-surface overflow-x-auto">
                  <code>{q.codeSnippet}</code>
                </pre>
              </div>

              <div className="space-y-2.5" role="radiogroup" aria-label="Answer options">
                {q.options.map((opt, idx) => {
                  const isSelected = selected === idx;
                  const isCorrectOption = idx === q.correctIndex;
                  const letter = String.fromCharCode(65 + idx);
                  let style = 'border-outline-variant bg-surface-container-lowest hover:bg-surface-container-low';
                  if (recorded) {
                    if (isCorrectOption) {
                      style = 'border-emerald-600 bg-emerald-50 text-emerald-900 font-semibold';
                    } else if (isSelected && !recorded.isCorrect) {
                      style = 'border-error bg-error-container text-on-error-container';
                    }
                  } else if (isSelected) {
                    style = 'border-primary bg-primary-fixed/50 text-on-primary-fixed font-medium';
                  }

                  return (
                    <button
                      key={idx}
                      type="button"
                      role="radio"
                      aria-checked={isSelected}
                      disabled={Boolean(recorded)}
                      onClick={() => setPendingChoice(idx)}
                      className={`w-full text-left px-4 py-3 rounded-lg border text-sm transition-[transform,background-color,border-color,color,opacity] duration-150 flex items-center justify-between gap-3 active:scale-[0.97] ${style}`}
                    >
                      <span className="flex items-center gap-3">
                        <span className="w-6 h-6 rounded-md bg-surface-container-low border border-outline-variant font-mono text-xs font-semibold flex items-center justify-center shrink-0">
                          {letter}
                        </span>
                        <span>{opt}</span>
                      </span>
                      {recorded && isCorrectOption && (
                        <span aria-hidden="true" className="cv-pop-in material-symbols-outlined text-[18px] text-emerald-700 shrink-0">check_circle</span>
                      )}
                      {recorded && isSelected && !isCorrectOption && (
                        <span aria-hidden="true" className="material-symbols-outlined text-[18px] text-error shrink-0">cancel</span>
                      )}
                    </button>
                  );
                })}
              </div>

              {recorded && (
                <div
                  className={`cv-panel-swap p-4 rounded-lg border text-sm space-y-2 ${
                    recorded.isCorrect
                      ? 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-200 dark:border-emerald-700 text-emerald-900 dark:text-emerald-200'
                      : 'bg-amber-50 dark:bg-amber-950/40 border-amber-200 dark:border-amber-700 text-amber-900 dark:text-amber-200'
                  }`}
                >
                  <div>
                    <p className="font-semibold mb-1">
                      {recorded.isCorrect ? 'Correct!' : 'Not quite — here is why:'}
                    </p>
                    <p>{q.explanation}</p>
                    {(/rebinding|moves label/i.test(q.explanation) || /b\.append\(3\)/i.test(q.codeSnippet)) && (
                      <div className="mt-2.5 p-2.5 rounded-lg border border-outline-variant bg-surface-container-lowest font-mono text-xs text-on-surface">
                        <div className="font-sans text-[11px] font-semibold text-on-surface-variant mb-1">
                          Reference diagram: Mutation vs. Rebinding
                        </div>
                        <div>a ─▶ [1, 2, 3] ◀─ b  (b.append(3) mutates shared object)</div>
                        <div>b ─▶ [9, 10]           (b = [9, 10] moves only label b)</div>
                      </div>
                    )}
                  </div>
                  <div className="pt-1 flex flex-wrap items-center gap-3">
                    <Link
                      to={getVisualizerForQuestion(q)}
                      className="inline-flex items-center min-h-[40px] sm:min-h-[36px] text-xs font-semibold text-primary-ink underline hover:opacity-80"
                    >
                      Explore in Visualizer →
                    </Link>
                  </div>
                </div>
              )}

              <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-outline-variant/60">
                <button
                  type="button"
                  disabled={safeIdx === 0}
                  onClick={() => handleSelectQuestion(safeIdx - 1)}
                  className="cv-tactile inline-flex items-center justify-center min-h-[40px] sm:min-h-[36px] px-4 py-2 rounded-lg border border-outline-variant text-sm font-medium text-on-surface disabled:opacity-40 hover:bg-surface-container-low"
                >
                  Previous
                </button>
                <div className="flex flex-wrap items-center gap-2">
                  {recorded ? (
                    <button
                      type="button"
                      onClick={handleRetryQuestion}
                      className="cv-tactile inline-flex items-center justify-center min-h-[40px] sm:min-h-[36px] px-4 py-2 rounded-lg border border-outline-variant bg-surface-container-lowest text-sm font-semibold text-on-surface hover:bg-surface-container-low"
                    >
                      Try Again
                    </button>
                  ) : (
                    <>
                      {pendingChoice !== null && (
                        <span className="text-xs font-medium text-primary-ink">
                          Selected — click Check Answer to see feedback
                        </span>
                      )}
                      <button
                        type="button"
                        disabled={pendingChoice === null}
                        onClick={handleCheck}
                        className="cv-tactile inline-flex items-center justify-center min-h-[40px] sm:min-h-[36px] px-5 py-2 rounded-lg bg-primary-container text-on-primary text-sm font-semibold disabled:opacity-40 hover:bg-primary transition-colors"
                      >
                        Check Answer
                      </button>
                    </>
                  )}
                  {safeIdx < activeList.length - 1 ? (
                    <button
                      type="button"
                      onClick={() => handleSelectQuestion(safeIdx + 1)}
                      className="cv-tactile inline-flex items-center justify-center min-h-[40px] sm:min-h-[36px] px-4 py-2 rounded-lg bg-surface-container-low border border-outline-variant text-sm font-semibold text-on-surface hover:bg-surface-container"
                    >
                      Next Question →
                    </button>
                  ) : (
                    <Link
                      to="/profile"
                      className="cv-tactile inline-flex items-center justify-center min-h-[40px] sm:min-h-[36px] px-4 py-2 rounded-lg bg-secondary-ink text-on-secondary text-sm font-semibold"
                    >
                      View Progress
                    </Link>
                  )}
                </div>
              </div>
            </div>
          </>
        )}
        </>
        )}
      </div>
    </StudentSidebarLayout>
  );
};
