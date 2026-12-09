// @vitest-environment node
import fs from 'node:fs';
import path from 'node:path';
import { describe, it, beforeAll, afterAll, beforeEach } from 'vitest';
import {
  initializeTestEnvironment,
  assertFails,
  assertSucceeds,
  RulesTestEnvironment,
} from '@firebase/rules-unit-testing';
import { doc, getDoc, setDoc, updateDoc } from 'firebase/firestore';

const RUN_EMULATOR_TESTS = Boolean(process.env.FIRESTORE_EMULATOR_HOST);

describe.skipIf(!RUN_EMULATOR_TESTS)('Firestore Security Rules (Emulator)', () => {
  let testEnv: RulesTestEnvironment;

  beforeAll(async () => {
    const rules = fs.readFileSync(path.resolve(process.cwd(), 'firestore.rules'), 'utf8');
    const [host, portStr] = (process.env.FIRESTORE_EMULATOR_HOST || '127.0.0.1:8080').split(':');
    testEnv = await initializeTestEnvironment({
      projectId: 'codeviz-rules-test',
      firestore: {
        rules,
        host,
        port: Number(portStr),
      },
    });
  });

  beforeEach(async () => {
    await testEnv.clearFirestore();
  });

  afterAll(async () => {
    await testEnv.cleanup();
  });

  it('allows a user to read and write their own learning doc without privileged fields', async () => {
    const aliceDb = testEnv.authenticatedContext('alice').firestore();
    await assertSucceeds(
      setDoc(doc(aliceDb, 'users', 'alice'), {
        displayName: 'Alice',
        completedLessons: ['py-1'],
      })
    );
    await assertSucceeds(getDoc(doc(aliceDb, 'users', 'alice')));
  });

  it('denies a user from writing privileged role/admin fields or reading another user doc', async () => {
    const aliceDb = testEnv.authenticatedContext('alice').firestore();
    await assertFails(
      setDoc(doc(aliceDb, 'users', 'alice'), {
        displayName: 'Alice',
        admin: true,
      })
    );
    await assertFails(getDoc(doc(aliceDb, 'users', 'bob')));
  });

  it('enforces admin custom claim for course writes and application status updates', async () => {
    const studentDb = testEnv.authenticatedContext('student1').firestore();
    const adminDb = testEnv.authenticatedContext('admin1', { admin: true }).firestore();

    await assertFails(
      setDoc(doc(studentDb, 'courses', 'python'), { title: 'Hacked' })
    );
    await assertSucceeds(
      setDoc(doc(adminDb, 'courses', 'python'), { title: 'Python Programming' })
    );

    await assertSucceeds(
      setDoc(doc(studentDb, 'internshipApplications', 'app1'), {
        applicantUid: 'student1',
        applicantName: 'Student One',
        applicantEmail: 's1@example.com',
        company: 'NexaCloud',
        role: 'Intern',
        location: 'Remote',
        track: 'C Pointers',
        status: 'Submitted',
        appliedDate: 'Dec 09, 2026',
      })
    );

    await assertFails(
      updateDoc(doc(studentDb, 'internshipApplications', 'app1'), { status: 'Shortlisted' })
    );
    await assertSucceeds(
      updateDoc(doc(adminDb, 'internshipApplications', 'app1'), { status: 'Shortlisted' })
    );
  });
});
