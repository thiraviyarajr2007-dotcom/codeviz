import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { PublicNavbar } from '../components/PublicNavbar';
import { BrandLogo } from '../components/BrandLogo';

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
    note: 'Initialize low = 0 and high = 9. Calculate mid = (0 + 9) // 2 = 4 (arr[4] = 16).',
  },
  {
    line: 8,
    low: 5,
    mid: 4,
    high: 9,
    found: false,
    note: 'Since arr[4] = 16 < 23, discard the left half and set low = mid + 1 = 5.',
  },
  {
    line: 4,
    low: 5,
    mid: 7,
    high: 9,
    found: false,
    note: 'Recalculate mid = (5 + 9) // 2 = 7 (arr[7] = 56). Since 56 > 23, high will move to 6.',
  },
  {
    line: 6,
    low: 5,
    mid: 5,
    high: 6,
    found: true,
    note: 'mid = (5 + 6) // 2 = 5. arr[5] == 23! Target found at index 5 in 3 comparisons.',
  },
];

const LAUNCH_TRACKS = [
  {
    title: 'Python Programming',
    desc: 'Master variables, loops, functions, and object references with live call-stack and heap visualizations.',
    lessons: '24 Visual Lessons',
    icon: 'code',
    badgeBg: 'bg-primary-fixed text-on-primary-fixed-variant',
    to: '/courses/python',
    vizTo: '/visualize/python-tracing',
  },
  {
    title: 'DSA — Linear',
    desc: 'Arrays, linked lists, stacks, queues, and binary search with step-by-step pointer animations.',
    lessons: '32 Visual Lessons',
    icon: 'view_array',
    badgeBg: 'bg-secondary-fixed text-on-secondary-fixed-variant',
    to: '/courses/dsa',
    vizTo: '/visualize/stack-queue-linked-list',
  },
  {
    title: 'DSA — Non-Linear',
    desc: 'Binary trees, heaps, graphs, BFS/DFS traversals, and recursion trees rendered in real time.',
    lessons: '28 Visual Lessons',
    icon: 'account_tree',
    badgeBg: 'bg-tertiary-fixed text-on-tertiary-fixed-variant',
    to: '/courses/dsa',
    vizTo: '/visualize/binary-trees-graph-traversal',
  },
  {
    title: 'C Programming',
    desc: 'Demystify pointers, memory addresses, structs, and dynamic allocation with byte-level diagrams.',
    lessons: '22 Visual Lessons',
    icon: 'memory',
    badgeBg: 'bg-primary-fixed text-on-primary-fixed-variant',
    to: '/courses/c-pointers',
    vizTo: '/visualize/c-pointers',
  },
  {
    title: 'SQL',
    desc: 'See how JOINs, GROUP BY, and subqueries filter and combine relational tables step by step.',
    lessons: '18 Visual Lessons',
    icon: 'table_chart',
    badgeBg: 'bg-secondary-fixed text-on-secondary-fixed-variant',
    to: '/courses/sql-postgresql',
    vizTo: '/visualize/sql-joins',
  },
  {
    title: 'PostgreSQL Internals',
    desc: 'Inspect MVCC transaction snapshots, row locks, and B-Tree index page splits interactively.',
    lessons: '16 Visual Lessons',
    icon: 'database',
    badgeBg: 'bg-primary-fixed text-on-primary-fixed-variant',
    to: '/courses/sql-postgresql',
    vizTo: '/visualize/postgresql',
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
        {/* Hero Section */}
        <section className="pt-14 pb-16 md:pt-20 md:pb-24 px-4 sm:px-6 animate-fade-slide-in">
          <div className="max-w-7xl mx-auto">
            <div className="max-w-3xl mx-auto text-center mb-12">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary-fixed text-on-primary-fixed-variant text-label-caps font-label-caps mb-6 border border-primary-fixed-dim/50">
                <span className="material-symbols-outlined text-[14px]">bolt</span>
                <span>6 Free Launch Tracks Now Open</span>
              </div>
              <h1 className="font-display-lg-mobile text-display-lg-mobile md:font-display-lg md:text-display-lg text-on-surface mb-5">
                Don't just read the code. See how it works.
              </h1>
              <p className="font-body-base text-body-base md:text-[16px] md:leading-[26px] text-on-surface-variant mb-8 max-w-2xl mx-auto">
                Build unshakeable mental models of algorithms, pointers, and memory. Step through real code line-by-line with synchronized, interactive visualizations.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
                <Link
                  to="/dashboard"
                  className="w-full sm:w-auto px-6 py-3 rounded-lg bg-primary-container text-on-primary text-sm font-semibold shadow-sm hover:bg-primary transition-all duration-150 flex items-center justify-center gap-2 active:scale-[0.98]"
                >
                  <span>Start Learning Free</span>
                  <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
                </Link>
                <Link
                  to="/workspace"
                  className="w-full sm:w-auto px-6 py-3 rounded-lg bg-surface-container-lowest border border-outline-variant text-on-surface text-sm font-semibold shadow-sm hover:bg-surface-container-low transition-all duration-150 flex items-center justify-center gap-2 active:scale-[0.98]"
                >
                  <span className="material-symbols-outlined text-[18px] text-primary">play_circle</span>
                  <span>Explore Visualizations</span>
                </Link>
              </div>
            </div>

            {/* Interactive Hero Preview: Code-to-Visualization Split */}
            <div className="bg-surface-container-lowest border border-outline-variant rounded-xl shadow-sm overflow-hidden" id="preview">
              <div className="flex flex-wrap items-center justify-between gap-4 px-5 py-3 bg-surface-container-low border-b border-outline-variant">
                <div className="flex items-center gap-3">
                  <span className="px-2.5 py-1 rounded-lg bg-primary-fixed text-on-primary-fixed-variant font-code-base text-caption-sm font-medium">
                    binary_search.py
                  </span>
                  <span className="text-caption-sm font-caption-sm text-on-surface-variant hidden sm:inline">
                    DSA — Linear • Interactive Execution
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setPlaying(false);
                      setStepIdx((s) => Math.max(0, s - 1));
                    }}
                    disabled={stepIdx === 0}
                    aria-label="Previous Step"
                    className="p-1.5 rounded-lg bg-surface-container-lowest border border-outline-variant text-on-surface hover:bg-surface-container disabled:opacity-40 transition-colors"
                  >
                    <span className="material-symbols-outlined text-[18px]">skip_previous</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      if (stepIdx >= HERO_STEPS.length - 1) setStepIdx(0);
                      setPlaying((p) => !p);
                    }}
                    className="px-3.5 py-1.5 rounded-lg bg-primary-container text-on-primary text-caption-sm font-semibold shadow-sm hover:bg-primary transition-colors flex items-center gap-1.5"
                  >
                    <span className="material-symbols-outlined text-[16px]">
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
                    className="p-1.5 rounded-lg bg-surface-container-lowest border border-outline-variant text-on-surface hover:bg-surface-container disabled:opacity-40 transition-colors"
                  >
                    <span className="material-symbols-outlined text-[18px]">skip_next</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setPlaying(false);
                      setStepIdx(0);
                    }}
                    aria-label="Reset"
                    className="p-1.5 rounded-lg bg-surface-container-lowest border border-outline-variant text-on-surface-variant hover:text-on-surface hover:bg-surface-container transition-colors"
                  >
                    <span className="material-symbols-outlined text-[18px]">replay</span>
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12">
                <div className="lg:col-span-5 border-b lg:border-b-0 lg:border-r border-outline-variant p-5 bg-surface-container-lowest">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-label-caps font-label-caps text-on-surface-variant uppercase">Source Code</span>
                    <span className="text-caption-sm font-semibold text-primary tabular-nums">
                      Step {stepIdx + 1} of {HERO_STEPS.length}
                    </span>
                  </div>
                  <pre className="font-code-base text-code-base leading-relaxed overflow-x-auto">
                    <code className="block space-y-0.5">
                      {codeLines.map((cl) => {
                        const active = cl.num === step.line;
                        return (
                          <div
                            key={cl.num}
                            className={`px-2.5 py-0.5 rounded transition-colors ${
                              active
                                ? 'bg-primary-fixed text-on-primary-fixed font-medium border-l-2 border-primary'
                                : 'text-on-surface'
                            }`}
                          >
                            <span className="text-on-surface-variant select-none mr-3 tabular-nums">{cl.num}</span>
                            <span>{cl.text}</span>
                          </div>
                        );
                      })}
                    </code>
                  </pre>
                </div>

                <div className="lg:col-span-7 p-6 bg-surface flex flex-col justify-between">
                  <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
                    <span className="text-label-caps font-label-caps text-on-surface-variant uppercase">
                      Array &amp; Pointer State
                    </span>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="px-2.5 py-1 rounded-full bg-primary-fixed text-on-primary-fixed-variant font-memory-address text-memory-address">
                        target = 23
                      </span>
                      <span className="px-2.5 py-1 rounded-full bg-surface-container-lowest border border-outline-variant text-on-surface font-memory-address text-memory-address tabular-nums">
                        low = {step.low}
                      </span>
                      <span className="px-2.5 py-1 rounded-full bg-secondary-fixed text-on-secondary-fixed-variant font-memory-address text-memory-address tabular-nums">
                        mid = {step.mid}
                      </span>
                      <span className="px-2.5 py-1 rounded-full bg-surface-container-lowest border border-outline-variant text-on-surface font-memory-address text-memory-address tabular-nums">
                        high = {step.high}
                      </span>
                    </div>
                  </div>

                  <div className="grid grid-cols-5 sm:grid-cols-10 gap-2 my-4">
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
                          className={`flex flex-col items-center justify-center py-2.5 px-1 rounded-lg border transition-all duration-200 ${
                            isMatch
                              ? 'bg-emerald-50 border-emerald-600 text-emerald-900 font-semibold ring-2 ring-emerald-500/20'
                              : isMid
                              ? 'bg-secondary-fixed border-secondary text-on-secondary-fixed-variant font-semibold'
                              : inRange
                              ? 'bg-surface-container-lowest border-outline-variant text-on-surface'
                              : 'bg-surface-container-low border-outline-variant/40 text-outline opacity-50'
                          }`}
                        >
                          <span className="font-code-base text-code-base font-semibold tabular-nums">{val}</span>
                          <span className="font-memory-address text-memory-address opacity-75 tabular-nums">[{idx}]</span>
                          <span className="font-label-caps text-label-caps mt-1 h-4 text-primary">{labels}</span>
                        </div>
                      );
                    })}
                  </div>

                  <div className="mt-6 p-3.5 rounded-lg bg-surface-container-lowest border border-outline-variant flex items-start gap-3">
                    <span className="material-symbols-outlined text-[18px] text-primary mt-0.5">info</span>
                    <p className="text-caption-sm font-caption-sm text-on-surface-variant leading-relaxed">
                      {step.note}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 6 Free Launch Tracks */}
        <section className="py-16 md:py-20 px-4 sm:px-6 bg-surface-container-lowest border-y border-outline-variant" id="tracks">
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
              <div>
                <span className="text-label-caps font-label-caps text-primary uppercase">Curriculum</span>
                <h2 className="font-headline-md text-headline-md text-on-surface mt-1">6 Free Launch Tracks</h2>
                <p className="font-body-base text-body-base text-on-surface-variant mt-2 max-w-xl">
                  Start learning immediately with full interactive visualizations. No credit card or checkout required.
                </p>
              </div>
              <Link
                to="/courses"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-surface-container-low border border-outline-variant text-caption-sm font-semibold text-on-surface hover:bg-surface-container transition-colors"
              >
                <span className="material-symbols-outlined text-[16px] text-primary">verified</span>
                <span>Browse All Courses</span>
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {LAUNCH_TRACKS.map((track) => (
                <div
                  key={track.title}
                  className="p-6 rounded-xl bg-surface-container-lowest border border-outline-variant hover:border-primary/50 hover:shadow-md transition-all flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <div className={`w-10 h-10 rounded-lg ${track.badgeBg} flex items-center justify-center`}>
                        <span className="material-symbols-outlined text-[22px]">{track.icon}</span>
                      </div>
                      <span className="px-2.5 py-0.5 rounded-full bg-primary-fixed text-on-primary-fixed-variant text-label-caps font-label-caps">
                        Free
                      </span>
                    </div>
                    <h3 className="font-title-sm text-title-sm text-on-surface mb-2">{track.title}</h3>
                    <p className="font-body-base text-[14px] leading-[22px] text-on-surface-variant mb-4">
                      {track.desc}
                    </p>
                  </div>
                  <div className="pt-4 border-t border-outline-variant/70 flex items-center justify-between text-caption-sm font-caption-sm text-on-surface-variant">
                    <span>{track.lessons}</span>
                    <div className="flex items-center gap-3">
                      <Link to={track.vizTo} className="text-secondary font-medium hover:underline">
                        Visualizer
                      </Link>
                      <Link to={track.to} className="text-primary font-semibold hover:underline flex items-center gap-0.5">
                        Start Track <span className="material-symbols-outlined text-[16px]">chevron_right</span>
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Internship & Practice Bridge */}
        <section className="py-16 px-4 sm:px-6" id="internships">
          <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <div className="space-y-4">
              <span className="text-label-caps font-label-caps text-secondary uppercase">Career Bridge</span>
              <h2 className="font-headline-md text-headline-md text-on-surface">
                From Visual Mastery to Real Engineering Internships
              </h2>
              <p className="text-body-base text-on-surface-variant">
                Complete interactive labs and tracing quizzes to build verified readiness across C memory, Python execution, DSA, and PostgreSQL internals—then explore curated internship tracks.
              </p>
              <div className="flex flex-wrap gap-3 pt-2">
                <Link
                  to="/internships"
                  className="px-5 py-2.5 rounded-lg bg-primary-container text-on-primary text-sm font-semibold hover:bg-primary transition-colors"
                >
                  Explore Internships
                </Link>
                <Link
                  to="/practice"
                  className="px-5 py-2.5 rounded-lg bg-surface-container-lowest border border-outline-variant text-on-surface text-sm font-semibold hover:bg-surface-container-low transition-colors"
                >
                  Try Practice Quiz
                </Link>
              </div>
            </div>
            <div className="p-6 rounded-xl bg-surface-container-lowest border border-outline-variant space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-sm font-semibold text-on-surface">All 7 Concept Visualizers</span>
                <span className="text-xs px-2 py-0.5 rounded-full bg-secondary-fixed text-on-secondary-fixed-variant font-medium">
                  Interactive
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-sm">
                <Link to="/visualize/bubble-sort" className="p-3 rounded-lg bg-surface-container-low hover:bg-primary-fixed/40 transition-colors font-medium text-on-surface">
                  Bubble Sort
                </Link>
                <Link to="/visualize/stack-queue-linked-list" className="p-3 rounded-lg bg-surface-container-low hover:bg-primary-fixed/40 transition-colors font-medium text-on-surface">
                  Stack, Queue &amp; Linked List
                </Link>
                <Link to="/visualize/binary-trees-graph-traversal" className="p-3 rounded-lg bg-surface-container-low hover:bg-primary-fixed/40 transition-colors font-medium text-on-surface">
                  Binary Trees &amp; Graphs
                </Link>
                <Link to="/visualize/python-tracing" className="p-3 rounded-lg bg-surface-container-low hover:bg-primary-fixed/40 transition-colors font-medium text-on-surface">
                  Python Tracing &amp; Loops
                </Link>
                <Link to="/visualize/c-pointers" className="p-3 rounded-lg bg-surface-container-low hover:bg-primary-fixed/40 transition-colors font-medium text-on-surface">
                  C Pointers &amp; Memory
                </Link>
                <Link to="/visualize/sql-joins" className="p-3 rounded-lg bg-surface-container-low hover:bg-primary-fixed/40 transition-colors font-medium text-on-surface">
                  SQL Joins &amp; PostgreSQL
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-outline-variant bg-surface-container-lowest py-10 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div>
            <BrandLogo to="/" size="sm" />
            <p className="text-caption-sm text-on-surface-variant mt-2">
              Visualization-first CS learning prototype. Local demo state only.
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
