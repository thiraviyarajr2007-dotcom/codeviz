import { readGuest, mergeGuest } from './guestProgress';
import React, { createContext, useContext, useEffect, useState } from 'react';
import { COMPLETABLE_LESSON_IDS, PROBLEM_IDS } from '../data/courseActivityIndex';
import { COURSE_IDS } from '../data/courseIds';
import { isFirebaseConfigured } from '../lib/firebaseConfig';

type FirebaseRuntime = {
  authModule: typeof import('firebase/auth');
  auth: import('firebase/auth').Auth | null;
  sync: typeof import('../lib/firestoreSync');
};

let firebaseRuntime: Promise<FirebaseRuntime> | null = null;

// Firebase is optional cloud sync. Keep the SDK out of the initial bundle and
// load it only when this build is configured with Firebase credentials.
function loadFirebaseRuntime(): Promise<FirebaseRuntime> {
  if (!firebaseRuntime) {
    firebaseRuntime = Promise.all([
      import('firebase/auth'),
      import('../lib/firebase'),
      import('../lib/firestoreSync'),
    ])
      .then(([authModule, firebase, sync]) => ({ authModule, auth: firebase.auth, sync }))
      .catch((error) => {
        firebaseRuntime = null;
        throw error;
      });
  }
  return firebaseRuntime;
}

export interface DemoUser {
  uid?: string;
  name: string;
  email: string;
  handle: string;
  role: 'student' | 'admin';
  signedIn: boolean;
}

export interface NotificationItem {
  id: string;
  category: 'lesson' | 'internship' | 'system' | 'quiz';
  title: string;
  message: string;
  time: string;
  read: boolean;
  link?: string;
}

export interface InternshipApplication {
  id: string;
  company: string;
  role: string;
  location: string;
  appliedDate: string;
  status: 'Under Review' | 'Interview Scheduled' | 'Shortlisted' | 'Submitted' | 'Submitted (Demo)';
  applicantName: string;
  applicantEmail: string;
  track: string;
}

export interface FeatureFlag {
  id: string;
  name: string;
  description: string;
  enabled: boolean;
  scope: string;
}

export interface CoursePricingItem {
  id: string;
  title: string;
  track: string;
  accessTier: 'Free Core' | 'Pro Track (Inactive)' | 'University Cohort (Demo)';
  enrolledCount: number;
  status: 'Published' | 'Draft';
}

export interface AppState {
  user: DemoUser;
  enrolledCourses: string[];
  completedLessons: string[];
  completedProblems: string[];
  verifiedProblems: string[];
  activityDates: string[];
  bookmarkedCourses: string[];
  bookmarkedLessons?: string[];
  lessonNotes?: Record<string, string>;
  arenaStats?: {
    totalXp: number;
    currentStreak: number;
    bestStreak: number;
    completedChallengeIds: string[];
  };
  quizAnswers: Record<string, { selectedIndex: number; isCorrect: boolean }>;
  notifications: NotificationItem[];
  applications: InternshipApplication[];
  featureFlags: FeatureFlag[];
  coursePricing: CoursePricingItem[];
}

const STORAGE_KEY = 'codeviz_prototype_state_v1';

// Seeded "sample progress" used only when a visitor explicitly opts into the guided demo
// (or when a Firebase account signs in). New guests always start from the clean GUEST_STATE.
export const SAMPLE_DEMO_STATE: AppState = {
  user: {
    name: 'Aarav Sharma',
    email: 'aarav.sharma@codeviz.demo',
    handle: '@aarav_dev',
    role: 'student',
    signedIn: false,
  },
  enrolledCourses: ['python', 'dsa', 'dsa-nonlinear', 'c-pointers', 'sql-postgresql'],
  completedLessons: [
    'py-1', 'py-2', 'py-3',
    'dsa-1', 'dsa-2',
    'c-1',
    'sql-1',
  ],
  completedProblems: [],
  verifiedProblems: [],
  activityDates: [],
  bookmarkedCourses: ['dsa', 'c-pointers'],
  bookmarkedLessons: [],
  lessonNotes: {},
  arenaStats: {
    totalXp: 0,
    currentStreak: 0,
    bestStreak: 0,
    completedChallengeIds: [],
  },
  quizAnswers: {},
  notifications: [
    {
      id: 'n1',
      category: 'lesson',
      title: 'New Visualization Module Unlocked',
      message: 'PostgreSQL MVCC Transactions & B-Tree Index splits is now available in your SQL track.',
      time: '12 mins ago',
      read: false,
      link: '/visualize/postgresql',
    },
    {
      id: 'n2',
      category: 'internship',
      title: 'Application Status Updated',
      message: 'Your demo application for Systems Engineering Intern at NexaCloud moved to Shortlisted.',
      time: '2 hours ago',
      read: false,
      link: '/internships/applications',
    },
    {
      id: 'n3',
      category: 'quiz',
      title: 'Sample: Practice Quiz Reminder',
      message: 'Sample notification — visit the Practice Quiz to test Python, DSA, C, and SQL tracing.',
      time: 'Yesterday',
      read: true,
      link: '/practice',
    },
    {
      id: 'n4',
      category: 'system',
      title: 'Local Prototype Mode Active',
      message: 'Progress, quiz answers, and demo actions are saved in your browser localStorage.',
      time: '2 days ago',
      read: true,
      link: '/support',
    },
  ],
  applications: [
    {
      id: 'app-101',
      company: 'NexaCloud Systems',
      role: 'Systems & C/C++ Engineering Intern',
      location: 'Bengaluru (Hybrid)',
      appliedDate: 'Dec 04, 2026',
      status: 'Shortlisted',
      applicantName: 'Aarav Sharma',
      applicantEmail: 'aarav.sharma@codeviz.demo',
      track: 'C Pointers & Memory',
    },
    {
      id: 'app-102',
      company: 'DataForge Labs',
      role: 'Database & SQL Intern',
      location: 'Remote',
      appliedDate: 'Dec 01, 2026',
      status: 'Interview Scheduled',
      applicantName: 'Aarav Sharma',
      applicantEmail: 'aarav.sharma@codeviz.demo',
      track: 'PostgreSQL & Relational Modeling',
    },
    {
      id: 'app-103',
      company: 'AlgoPulse AI',
      role: 'Python & DSA Teaching Fellow',
      location: 'Hyderabad',
      appliedDate: 'Nov 26, 2026',
      status: 'Under Review',
      applicantName: 'Aarav Sharma',
      applicantEmail: 'aarav.sharma@codeviz.demo',
      track: 'DSA & Python Tracing',
    },
  ],
  featureFlags: [
    {
      id: 'ff-1',
      name: 'Interactive Stepper Scrubber',
      description: 'Enable 1:1 pointer-capture timeline scrubber across all 8 visualizers.',
      enabled: true,
      scope: 'Global Workspace',
    },
    {
      id: 'ff-2',
      name: 'Memory Address Hex Inspector',
      description: 'Show 64-bit simulated stack/heap addresses in C Pointers and Python tracing.',
      enabled: true,
      scope: 'Visualizers',
    },
    {
      id: 'ff-3',
      name: 'Internship Portal (Demo)',
      description: 'Allow students to browse curated internship tracks and submit applications.',
      enabled: true,
      scope: 'Student Portal',
    },
    {
      id: 'ff-4',
      name: 'Monetization & Checkout (Inactive)',
      description: 'Future revenue checkout and paid tier enforcement. Locked off in Spark release.',
      enabled: false,
      scope: 'Billing (Inactive)',
    },
  ],
  coursePricing: [
    {
      id: 'cp-1',
      title: 'Python Programming & Variable Tracing',
      track: 'Foundations',
      accessTier: 'Free Core',
      enrolledCount: 1420,
      status: 'Published',
    },
    {
      id: 'cp-2',
      title: 'Data Structures & Algorithms (Visualized)',
      track: 'Algorithms',
      accessTier: 'Free Core',
      enrolledCount: 1185,
      status: 'Published',
    },
    {
      id: 'cp-3',
      title: 'C Pointers & Dynamic Memory Allocation',
      track: 'Systems',
      accessTier: 'University Cohort (Demo)',
      enrolledCount: 640,
      status: 'Published',
    },
    {
      id: 'cp-4',
      title: 'SQL Joins & PostgreSQL Internals',
      track: 'Databases',
      accessTier: 'Free Core',
      enrolledCount: 512,
      status: 'Published',
    },
    {
      id: 'cp-5',
      title: 'Data Structures & Algorithms — Non-Linear',
      track: 'Algorithms',
      accessTier: 'Free Core',
      enrolledCount: 420,
      status: 'Published',
    },
  ],
};

interface AppContextValue {
  state: AppState;
  isFirebaseConfigured: boolean;
  authLoading: boolean;
  isAdminClaim: boolean;
  syncError: string | null;
  clearSyncError: () => void;
  loginWithEmail: (email: string, password: string) => Promise<void>;
  signUpWithEmail: (name: string, email: string, password: string) => Promise<void>;
  loginWithProvider: (provider: 'google' | 'github') => Promise<void>;
  sendPasswordReset: (email: string) => Promise<void>;
  signInDemo: (name: string, email: string, role?: 'student' | 'admin') => void;
  signOutDemo: () => Promise<void>;
  toggleLessonComplete: (lessonId: string) => void;
  toggleProblemComplete: (problemId: string) => void;
  markProblemVerified: (problemId: string) => void;
  enrollCourse: (courseSlug: string) => void;
  toggleBookmarkCourse: (courseSlug: string) => void;
  toggleBookmarkLesson: (lessonId: string) => void;
  saveLessonNote: (lessonId: string, note: string) => void;
  recordQuizAnswer: (questionId: string, selectedIndex: number, isCorrect: boolean) => void;
  recordArenaResult: (challengeId: string, won: boolean, xpEarned: number) => void;
  resetQuizAnswers: () => void;
  markNotificationRead: (id: string) => void;
  markAllNotificationsRead: () => void;
  applyToInternship: (app: Omit<InternshipApplication, 'id' | 'appliedDate' | 'status' | 'applicantName' | 'applicantEmail'>) => void;
  updateApplicationStatus: (id: string, status: InternshipApplication['status']) => void;
  toggleFeatureFlag: (id: string) => void;
  updateCoursePricingTier: (id: string, tier: CoursePricingItem['accessTier']) => void;
  importProgressData: (rawJson: string) => { ok: boolean; error?: string };
  startFreshDemo: () => void;
  /** Opt in to the guided tour with seeded sample progress. Guest-only; no-op for accounts. */
  loadSampleProgress: () => void;
  resetDemoState: () => void;
}

const AppContext = createContext<AppContextValue | null>(null);

// Clean first-visit state: a guest with no progress, no notifications, no applications.
// Feature flags / pricing tables ride along because admin screens read them.
export const GUEST_STATE: AppState = {
  ...SAMPLE_DEMO_STATE,
  user: { name: 'Guest', email: '', handle: '@guest', role: 'student', signedIn: false },
  enrolledCourses: [], completedLessons: [], completedProblems: [], verifiedProblems: [], activityDates: [], bookmarkedCourses: [], bookmarkedLessons: [], lessonNotes: {},
  arenaStats: { totalXp: 0, currentStreak: 0, bestStreak: 0, completedChallengeIds: [] },
  quizAnswers: {}, notifications: [], applications: [],
};

const DEFAULT_STATE: AppState = GUEST_STATE;
const EMPTY_ACCOUNT_STATE: AppState = GUEST_STATE;

function recordToday(dates: string[]): string[] {
  const today = new Date().toISOString().slice(0, 10);
  return dates.includes(today) ? dates : [...dates, today];
}

function makeHandle(name: string): string {
  const clean = name.trim() || 'learner';
  return '@' + (clean.toLowerCase().replace(/[^a-z0-9]+/g, '_').replace(/^_|_$/g, '') || 'learner');
}

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [initial] = useState(() => {
    if (isFirebaseConfigured) return { state: EMPTY_ACCOUNT_STATE, repaired: false };
    try {
      return readGuest(localStorage.getItem(STORAGE_KEY), DEFAULT_STATE);
    } catch {
      return null;
    }
  });

  const [state, setState] = useState<AppState>(initial?.state ?? DEFAULT_STATE);
  const saved = React.useRef(state);
  const [repaired, setRepaired] = useState(initial?.repaired ?? false);
  const [readFailed, setReadFailed] = useState(initial === null);
  const [writeFailed, setWriteFailed] = useState(false);
  const [saveAttempt, setSaveAttempt] = useState(0);

  const [authLoading, setAuthLoading] = useState<boolean>(isFirebaseConfigured);
  const [isAdminClaim, setIsAdminClaim] = useState<boolean>(false);
  const [syncError, setSyncError] = useState<string | null>(null);

  useEffect(() => {
    if (isFirebaseConfigured || readFailed) return
    const refresh = (event: StorageEvent) => {
      if (event.storageArea === localStorage && (event.key === STORAGE_KEY || event.key === null)) {
        setSaveAttempt(n => n + 1)
      }
    }
    window.addEventListener('storage', refresh)
    return () => window.removeEventListener('storage', refresh)
  }, [readFailed])

  useEffect(() => {
    if (isFirebaseConfigured || readFailed) return
    let raw, latest
    try {
      raw = localStorage.getItem(STORAGE_KEY)
      latest = readGuest(raw, DEFAULT_STATE)
    } catch {
      setReadFailed(true)
      return
    }
    if (latest.repaired) setRepaired(true)
    const next = mergeGuest(saved.current, state, latest.state)
    const serialized = JSON.stringify(next)
    try {
      if (raw !== serialized) localStorage.setItem(STORAGE_KEY, serialized)
      saved.current = next
      if (JSON.stringify(state) !== serialized) setState(prev => prev === state ? next : prev)
      setWriteFailed(false)
    } catch {
      setWriteFailed(true)
    }
  }, [state, readFailed, saveAttempt]);

  useEffect(() => {
    if (!isFirebaseConfigured) {
      setAuthLoading(false);
      return;
    }

    let generation = 0;
    let cancelled = false;
    let unsubscribe: (() => void) | undefined;

    loadFirebaseRuntime()
      .then(({ authModule, auth, sync }) => {
        if (cancelled) return;
        if (!auth) {
          setAuthLoading(false);
          return;
        }
        unsubscribe = authModule.onAuthStateChanged(auth, async (fbUser) => {
          const currentGeneration = ++generation;
          setAuthLoading(true);
          setIsAdminClaim(false);
          setState(EMPTY_ACCOUNT_STATE);
          if (!fbUser) {
            setIsAdminClaim(false);
            setState((prev) => ({
              ...prev,
              user: {
                name: 'Guest',
                email: '',
                handle: '@guest',
                role: 'student',
                signedIn: false,
              },
              completedLessons: [],
              completedProblems: [],
              quizAnswers: {},
              notifications: [],
              applications: [],
            }));
            setAuthLoading(false);
            return;
          }

          try {
            const token = await fbUser.getIdTokenResult();
            if (currentGeneration !== generation) return;
            const admin = token.claims.admin === true;

            const displayName = fbUser.displayName || fbUser.email?.split('@')[0] || 'CodeViz Learner';
            const handle = makeHandle(displayName);

            const [learningDoc, notifs, apps] = await Promise.all([
              sync.loadUserLearningDoc(fbUser.uid),
              sync.loadUserNotifications(fbUser.uid),
              admin ? sync.loadAllApplicationsForAdmin() : sync.loadStudentApplications(fbUser.uid),
            ]);
            if (currentGeneration !== generation) return;

            if (!learningDoc) {
              await sync.saveUserLearningDoc(fbUser.uid, {
                displayName,
                handle,
                enrolledCourses: ['python', 'dsa'],
                completedLessons: [],
                completedProblems: [],
                bookmarkedCourses: [],
                quizAnswers: {},
              });
            }

            if (currentGeneration !== generation) return;
            setIsAdminClaim(admin);

            setState((prev) => ({
              ...prev,
              user: {
                uid: fbUser.uid,
                name: learningDoc?.displayName || displayName,
                email: fbUser.email || '',
                handle: learningDoc?.handle || handle,
                role: admin ? 'admin' : 'student',
                signedIn: true,
              },
              enrolledCourses: learningDoc?.enrolledCourses ?? ['python', 'dsa'],
              completedLessons: learningDoc?.completedLessons ?? [],
              completedProblems: learningDoc?.completedProblems ?? [],
              bookmarkedCourses: learningDoc?.bookmarkedCourses ?? [],
              quizAnswers: learningDoc?.quizAnswers ?? {},
              notifications: notifs,
              applications: apps,
            }));
            setSyncError(null);
          } catch (err) {
            if (currentGeneration !== generation) return;
            setSyncError(err instanceof Error ? err.message : 'Failed to load data from Cloud Firestore.');
          } finally {
            if (currentGeneration === generation) setAuthLoading(false);
          }
        });
      })
      .catch((err) => {
        if (cancelled) return;
        setSyncError(err instanceof Error ? err.message : 'Failed to load Firebase.');
        setAuthLoading(false);
      });

    return () => { cancelled = true; generation++; unsubscribe?.(); };
  }, []);

  const persistLearningPatch = (
    uid: string | undefined,
    patch: {
      enrolledCourses?: string[];
      completedLessons?: string[];
      completedProblems?: string[];
      verifiedProblems?: string[];
      activityDates?: string[];
      bookmarkedCourses?: string[];
      quizAnswers?: Record<string, { selectedIndex: number; isCorrect: boolean }>;
    }
  ) => {
    if (!isFirebaseConfigured || !uid) return;
    const targetUid = uid;
    void loadFirebaseRuntime()
      .then(({ sync }) => sync.saveUserLearningDoc(targetUid, patch))
      .catch((err) => {
        setSyncError(err instanceof Error ? err.message : 'Failed to sync progress to Firestore.');
      });
  };

  const loginWithEmail = async (email: string, password: string) => {
    const { auth, authModule } = await loadFirebaseRuntime();
    if (!auth) throw new Error('Firebase Auth is not configured.');
    await authModule.signInWithEmailAndPassword(auth, email.trim(), password);
  };

  const signUpWithEmail = async (name: string, email: string, password: string) => {
    const { auth, authModule, sync } = await loadFirebaseRuntime();
    if (!auth) throw new Error('Firebase Auth is not configured.');
    const cred = await authModule.createUserWithEmailAndPassword(auth, email.trim(), password);
    await authModule.updateProfile(cred.user, { displayName: name.trim() });
    await sync.saveUserLearningDoc(cred.user.uid, {
      displayName: name.trim(),
      handle: makeHandle(name),
      enrolledCourses: ['python', 'dsa'],
      completedLessons: [],
      bookmarkedCourses: [],
      quizAnswers: {},
    });
  };

  const loginWithProvider = async (providerName: 'google' | 'github') => {
    const { auth, authModule } = await loadFirebaseRuntime();
    if (!auth) throw new Error('Firebase Auth is not configured.');
    const provider =
      providerName === 'google' ? new authModule.GoogleAuthProvider() : new authModule.GithubAuthProvider();
    await authModule.signInWithPopup(auth, provider);
  };

  const sendPasswordReset = async (email: string) => {
    const { auth, authModule } = await loadFirebaseRuntime();
    if (!auth) throw new Error('Firebase Auth is not configured.');
    await authModule.sendPasswordResetEmail(auth, email.trim());
  };

  const signInDemo = (name: string, email: string, role: 'student' | 'admin' = 'student') => {
    if (isFirebaseConfigured) return;
    const cleanName = name.trim() || 'Demo Learner';
    setState((prev) => ({
      ...prev,
      user: {
        name: cleanName,
        email: email.trim() || 'demo@codeviz.local',
        handle: makeHandle(cleanName),
        role,
        signedIn: true,
      },
    }));
  };

  const signOutDemo = async () => {
    if (isFirebaseConfigured) {
      const { auth, authModule } = await loadFirebaseRuntime();
      if (auth) await authModule.signOut(auth);
      return;
    }
    setState((prev) => ({
      ...prev,
      user: { ...prev.user, signedIn: false },
    }));
  };

  const toggleLessonComplete = (lessonId: string) => {
    if (!COMPLETABLE_LESSON_IDS.has(lessonId)) return;
    setState((prev) => {
      const exists = prev.completedLessons.includes(lessonId);
      const completedLessons = exists
        ? prev.completedLessons.filter((id) => id !== lessonId)
        : [...prev.completedLessons, lessonId];
      const activityDates = exists ? prev.activityDates : recordToday(prev.activityDates);
      persistLearningPatch(prev.user.uid, { completedLessons, activityDates });
      return { ...prev, completedLessons, activityDates };
    });
  };

  const toggleProblemComplete = (problemId: string) => {
    if (!PROBLEM_IDS.has(problemId)) return;
    setState((prev) => {
      const exists = prev.completedProblems.includes(problemId);
      const completedProblems = exists
        ? prev.completedProblems.filter((id) => id !== problemId)
        : [...prev.completedProblems, problemId];
      const activityDates = exists ? prev.activityDates : recordToday(prev.activityDates);
      persistLearningPatch(prev.user.uid, { completedProblems, activityDates });
      return { ...prev, completedProblems, activityDates };
    });
  };

  const markProblemVerified = (problemId: string) => {
    if (!PROBLEM_IDS.has(problemId)) return;
    setState((prev) => {
      const verifiedProblems = prev.verifiedProblems.includes(problemId)
        ? prev.verifiedProblems
        : [...prev.verifiedProblems, problemId];
      const completedProblems = prev.completedProblems.includes(problemId)
        ? prev.completedProblems
        : [...prev.completedProblems, problemId];
      const activityDates = recordToday(prev.activityDates);
      persistLearningPatch(prev.user.uid, { verifiedProblems, completedProblems, activityDates });
      return { ...prev, verifiedProblems, completedProblems, activityDates };
    });
  };

  const enrollCourse = (courseSlug: string) => {
    if (!(COURSE_IDS as readonly string[]).includes(courseSlug)) return;
    setState((prev) => {
      if (prev.enrolledCourses.includes(courseSlug)) return prev;
      const enrolledCourses = [...prev.enrolledCourses, courseSlug];
      persistLearningPatch(prev.user.uid, { enrolledCourses });
      return {
        ...prev,
        enrolledCourses,
        notifications: isFirebaseConfigured
          ? prev.notifications
          : [
              {
                id: `n-${Date.now()}`,
                category: 'lesson',
                title: 'Course Added to My Learning',
                message: `You enrolled in ${courseSlug.toUpperCase()} (saved in demo mode).`,
                time: 'Just now',
                read: false,
                link: `/courses/${courseSlug}`,
              },
              ...prev.notifications,
            ],
      };
    });
  };

  const toggleBookmarkCourse = (courseSlug: string) => {
    if (!(COURSE_IDS as readonly string[]).includes(courseSlug)) return;
    setState((prev) => {
      const exists = prev.bookmarkedCourses.includes(courseSlug);
      const bookmarkedCourses = exists
        ? prev.bookmarkedCourses.filter((c) => c !== courseSlug)
        : [...prev.bookmarkedCourses, courseSlug];
      persistLearningPatch(prev.user.uid, { bookmarkedCourses });
      return { ...prev, bookmarkedCourses };
    });
  };

  const toggleBookmarkLesson = (lessonId: string) => {
    if (!lessonId.trim()) return;
    setState((prev) => {
      const current = prev.bookmarkedLessons ?? [];
      const exists = current.includes(lessonId);
      const bookmarkedLessons = exists
        ? current.filter((id) => id !== lessonId)
        : [...current, lessonId];
      return { ...prev, bookmarkedLessons };
    });
  };

  const saveLessonNote = (lessonId: string, note: string) => {
    if (!lessonId.trim()) return;
    const sanitized = note.slice(0, 4000);
    setState((prev) => {
      const nextNotes = { ...(prev.lessonNotes ?? {}) };
      if (sanitized.trim() === '') {
        delete nextNotes[lessonId];
      } else {
        nextNotes[lessonId] = sanitized;
      }
      return { ...prev, lessonNotes: nextNotes };
    });
  };

  const recordQuizAnswer = (questionId: string, selectedIndex: number, isCorrect: boolean) => {
    setState((prev) => {
      const quizAnswers = {
        ...prev.quizAnswers,
        [questionId]: { selectedIndex, isCorrect },
      };
      const activityDates = recordToday(prev.activityDates);
      persistLearningPatch(prev.user.uid, { quizAnswers, activityDates });
      return { ...prev, quizAnswers, activityDates };
    });
  };

  const resetQuizAnswers = () => {
    setState((prev) => {
      persistLearningPatch(prev.user.uid, { quizAnswers: {} });
      return { ...prev, quizAnswers: {} };
    });
  };

  const markNotificationRead = (id: string) => {
    setState((prev) => {
      if (isFirebaseConfigured && prev.user.uid) {
        const uid = prev.user.uid;
        void loadFirebaseRuntime()
          .then(({ sync }) => sync.markNotificationReadInFirestore(uid, id))
          .catch((err) => {
            setSyncError(err instanceof Error ? err.message : 'Failed to update notification.');
          });
      }
      return {
        ...prev,
        notifications: prev.notifications.map((n) => (n.id === id ? { ...n, read: true } : n)),
      };
    });
  };

  const markAllNotificationsRead = () => {
    setState((prev) => {
      if (isFirebaseConfigured && prev.user.uid) {
        const uid = prev.user.uid;
        const unread = prev.notifications.filter((n) => !n.read);
        if (unread.length) {
          void loadFirebaseRuntime()
            .then(({ sync }) => Promise.all(unread.map((n) => sync.markNotificationReadInFirestore(uid, n.id))))
            .catch(() => {});
        }
      }
      return {
        ...prev,
        notifications: prev.notifications.map((n) => ({ ...n, read: true })),
      };
    });
  };

  const applyToInternship = (
    app: Omit<InternshipApplication, 'id' | 'appliedDate' | 'status' | 'applicantName' | 'applicantEmail'>
  ) => {
    // Every current listing is synthetic. Never submit these to production.
    if (isFirebaseConfigured) {
      setSyncError('These are sample listings. Employer applications are unavailable.');
      return;
    }
    setState((prev) => {
      const baseApp = {
        ...app,
        appliedDate: new Date().toISOString().slice(0, 10),
        status: 'Submitted (Demo)' as const,
        applicantName: prev.user.name,
        applicantEmail: prev.user.email,
      };

      const newApp: InternshipApplication = {
        ...baseApp,
        id: `app-${Date.now().toString().slice(-4)}`,
      };
      return {
        ...prev,
        applications: [newApp, ...prev.applications],
        notifications: [
          {
            id: `n-${Date.now()}`,
            category: 'internship',
            title: 'Demo Application Recorded',
            message: `Demo application recorded for ${app.role} at ${app.company}.`,
            time: 'Just now',
            read: false,
            link: '/internships/applications',
          },
          ...prev.notifications,
        ],
      };
    });
  };

  const recordArenaResult = (challengeId: string, won: boolean, xpEarned: number) => {
    setState((prev) => {
      const current = prev.arenaStats ?? { totalXp: 0, currentStreak: 0, bestStreak: 0, completedChallengeIds: [] };
      const nextStreak = won ? current.currentStreak + 1 : 0;
      const nextCompleted = won && !current.completedChallengeIds.includes(challengeId)
        ? [...current.completedChallengeIds, challengeId]
        : current.completedChallengeIds;
      return {
        ...prev,
        activityDates: won ? recordToday(prev.activityDates) : prev.activityDates,
        arenaStats: {
          totalXp: current.totalXp + (won ? Math.max(0, Math.round(xpEarned)) : 0),
          currentStreak: nextStreak,
          bestStreak: Math.max(current.bestStreak, nextStreak),
          completedChallengeIds: nextCompleted,
        },
      };
    });
  };

  const updateApplicationStatus = (id: string, status: InternshipApplication['status']) => {
    if (isFirebaseConfigured && !isAdminClaim) return;
    if (isFirebaseConfigured && isAdminClaim) {
      void loadFirebaseRuntime()
        .then(({ sync }) => sync.updateApplicationStatusInFirestore(id, status))
        .catch((err) => {
          setSyncError(err instanceof Error ? err.message : 'Failed to update application status.');
        });
    }
    setState((prev) => ({
      ...prev,
      applications: prev.applications.map((a) => (a.id === id ? { ...a, status } : a)),
    }));
  };

  const toggleFeatureFlag = (id: string) => {
    setState((prev) => ({
      ...prev,
      featureFlags: prev.featureFlags.map((f) =>
        f.id === id && !f.scope.includes('Inactive') ? { ...f, enabled: !f.enabled } : f
      ),
    }));
  };

  const updateCoursePricingTier = (id: string, tier: CoursePricingItem['accessTier']) => {
    setState((prev) => ({
      ...prev,
      coursePricing: prev.coursePricing.map((c) => (c.id === id ? { ...c, accessTier: tier } : c)),
    }));
  };

  useEffect(() => {
    try {
      const contrast = localStorage.getItem('codeviz.contrast');
      if (contrast === 'high') document.documentElement.dataset.contrast = 'high';
      const reading = localStorage.getItem('codeviz.reading');
      if (reading === 'dyslexia') document.documentElement.dataset.reading = 'dyslexia';
    } catch {
      // Ignore storage restrictions
    }
  }, []);

  const importProgressData = (rawJson: string): { ok: boolean; error?: string } => {
    if (isFirebaseConfigured) {
      return { ok: false, error: 'Progress import is disabled while Firebase cloud sync is active.' };
    }
    try {
      const { state: parsed } = readGuest(rawJson, EMPTY_ACCOUNT_STATE);
      const validLessonSet = new Set<string>(COMPLETABLE_LESSON_IDS);
      const validProblemSet = new Set<string>(PROBLEM_IDS);
      const validCourseSet = new Set<string>(COURSE_IDS);

      const nextLessons = parsed.completedLessons.filter((id) => validLessonSet.has(id));
      const nextProblems = parsed.completedProblems.filter((id) => validProblemSet.has(id));
      const nextVerified = parsed.verifiedProblems.filter((id) => validProblemSet.has(id));
      const nextEnrolled = parsed.enrolledCourses.filter((id) => validCourseSet.has(id));
      const nextBookmarked = parsed.bookmarkedCourses.filter((id) => validCourseSet.has(id));

      setState((prev) => ({
        ...prev,
        enrolledCourses: nextEnrolled.length > 0 ? nextEnrolled : prev.enrolledCourses,
        completedLessons: nextLessons,
        completedProblems: nextProblems,
        verifiedProblems: nextVerified,
        activityDates: parsed.activityDates,
        bookmarkedCourses: nextBookmarked,
        quizAnswers: parsed.quizAnswers,
      }));
      return { ok: true };
    } catch {
      return { ok: false, error: 'Invalid progress JSON file. Please select a valid CodeViz export.' };
    }
  };

  const startFreshDemo = () => {
    if (isFirebaseConfigured) return;
    setState((prev) => ({
      ...prev,
      completedLessons: [],
      completedProblems: [],
      verifiedProblems: [],
      activityDates: [],
      quizAnswers: {},
      applications: [],
    }));
  };

  const loadSampleProgress = () => {
    if (isFirebaseConfigured) return;
    setState((prev) => ({ ...SAMPLE_DEMO_STATE, user: { ...SAMPLE_DEMO_STATE.user, name: prev.user.name === 'Guest' ? SAMPLE_DEMO_STATE.user.name : prev.user.name } }));
  };

  const resetDemoState = () => {
    if (isFirebaseConfigured) return;
    setState(DEFAULT_STATE);
    try {
      localStorage.removeItem(STORAGE_KEY);
      saved.current = DEFAULT_STATE;
      setRepaired(false);
      setReadFailed(false);
      setWriteFailed(false);
    } catch {
      setWriteFailed(true);
    }
  };

  return (
    <AppContext.Provider
      value={{
        state,
        isFirebaseConfigured,
        authLoading,
        isAdminClaim,
        syncError,
        clearSyncError: () => setSyncError(null),
        loginWithEmail,
        signUpWithEmail,
        loginWithProvider,
        sendPasswordReset,
        signInDemo,
        signOutDemo,
        toggleLessonComplete,
        toggleProblemComplete,
        markProblemVerified,
        enrollCourse,
        toggleBookmarkCourse,
        toggleBookmarkLesson,
        saveLessonNote,
        recordQuizAnswer,
        recordArenaResult,
        resetQuizAnswers,
        markNotificationRead,
        markAllNotificationsRead,
        applyToInternship,
        updateApplicationStatus,
        toggleFeatureFlag,
        updateCoursePricingTier,
        importProgressData,
        startFreshDemo,
        loadSampleProgress,
        resetDemoState,
      }}
    >
      {!isFirebaseConfigured && (readFailed || writeFailed) && (
        <div role="alert" className="sticky top-0 z-50 flex flex-wrap items-center justify-center gap-2 bg-surface-container px-4 py-2 text-sm text-on-surface">
          {readFailed
            ? 'Saved progress could not be read. New changes are temporary. Check browser storage before reloading.'
            : 'Progress could not be saved. Your latest changes will be lost on reload.'}
          {!readFailed && <button type="button" className="underline font-semibold" onClick={() => setSaveAttempt(n => n + 1)}>Retry save</button>}
        </div>
      )}
      {repaired && (
        <div role="status" className="bg-surface-container px-4 py-2 text-sm text-on-surface">
          Invalid progress data was skipped. Valid entries were kept.
          <button type="button" className="ml-2 underline" onClick={() => setRepaired(false)}>Dismiss</button>
        </div>
      )}
      {children}
    </AppContext.Provider>
  );
};

export function useAppState(): AppContextValue {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useAppState must be used inside AppProvider');
  return ctx;
}
