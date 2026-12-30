import { describe, expect, it } from 'vitest'
import type { AppState } from '../state/AppContext'
import { mergeGuest, readGuest } from '../state/guestProgress'

const answer = { selectedIndex: 1, isCorrect: true }
const base: AppState = {
  user: { name: 'Guest', email: '', handle: '', role: 'student', signedIn: false },
  completedLessons: ['py-3'], completedProblems: [], verifiedProblems: [], activityDates: [], bookmarkedCourses: [], enrolledCourses: [],
  quizAnswers: { old: answer }, notifications: [], applications: [], featureFlags: [], coursePricing: [],
}

describe('guest progress', () => {
  it('keeps independent edits even without a storage event', () => {
    const a = { ...base, completedLessons: ['py-3', 'py-7'], bookmarkedCourses: ['python'] }
    const b = { ...base, completedLessons: [], completedProblems: ['py-p01'] }
    for (const result of [mergeGuest(base, a, b), mergeGuest(base, b, a)]) {
      expect(result.completedLessons).toEqual(['py-7'])
      expect(result.bookmarkedCourses).toEqual(['python'])
      expect(result.completedProblems).toEqual(['py-p01'])
    }
  })
  it('clears only the answers known to the resetting tab', () => {
    const latest = { ...base, quizAnswers: { old: answer, new: answer } }
    expect(mergeGuest(base, { ...base, quizAnswers: {} }, latest).quizAnswers).toEqual({ new: answer })
  })
  it('repairs invalid fields without inventing progress or discarding valid IDs', () => {
    const raw = JSON.stringify({ completedLessons: null, completedProblems: [null, 'p', 'p'], quizAnswers: { bad: null, good: answer } })
    const result = readGuest(raw, base)
    expect(result.repaired).toBe(true)
    expect(result.state.completedLessons).toEqual([])
    expect(result.state.completedProblems).toEqual(['p'])
    expect(result.state.quizAnswers).toEqual({ good: answer })
    expect(readGuest(JSON.stringify(result.state), base).repaired).toBe(false)
  })
  it('distinguishes absent storage from unreadable records', () => {
    expect(readGuest(null, base).state).toBe(base)
    for (const raw of ['null', '{', '[]', 'false']) expect(() => readGuest(raw, base)).toThrow()
  })
})
