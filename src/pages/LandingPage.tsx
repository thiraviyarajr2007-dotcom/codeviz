import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { PublicNavbar } from '../components/PublicNavbar';
import { BrandLogo } from '../components/BrandLogo';
import { TopicVisual } from '../components/TopicVisual';
import { COURSES, VISUALIZER_LINKS, getCourseStats } from '../data/catalog';

interface HeroStep {
  line: number;
  low: number;
  mid: number;
  high: number;
  found: boolean;
  note: string;
}

const HERO_ARRAY = [2, 5, 8, 12, 16, 23, 38, 56, 72, 91];

const HERO_STEPS: HeroStep[] = [
  {
    line: 4,
    low: 0,
    mid: 4,
    high: 9,
    found: false,
    note: 'mid = (0 + 9) // 2 = 4 → arr[4] = 16.',
  },
  {
    line: 8,
    low: 5,
    mid: 4,
    high: 9,
    found: false,
    note: '16 < 23 → discard left half, set low = 5.',
  },
  {
    line: 4,
    low: 5,
    mid: 7,
    high: 9,
    found: false,
    note: 'mid = (5 + 9) // 2 = 7 → arr[7] = 56 (> 23).',
  },
  {
    line: 6,
    low: 5,
    mid: 5,
    high: 6,
    found: true,
    note: '56 is too large, so high moves to 6. The next midpoint is 5, where the search finds 23.',
  },
];

export const LandingPage: React.FC = () => {
  const [stepIdx, setStepIdx] = useState(0);
  const [playing, setPlaying] = useState(false);

  const step = HERO_STEPS[stepIdx];

  useEffect(() => {
    if (!playing) return;
    const timer = window.setInterval(() => {
      setStepIdx((prev) => {
        if (prev >= HERO_STEPS.length - 1) {
          setPlaying(false);
          return prev;
        }
        return prev + 1;
      });
    }, 1400);
    return () => window.clearInterval(timer);
  }, [playing]);

  const codeLines = [
    { num: 1, text: 'def binary_search(arr, target):' },
    { num: 2, text: '  low, high = 0, len(arr) - 1' },
    { num: 3, text: '  while low <= high:' },
    { num: 4, text: '    mid = (low + high) // 2' },
    { num: 5, text: '    if arr[mid] == target:' },
    { num: 6, text: '      return mid' },
    { num: 7, text: '    elif arr[mid] < target:' },
    { num: 8, text: '      low = mid + 1' },
    { num: 9, text: '    else: high = mid - 1' },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-background text-on-background">
      <PublicNavbar />

      <main className="flex-1">
        {/* Asymmetric Visual-First Hero */}
        <section className="pt-10 pb-16 md:pt-16 md:pb-20 px-4 sm:px-6 animate-fade-slide-in">
          <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-5 space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary-fixed text-on-primary-fixed-variant text-label-caps font-label-caps border border-primary-fixed-dim/60">
                <span aria-hidden="true" className="material-symbols-outlined text-[14px]">bolt</span>
                <span>{COURSES.length} free courses • {VISUALIZER_LINKS.length - 1} visual labs</span>
              </div>

              <h1 className="font-display-lg-mobile text-display-lg-mobile md:text-[44px] md:leading-[50px] md:tracking-[-0.025em] font-bold text-on-surface">
                Read the code.{' '}
                <span className="text-primary-ink">See what changes.</span>
              </h1>

              <p className="text-base leading-relaxed text-on-surface-variant max-w-lg">
                Move through a worked example one line at a time. Watch a value change, follow a pointer, or discover which rows survive a join.
              </p>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                <Link
                  to="/courses"
                  className="px-6 py-3 rounded-lg bg-primary-container text-on-primary text-sm font-semibold shadow-sm hover:bg-primary active:scale-[0.97] transition-transform duration-100 flex items-center justify-center gap-2"
                >
                  <span>Start Learning Free</span>
                  <span aria-hidden="true" className="material-symbols-outlined text-[18px]">arrow_forward</span>
                </Link>
                <Link
                  to="/workspace"
                  className="px-5 py-3 rounded-lg bg-surface-container-lowest border border-outline-variant text-on-surface text-sm font-semibold hover:bg-surface-container-low active:scale-[0.97] transition-transform duration-100 flex items-center justify-center gap-2"
                >
                  <span aria-hidden="true" className="material-symbols-outlined text-[18px] text-secondary-ink">view_sidebar</span>
                  <span>Open Workspace</span>
                </Link>
              </div>

            </div>

            {/* 3D-Layered Interactive Binary Search Stage */}
            <div className="lg:col-span-7 min-w-0 hero-perspective">
              <div className="bg-surface-container-lowest border border-outline-variant rounded-xl overflow-hidden hero-stage" id="preview">
                <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 bg-surface-container-low border-b border-outline-variant">
                  <div className="flex items-center gap-2.5">
                    <span className="px-2.5 py-1 rounded-lg bg-primary-fixed text-on-primary-fixed-variant font-mono text-xs font-semibold">
                      binary_search.py
                    </span>
                    <span className="text-xs font-semibold text-primary-ink tabular-nums">
                      <span className="block text-on-surface-variant">Curated simulation</span>Step {stepIdx + 1} of {HERO_STEPS.length}
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => {
                        setPlaying(false);
                        setStepIdx((s) => Math.max(0, s - 1));
                      }}
                      disabled={stepIdx === 0}
                      aria-label="Previous Step"
                      className="p-1.5 rounded-lg bg-surface-container-lowest border border-outline-variant text-on-surface hover:bg-surface-container disabled:opacity-40 active:scale-[0.97] transition-transform duration-100"
                    >
                      <span aria-hidden="true" className="material-symbols-outlined text-[18px]">skip_previous</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        if (stepIdx >= HERO_STEPS.length - 1) setStepIdx(0);
                        setPlaying((p) => !p);
                      }}
                      className="min-w-[88px] justify-center px-3 py-1.5 rounded-lg bg-primary-container text-on-primary text-xs font-semibold shadow-sm hover:bg-primary active:scale-[0.97] transition-transform duration-100 flex items-center gap-1"
                    >
                      <span aria-hidden="true" className="material-symbols-outlined text-[16px]">
                        {playing ? 'pause' : 'play_arrow'}
                      </span>
                      <span>{playing ? 'Pause' : 'Play'}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setPlaying(false);
                        setStepIdx((s) => Math.min(HERO_STEPS.length - 1, s + 1));
                      }}
                      disabled={stepIdx === HERO_STEPS.length - 1}
                      aria-label="Next Step"
                      className="p-1.5 rounded-lg bg-surface-container-lowest border border-outline-variant text-on-surface hover:bg-surface-container disabled:opacity-40 active:scale-[0.97] transition-transform duration-100"
                    >
                      <span aria-hidden="true" className="material-symbols-outlined text-[18px]">skip_next</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setPlaying(false);
                        setStepIdx(0);
                      }}
                      aria-label="Reset"
                      className="p-1.5 rounded-lg bg-surface-container-lowest border border-outline-variant text-on-surface-variant hover:bg-surface-container active:scale-[0.97] transition-transform duration-100"
                    >
                      <span aria-hidden="true" className="material-symbols-outlined text-[18px]">replay</span>
                    </button>
                  </div>
                </div>

                {/* Compact Synchronized Code + Array Canvas */}
                <div className="p-4 sm:p-5 space-y-4 viz-grid-bg">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className="px-2.5 py-0.5 rounded-full bg-primary-fixed text-on-primary-fixed-variant font-mono text-xs font-semibold">
                        target = 23
                      </span>
                      <span className="px-2.5 py-0.5 rounded-full bg-surface-container-lowest border border-outline-variant font-mono text-xs tabular-nums">
                        low = {step.low}
                      </span>
                      <span className="px-2.5 py-0.5 rounded-full bg-secondary-fixed text-on-secondary-fixed-variant font-mono text-xs font-semibold tabular-nums">
                        mid = {step.mid}
                      </span>
                      <span className="px-2.5 py-0.5 rounded-full bg-surface-container-lowest border border-outline-variant font-mono text-xs tabular-nums">
                        high = {step.high}
                      </span>
                    </div>

                    <div className="flex items-center gap-1" role="group" aria-label="Jump to hero trace step">
                      {HERO_STEPS.map((_, idx) => (
                        <button
                          key={idx}
                          type="button"
                          onClick={() => {
                            setPlaying(false);
                            setStepIdx(idx);
                          }}
                          aria-label={`Jump to step ${idx + 1}`}
                          className={`px-2 py-0.5 rounded text-[11px] font-mono font-semibold transition-colors active:scale-[0.97] ${
                            idx === stepIdx
                              ? 'bg-primary-container text-on-primary shadow-sm'
                              : 'bg-surface-container-lowest border border-outline-variant text-on-surface-variant hover:bg-surface-container-low'
                          }`}
                        >
                          S{idx + 1}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="grid grid-cols-5 sm:grid-cols-10 gap-2">
                    {HERO_ARRAY.map((val, idx) => {
                      const inRange = idx >= step.low && idx <= step.high;
                      const isMid = idx === step.mid;
                      const isMatch = isMid && step.found;
                      const labels = [
                        idx === step.low ? 'L' : '',
                        isMid ? 'M' : '',
                        idx === step.high ? 'H' : '',
                      ]
                        .filter(Boolean)
                        .join('/');

                      return (
                        <div
                          key={idx}
                          className={`flex flex-col items-center justify-center py-2 px-1 rounded-lg border transition-all duration-200 ${
                            isMatch
                              ? 'bg-emerald-50 border-emerald-600 text-emerald-900 font-semibold depth-cell-active'
                              : isMid
                              ? 'bg-secondary-fixed border-secondary text-on-secondary-fixed-variant font-semibold depth-cell-active'
                              : inRange
                              ? 'bg-surface-container-lowest border-outline-variant text-on-surface depth-cell'
                              : 'bg-surface-container-low border-outline-variant/40 text-on-surface-variant opacity-45'
                          }`}
                        >
                          <span className="font-mono text-xs sm:text-sm font-semibold tabular-nums">{val}</span>
                          <span className="font-mono text-[10px] opacity-75 tabular-nums">[{idx}]</span>
                          <span className="text-[10px] font-bold text-primary-ink h-3.5">{labels}</span>
                        </div>
                      );
                    })}
                  </div>

                  <pre className="font-code-base text-xs leading-relaxed overflow-x-auto bg-inverse-surface text-inverse-on-surface p-3 rounded-lg border border-outline-variant/60">
                    <code className="block space-y-0.5 min-w-max">
                      {codeLines.map((cl) => {
                        const active = cl.num === step.line;
                        return (
                          <div
                            key={cl.num}
                            className={`px-2 py-0.5 rounded ${
                              active
                                ? 'bg-primary-fixed text-on-primary-fixed font-semibold border-l-2 border-primary'
                                : 'text-inverse-on-surface'
                            }`}
                          >
                            <span className="select-none mr-3 tabular-nums opacity-75">{cl.num}</span>
                            <span>{cl.text}</span>
                          </div>
                        );
                      })}
                    </code>
                  </pre>

                  <div className="p-3 rounded-lg bg-primary-fixed/35 border border-primary-fixed-dim text-xs text-on-primary-fixed flex items-center gap-2">
                    <span aria-hidden="true" className="material-symbols-outlined text-[16px] text-primary-ink shrink-0">info</span>
                    <span role="status">{step.note}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Visual Course Showcase */}
        <section className="py-14 px-4 sm:px-6 bg-surface-container-lowest border-y border-outline-variant" id="tracks">
          <div className="max-w-7xl mx-auto space-y-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <span className="text-label-caps font-label-caps text-primary-ink uppercase">Visual Curriculum</span>
                <h2 className="font-headline-md text-headline-md text-on-surface mt-1">
                  {COURSES.length} free courses
                </h2>
              </div>
              <Link
                to="/courses"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary-ink hover:underline"
              >
                <span>View Full Catalog</span>
                <span aria-hidden="true" className="material-symbols-outlined text-[18px]">arrow_forward</span>
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {COURSES.map((course) => {
                const stats = getCourseStats(course, []);
                return (
                  <article
                    key={course.slug}
                    className="p-5 rounded-xl bg-surface-container-lowest border border-outline-variant hover:border-primary/50 flex flex-col justify-between gap-4 depth-card"
                  >
                    <div className="space-y-3">
                      <TopicVisual slug={course.slug} />
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <div className="text-xs font-semibold text-primary-ink uppercase">
                            {course.category} • {course.level}
                          </div>
                          <h3 className="font-title-sm text-title-sm text-on-surface">{course.title}</h3>
                        </div>
                        <span className="px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-800 text-[11px] font-semibold shrink-0">
                          Free
                        </span>
                      </div>
                      <p className="text-xs sm:text-sm text-on-surface-variant">{course.subtitle}</p>
                    </div>

                    <div className="pt-3 border-t border-outline-variant/70 flex flex-wrap items-center justify-between gap-2 text-xs text-on-surface-variant">
                      <span className="tabular-nums font-medium">
                        {stats.moduleCount} modules • {stats.completableLessons} lessons
                        {stats.problemCount > 0 ? ` • ${stats.problemCount} problems` : ''}
                      </span>
                      <div className="flex items-center gap-3">
                        <Link to={course.visualizerRoute} className="text-secondary-ink font-semibold hover:underline">
                          Visualizer
                        </Link>
                        <Link to={`/courses/${course.slug}`} className="text-primary-ink font-semibold hover:underline inline-flex items-center gap-0.5">
                          Open <span aria-hidden="true" className="material-symbols-outlined text-[16px]">chevron_right</span>
                        </Link>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* All 7 Concept Visualizers + Workspace */}
        <section className="py-14 px-4 sm:px-6" id="internships">
          <div className="max-w-7xl mx-auto space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <span className="text-label-caps font-label-caps text-secondary-ink uppercase">Interactive Lab Suite</span>
                <h2 className="font-headline-md text-headline-md text-on-surface mt-1">
                  All {VISUALIZER_LINKS.length - 1} Concept Visualizers &amp; Workspace
                </h2>
              </div>
              <div className="flex flex-wrap gap-2">
                <Link
                  to="/practice"
                  className="px-4 py-2 rounded-lg bg-surface-container-lowest border border-outline-variant text-xs font-semibold text-on-surface hover:bg-surface-container-low"
                >
                  Practice Quiz
                </Link>
                <Link
                  to="/internships"
                  className="px-4 py-2 rounded-lg bg-primary-container text-on-primary text-xs font-semibold hover:bg-primary"
                >
                  Internships (Demo)
                </Link>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
              {VISUALIZER_LINKS.map((viz) => (
                <Link
                  key={viz.path}
                  to={viz.path}
                  className="p-4 rounded-xl bg-surface-container-lowest border border-outline-variant hover:border-primary/50 flex items-center gap-3 depth-card group"
                >
                  <div className="w-10 h-10 rounded-lg bg-primary-fixed text-primary-ink flex items-center justify-center shrink-0 depth-cell">
                    <span aria-hidden="true" className="material-symbols-outlined text-[20px]">{viz.icon}</span>
                  </div>
                  <div className="min-w-0">
                    <div className="text-xs font-semibold text-secondary-ink">{viz.category}</div>
                    <div className="text-sm font-semibold text-on-surface group-hover:text-primary-ink truncate">
                      {viz.title}
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-outline-variant bg-surface-container-lowest py-8 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div>
            <BrandLogo to="/" size="sm" />
            <p className="text-caption-sm text-on-surface-variant mt-2">
              Visualization-first CS learning platform. Free launch tracks.
            </p>
          </div>
          <div className="flex flex-wrap gap-5 text-sm text-on-surface-variant">
            <Link to="/courses" className="hover:text-on-surface">Courses</Link>
            <Link to="/workspace" className="hover:text-on-surface">Workspace</Link>
            <Link to="/support" className="hover:text-on-surface">FAQ &amp; Support</Link>
            <Link to="/pricing" className="hover:text-on-surface">Future Plans (Inactive)</Link>
            <Link to="/admin" className="hover:text-on-surface">Admin Demo</Link>
          </div>
        </div>
      </footer>
    </div>
  );
};
