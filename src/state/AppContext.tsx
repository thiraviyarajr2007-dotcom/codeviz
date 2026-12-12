import React, { createContext, useContext, useEffect, useState } from 'react';
import {
  createUserWithEmailAndPassword,
  GithubAuthProvider,
  GoogleAuthProvider,
  onAuthStateChanged,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
  updateProfile,
} from 'firebase/auth';
import { auth, isFirebaseConfigured } from '../lib/firebase';
import { COURSES } from '../data/catalog';
import {
  loadAllApplicationsForAdmin,
  loadStudentApplications,
  loadUserLearningDoc,
  loadUserNotifications,
  markNotificationReadInFirestore,
  saveUserLearningDoc,
  updateApplicationStatusInFirestore,
} from '../lib/firestoreSync';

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
  bookmarkedCourses: string[];
  quizAnswers: Record<string, { selectedIndex: number; isCorrect: boolean }>;
  notifications: NotificationItem[];
  applications: InternshipApplication[];
  featureFlags: FeatureFlag[];
  coursePricing: CoursePricingItem[];
}

const STORAGE_KEY = 'codeviz_prototype_state_v1';

const DEFAULT_STATE: AppState = {
  user: {
    name: 'Aarav Sharma',
    email: 'aarav.sharma@codeviz.demo',
    handle: '@aarav_dev',
    role: 'student',
    signedIn: !isFirebaseConfigured,
  },
  enrolledCourses: ['python', 'dsa', 'c-pointers', 'sql-postgresql'],
  completedLessons: [
    'py-1', 'py-2', 'py-3',
    'dsa-1', 'dsa-2',
    'c-1',
    'sql-1',
  ],
  completedProblems: [],
  bookmarkedCourses: ['dsa', 'c-pointers'],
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
      description: 'Enable 1:1 pointer-capture timeline scrubber across all 7 visualizers.',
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
  enrollCourse: (courseSlug: string) => void;
  toggleBookmarkCourse: (courseSlug: string) => void;
  recordQuizAnswer: (questionId: string, selectedIndex: number, isCorrect: boolean) => void;
  resetQuizAnswers: () => void;
  markNotificationRead: (id: string) => void;
  markAllNotificationsRead: () => void;
  applyToInternship: (app: Omit<InternshipApplication, 'id' | 'appliedDate' | 'status' | 'applicantName' | 'applicantEmail'>) => void;
  updateApplicationStatus: (id: string, status: InternshipApplication['status']) => void;
  toggleFeatureFlag: (id: string) => void;
  updateCoursePricingTier: (id: string, tier: CoursePricingItem['accessTier']) => void;
  resetDemoState: () => void;
}

const AppContext = createContext<AppContextValue | null>(null);

const EMPTY_ACCOUNT_STATE: AppState = {
  ...DEFAULT_STATE,
  user: { name: 'Guest', email: '', handle: '@guest', role: 'student', signedIn: false },
  enrolledCourses: [], completedLessons: [], completedProblems: [], bookmarkedCourses: [],
  quizAnswers: {}, notifications: [], applications: [],
};

function makeHandle(name: string): string {
  const clean = name.trim() || 'learner';
  return '@' + (clean.toLowerCase().replace(/[^a-z0-9]+/g, '_').replace(/^_|_$/g, '') || 'learner');
}

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, setState] = useState<AppState>(() => {
    if (isFirebaseConfigured) return EMPTY_ACCOUNT_STATE;
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as Partial<AppState>;
        return {
          ...DEFAULT_STATE,
          ...parsed,
          completedProblems: Array.isArray(parsed.completedProblems) ? parsed.completedProblems : [],
        };
      }
    } catch {
      // Ignore storage errors and fall back to defaults
    }
    return DEFAULT_STATE;
  });

  const [authLoading, setAuthLoading] = useState<boolean>(isFirebaseConfigured);
  const [isAdminClaim, setIsAdminClaim] = useState<boolean>(false);
  const [syncError, setSyncError] = useState<string | null>(null);

  useEffect(() => {
    if (isFirebaseConfigured) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors
    }
  }, [state]);

  useEffect(() => {
    if (!isFirebaseConfigured || !auth) {
      setAuthLoading(false);
      return;
    }

    let generation = 0;
    const unsubscribe = onAuthStateChanged(auth, async (fbUser) => {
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
          loadUserLearningDoc(fbUser.uid),
          loadUserNotifications(fbUser.uid),
          admin ? loadAllApplicationsForAdmin() : loadStudentApplications(fbUser.uid),
        ]);
        if (currentGeneration !== generation) return;

        if (!learningDoc) {
          await saveUserLearningDoc(fbUser.uid, {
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

    return () => { generation++; unsubscribe(); };
  }, []);

  const persistLearningPatch = (
    uid: string | undefined,
    patch: {
      enrolledCourses?: string[];
      completedLessons?: string[];
      completedProblems?: string[];
      bookmarkedCourses?: string[];
      quizAnswers?: Record<string, { selectedIndex: number; isCorrect: boolean }>;
    }
  ) => {
    if (!isFirebaseConfigured || !uid) return;
    void saveUserLearningDoc(uid, patch).catch((err) => {
      setSyncError(err instanceof Error ? err.message : 'Failed to sync progress to Firestore.');
    });
  };

  const loginWithEmail = async (email: string, password: string) => {
    if (!auth) throw new Error('Firebase Auth is not configured.');
    await signInWithEmailAndPassword(auth, email.trim(), password);
  };

  const signUpWithEmail = async (name: string, email: string, password: string) => {
    if (!auth) throw new Error('Firebase Auth is not configured.');
    const cred = await createUserWithEmailAndPassword(auth, email.trim(), password);
    await updateProfile(cred.user, { displayName: name.trim() });
    await saveUserLearningDoc(cred.user.uid, {
      displayName: name.trim(),
      handle: makeHandle(name),
      enrolledCourses: ['python', 'dsa'],
      completedLessons: [],
      bookmarkedCourses: [],
      quizAnswers: {},
    });
  };

  const loginWithProvider = async (providerName: 'google' | 'github') => {
    if (!auth) throw new Error('Firebase Auth is not configured.');
    const provider = providerName === 'google' ? new GoogleAuthProvider() : new GithubAuthProvider();
    await signInWithPopup(auth, provider);
  };

  const sendPasswordReset = async (email: string) => {
    if (!auth) throw new Error('Firebase Auth is not configured.');
    await sendPasswordResetEmail(auth, email.trim());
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
    if (isFirebaseConfigured && auth) {
      await signOut(auth);
      return;
    }
    setState((prev) => ({
      ...prev,
      user: { ...prev.user, signedIn: false },
    }));
  };

  const toggleLessonComplete = (lessonId: string) => {
    const lesson = COURSES.flatMap((c) => c.modules.flatMap((m) => m.lessons)).find(
      (l) => l.id === lessonId
    );
    if (!lesson || lesson.availability === 'planned') return;
    setState((prev) => {
      const exists = prev.completedLessons.includes(lessonId);
      const completedLessons = exists
        ? prev.completedLessons.filter((id) => id !== lessonId)
        : [...prev.completedLessons, lessonId];
      persistLearningPatch(prev.user.uid, { completedLessons });
      return { ...prev, completedLessons };
    });
  };

  const toggleProblemComplete = (problemId: string) => {
    if (!COURSES.some((course) => course.codingProblems?.some((problem) => problem.id === problemId))) return;
    setState((prev) => {
      const exists = prev.completedProblems.includes(problemId);
      const completedProblems = exists
        ? prev.completedProblems.filter((id) => id !== problemId)
        : [...prev.completedProblems, problemId];
      persistLearningPatch(prev.user.uid, { completedProblems });
      return { ...prev, completedProblems };
    });
  };

  const enrollCourse = (courseSlug: string) => {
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
                message: `You enrolled in ${courseSlug.toUpperCase()} (local prototype state).`,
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
    setState((prev) => {
      const exists = prev.bookmarkedCourses.includes(courseSlug);
      const bookmarkedCourses = exists
        ? prev.bookmarkedCourses.filter((c) => c !== courseSlug)
        : [...prev.bookmarkedCourses, courseSlug];
      persistLearningPatch(prev.user.uid, { bookmarkedCourses });
      return { ...prev, bookmarkedCourses };
    });
  };

  const recordQuizAnswer = (questionId: string, selectedIndex: number, isCorrect: boolean) => {
    setState((prev) => {
      const quizAnswers = {
        ...prev.quizAnswers,
        [questionId]: { selectedIndex, isCorrect },
      };
      persistLearningPatch(prev.user.uid, { quizAnswers });
      return { ...prev, quizAnswers };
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
        void markNotificationReadInFirestore(prev.user.uid, id).catch((err) => {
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
        prev.notifications
          .filter((n) => !n.read)
          .forEach((n) => {
            void markNotificationReadInFirestore(prev.user.uid!, n.id).catch(() => {});
          });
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
            message: `Local prototype application submitted for ${app.role} at ${app.company}.`,
            time: 'Just now',
            read: false,
            link: '/internships/applications',
          },
          ...prev.notifications,
        ],
      };
    });
  };

  const updateApplicationStatus = (id: string, status: InternshipApplication['status']) => {
    if (isFirebaseConfigured && !isAdminClaim) return;
    if (isFirebaseConfigured && isAdminClaim) {
      void updateApplicationStatusInFirestore(id, status).catch((err) => {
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

  const resetDemoState = () => {
    if (isFirebaseConfigured) return;
    setState(DEFAULT_STATE);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // ignore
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
        enrollCourse,
        toggleBookmarkCourse,
        recordQuizAnswer,
        resetQuizAnswers,
        markNotificationRead,
        markAllNotificationsRead,
        applyToInternship,
        updateApplicationStatus,
        toggleFeatureFlag,
        updateCoursePricingTier,
        resetDemoState,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export function useAppState(): AppContextValue {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useAppState must be used inside AppProvider');
  return ctx;
}
