import { COURSES } from '../data/catalog';
import type { CodingProblem } from '../data/curriculumTypes';

export interface DailyChallengeEntry {
  problem: CodingProblem;
  courseSlug: string;
  courseTitle: string;
  lessonId: string;
  dateKey: string;
}

function getAllChallengeCandidates(): Omit<DailyChallengeEntry, 'dateKey'>[] {
  const entries: Omit<DailyChallengeEntry, 'dateKey'>[] = [];
  for (const course of COURSES) {
    const lessonForProblem = new Map<string, string>();
    for (const mod of course.modules) {
      for (const lesson of mod.lessons) {
        for (const pid of lesson.problemIds ?? []) {
          if (!lessonForProblem.has(pid)) lessonForProblem.set(pid, lesson.id);
        }
      }
    }
    const fallbackLesson = course.modules[0]?.lessons[0]?.id ?? '';
    for (const problem of course.codingProblems ?? []) {
      entries.push({
        problem,
        courseSlug: course.slug,
        courseTitle: course.title,
        lessonId: lessonForProblem.get(problem.id) ?? fallbackLesson,
      });
    }
  }
  return entries;
}

function hashString(str: string): number {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return Math.abs(h);
}

export function getTodayKey(date = new Date()): string {
  return date.toISOString().slice(0, 10);
}

export function getDailyChallenge(dateKey = getTodayKey()): DailyChallengeEntry | null {
  const pool = getAllChallengeCandidates();
  if (pool.length === 0) return null;
  const idx = hashString(`codeviz-daily-${dateKey}`) % pool.length;
  return { ...pool[idx], dateKey };
}

export function pickRandomChallenge(excludeId?: string, dateKey = getTodayKey()): DailyChallengeEntry | null {
  const pool = getAllChallengeCandidates();
  if (pool.length === 0) return null;
  const filtered = excludeId ? pool.filter((e) => e.problem.id !== excludeId) : pool;
  const source = filtered.length > 0 ? filtered : pool;
  const idx = Math.floor(Math.random() * source.length);
  return { ...source[idx], dateKey };
}
