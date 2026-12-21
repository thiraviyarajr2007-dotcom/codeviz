import React from 'react';
import { act, render, screen, fireEvent, waitFor } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
const mocks = vi.hoisted(() => ({ callback: null as null | ((user: any) => Promise<void>), save: vi.fn(), load: vi.fn() }));
vi.mock('../lib/firebaseConfig', () => ({ isFirebaseConfigured: true }));
vi.mock('../lib/firebase', () => ({ auth: {}, isFirebaseConfigured: true }));
vi.mock('firebase/auth', () => ({
  onAuthStateChanged: (_auth: unknown, callback: typeof mocks.callback) => { mocks.callback = callback; return () => {}; },
  createUserWithEmailAndPassword: vi.fn(), GithubAuthProvider: vi.fn(), GoogleAuthProvider: vi.fn(),
  sendPasswordResetEmail: vi.fn(), signInWithEmailAndPassword: vi.fn(), signInWithPopup: vi.fn(), signOut: vi.fn(), updateProfile: vi.fn(),
}));
vi.mock('../lib/firestoreSync', () => ({
  loadUserLearningDoc: mocks.load, saveUserLearningDoc: mocks.save,
  loadUserNotifications: async () => [], loadStudentApplications: async () => [], loadAllApplicationsForAdmin: async () => [],
  markNotificationReadInFirestore: vi.fn(), updateApplicationStatusInFirestore: vi.fn(),
}));
import { AppProvider, useAppState } from '../state/AppContext';
function Probe() {
  const { state, resetDemoState, toggleProblemComplete } = useAppState();
  return <><pre data-testid="state">{JSON.stringify(state)}</pre><button onClick={resetDemoState}>Reset demo</button><button onClick={() => toggleProblemComplete('sql-prob-3')}>Complete</button></>;
}
const user = (uid: string) => ({ uid, displayName: uid, email: `${uid}@example.test`, getIdTokenResult: async () => ({ claims: {} }) });
describe('Configured account isolation', () => {
  it('does not seed demo records, syncs completion, and clears account state on logout', async () => {
    mocks.load.mockResolvedValue({ completedLessons: [], completedProblems: [], enrolledCourses: [], bookmarkedCourses: [], quizAnswers: {} });
    mocks.save.mockResolvedValue(undefined);
    render(<AppProvider><Probe /></AppProvider>);
    expect(screen.getByTestId('state')).not.toHaveTextContent('Aarav');
    await waitFor(() => expect(mocks.callback).toBeTypeOf('function'));
    await act(async () => { await mocks.callback!(user('alice')); });
    fireEvent.click(screen.getByText('Complete'));
    await waitFor(() => expect(mocks.save).toHaveBeenCalledWith('alice', { completedProblems: ['sql-prob-3'] }));
    fireEvent.click(screen.getByText('Reset demo'));
    expect(screen.getByTestId('state')).toHaveTextContent('alice');
    await act(async () => { await mocks.callback!(null); });
    expect(screen.getByTestId('state')).not.toHaveTextContent('alice');
    expect(screen.getByTestId('state')).not.toHaveTextContent('sql-prob-3');
  });
  it('ignores a stale account load that finishes after logout', async () => {
    let resolve!: (value: unknown) => void;
    mocks.load.mockImplementation(() => new Promise(done => { resolve = done; }));
    render(<AppProvider><Probe /></AppProvider>);
    await waitFor(() => expect(mocks.callback).toBeTypeOf('function'));
    let pending!: Promise<void>;
    await act(async () => { pending = mocks.callback!(user('alice')); });
    await waitFor(() => expect(resolve).toBeTypeOf('function'));
    await act(async () => { await mocks.callback!(null); resolve({ displayName: 'alice' }); await pending; });
    expect(screen.getByTestId('state')).not.toHaveTextContent('alice');
  });
});
