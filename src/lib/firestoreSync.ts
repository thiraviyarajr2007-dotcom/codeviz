import type { InternshipApplication, NotificationItem } from '../state/AppContext';

export interface UserLearningDoc {
  displayName: string;
  handle: string;
  enrolledCourses: string[];
  completedLessons: string[];
  completedProblems: string[];
  verifiedProblems?: string[];
  activityDates?: string[];
  bookmarkedCourses: string[];
  quizAnswers: Record<string, { selectedIndex: number; isCorrect: boolean }>;
  updatedAt?: unknown;
}

type FirestoreBundle = {
  db: import('firebase/firestore').Firestore;
  fs: typeof import('firebase/firestore');
};

let firestoreBundle: Promise<FirestoreBundle | null> | null = null;

// Firebase is optional cloud sync. Load the SDK only when a configured build
// actually reads or writes data, so it never blocks the first paint.
function loadFirestore(): Promise<FirestoreBundle | null> {
  if (!firestoreBundle) {
    const loaded = Promise.all([import('./firebase'), import('firebase/firestore')])
      .then(([firebase, fs]): FirestoreBundle | null => {
        const db = firebase.db;
        return db ? { db, fs } : null;
      })
      .catch((error) => {
        firestoreBundle = null;
        throw error;
      });
    firestoreBundle = loaded;
    return loaded;
  }
  return firestoreBundle;
}

/**
 * Loads the signed-in user's single compact learning document (1 Firestore read).
 */
export async function loadUserLearningDoc(uid: string): Promise<UserLearningDoc | null> {
  const bundle = await loadFirestore();
  if (!bundle) return null;
  const { db, fs } = bundle;
  const snap = await fs.getDoc(fs.doc(db, 'users', uid));
  if (!snap.exists()) return null;
  return snap.data() as UserLearningDoc;
}

/**
 * Merges updated user learning state into `users/{uid}` without privileged fields.
 */
export async function saveUserLearningDoc(uid: string, payload: Partial<UserLearningDoc>): Promise<void> {
  const bundle = await loadFirestore();
  if (!bundle) return;
  const { db, fs } = bundle;
  await fs.setDoc(
    fs.doc(db, 'users', uid),
    {
      ...payload,
      updatedAt: fs.serverTimestamp(),
    },
    { merge: true }
  );
}

/**
 * Loads private per-user notifications from `users/{uid}/notifications`.
 */
export async function loadUserNotifications(uid: string): Promise<NotificationItem[]> {
  const bundle = await loadFirestore();
  if (!bundle) return [];
  const { db, fs } = bundle;
  const q = fs.query(fs.collection(db, 'users', uid, 'notifications'));
  const snap = await fs.getDocs(q);
  return snap.docs.map((d) => ({
    id: d.id,
    ...(d.data() as Omit<NotificationItem, 'id'>),
  }));
}

export async function markNotificationReadInFirestore(uid: string, notificationId: string): Promise<void> {
  const bundle = await loadFirestore();
  if (!bundle) return;
  const { db, fs } = bundle;
  await fs.updateDoc(fs.doc(db, 'users', uid, 'notifications', notificationId), { read: true });
}

/**
 * Submits an internship application to `internshipApplications`.
 */
export async function submitInternshipApplicationToFirestore(
  uid: string,
  app: Omit<InternshipApplication, 'id'>
): Promise<string | null> {
  const bundle = await loadFirestore();
  if (!bundle) return null;
  const { db, fs } = bundle;
  const docRef = await fs.addDoc(fs.collection(db, 'internshipApplications'), {
    ...app,
    applicantUid: uid,
    status: 'Submitted',
    createdAt: fs.serverTimestamp(),
  });
  return docRef.id;
}

/**
 * Loads internship applications owned by the signed-in student.
 */
export async function loadStudentApplications(uid: string): Promise<InternshipApplication[]> {
  const bundle = await loadFirestore();
  if (!bundle) return [];
  const { db, fs } = bundle;
  const q = fs.query(
    fs.collection(db, 'internshipApplications'),
    fs.where('applicantUid', '==', uid),
    fs.orderBy('appliedDate', 'desc')
  );
  const snap = await fs.getDocs(q);
  return snap.docs.map((d) => ({
    id: d.id,
    ...(d.data() as Omit<InternshipApplication, 'id'>),
  }));
}

/**
 * Admin-only: loads all internship applications (enforced by Firestore rules).
 */
export async function loadAllApplicationsForAdmin(): Promise<InternshipApplication[]> {
  const bundle = await loadFirestore();
  if (!bundle) return [];
  const { db, fs } = bundle;
  const snap = await fs.getDocs(fs.collection(db, 'internshipApplications'));
  return snap.docs.map((d) => ({
    id: d.id,
    ...(d.data() as Omit<InternshipApplication, 'id'>),
  }));
}

/**
 * Admin-only: updates an application status (enforced by Firestore rules).
 */
export async function updateApplicationStatusInFirestore(
  applicationId: string,
  status: InternshipApplication['status']
): Promise<void> {
  const bundle = await loadFirestore();
  if (!bundle) return;
  const { db, fs } = bundle;
  await fs.updateDoc(fs.doc(db, 'internshipApplications', applicationId), {
    status,
    updatedAt: fs.serverTimestamp(),
  });
}

/**
 * Submits a support request from FAQ & Support page.
 */
export async function submitSupportRequestToFirestore(
  uid: string,
  subject: string,
  message: string
): Promise<void> {
  const bundle = await loadFirestore();
  if (!bundle) return;
  const { db, fs } = bundle;
  await fs.addDoc(fs.collection(db, 'supportRequests'), {
    userUid: uid,
    subject,
    message,
    createdAt: fs.serverTimestamp(),
  });
}
