import {
  collection,
  doc,
  getDoc,
  getDocs,
  orderBy,
  query,
  setDoc,
  addDoc,
  updateDoc,
  where,
  serverTimestamp,
} from 'firebase/firestore';
import { db } from './firebase';
import type { InternshipApplication, NotificationItem } from '../state/AppContext';

export interface UserLearningDoc {
  displayName: string;
  handle: string;
  enrolledCourses: string[];
  completedLessons: string[];
  completedProblems: string[];
  bookmarkedCourses: string[];
  quizAnswers: Record<string, { selectedIndex: number; isCorrect: boolean }>;
  updatedAt?: unknown;
}

/**
 * Loads the signed-in user's single compact learning document (1 Firestore read).
 */
export async function loadUserLearningDoc(uid: string): Promise<UserLearningDoc | null> {
  if (!db) return null;
  const ref = doc(db, 'users', uid);
  const snap = await getDoc(ref);
  if (!snap.exists()) return null;
  return snap.data() as UserLearningDoc;
}

/**
 * Merges updated user learning state into `users/{uid}` without privileged fields.
 */
export async function saveUserLearningDoc(uid: string, payload: Partial<UserLearningDoc>): Promise<void> {
  if (!db) return;
  const ref = doc(db, 'users', uid);
  await setDoc(
    ref,
    {
      ...payload,
      updatedAt: serverTimestamp(),
    },
    { merge: true }
  );
}

/**
 * Loads private per-user notifications from `users/{uid}/notifications`.
 */
export async function loadUserNotifications(uid: string): Promise<NotificationItem[]> {
  if (!db) return [];
  const q = query(collection(db, 'users', uid, 'notifications'));
  const snap = await getDocs(q);
  return snap.docs.map((d) => ({
    id: d.id,
    ...(d.data() as Omit<NotificationItem, 'id'>),
  }));
}

export async function markNotificationReadInFirestore(uid: string, notificationId: string): Promise<void> {
  if (!db) return;
  const ref = doc(db, 'users', uid, 'notifications', notificationId);
  await updateDoc(ref, { read: true });
}

/**
 * Submits an internship application to `internshipApplications`.
 */
export async function submitInternshipApplicationToFirestore(
  uid: string,
  app: Omit<InternshipApplication, 'id'>
): Promise<string | null> {
  if (!db) return null;
  const docRef = await addDoc(collection(db, 'internshipApplications'), {
    ...app,
    applicantUid: uid,
    status: 'Submitted',
    createdAt: serverTimestamp(),
  });
  return docRef.id;
}

/**
 * Loads internship applications owned by the signed-in student.
 */
export async function loadStudentApplications(uid: string): Promise<InternshipApplication[]> {
  if (!db) return [];
  const q = query(
    collection(db, 'internshipApplications'),
    where('applicantUid', '==', uid),
    orderBy('appliedDate', 'desc')
  );
  const snap = await getDocs(q);
  return snap.docs.map((d) => ({
    id: d.id,
    ...(d.data() as Omit<InternshipApplication, 'id'>),
  }));
}

/**
 * Admin-only: loads all internship applications (enforced by Firestore rules).
 */
export async function loadAllApplicationsForAdmin(): Promise<InternshipApplication[]> {
  if (!db) return [];
  const snap = await getDocs(collection(db, 'internshipApplications'));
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
  if (!db) return;
  await updateDoc(doc(db, 'internshipApplications', applicationId), {
    status,
    updatedAt: serverTimestamp(),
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
  if (!db) return;
  await addDoc(collection(db, 'supportRequests'), {
    userUid: uid,
    subject,
    message,
    createdAt: serverTimestamp(),
  });
}
