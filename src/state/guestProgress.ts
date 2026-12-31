import type { AppState } from './AppContext'

const UNSAFE_KEYS = new Set(['__proto__', 'constructor', 'prototype'])

const lists = ['completedLessons', 'completedProblems', 'verifiedProblems', 'activityDates', 'bookmarkedCourses', 'bookmarkedLessons', 'enrolledCourses'] as const

export function readGuest(raw: string | null, defaults: AppState) {
  if (raw === null) return { state: defaults, repaired: false }
  const data = JSON.parse(raw)
  if (!data || Array.isArray(data) || typeof data !== 'object') throw Error('Invalid guest record')
  const state: AppState = { ...defaults, ...data }
  let repaired = false
  for (const key of lists) {
    const values = state[key]
    const valid = Array.isArray(values) ? values.filter(id => typeof id === 'string' && id.trim()) : []
    if (!Array.isArray(values) || valid.length !== values.length) repaired = true
    state[key] = [...new Set(valid)]
  }
  const answers = state.quizAnswers
  if (!answers || typeof answers !== 'object' || Array.isArray(answers)) {
    state.quizAnswers = {}
    repaired = true
  } else {
    state.quizAnswers = {}
    for (const [id, answer] of Object.entries(answers)) {
      if (UNSAFE_KEYS.has(id)) { repaired = true; continue }
      if (answer && Number.isInteger(answer.selectedIndex) && typeof answer.isCorrect === 'boolean') {
        const normalizedId = id.startsWith('checkpoint:') ? `checkpoint-${id.slice('checkpoint:'.length)}` : id
        if (UNSAFE_KEYS.has(normalizedId)) { repaired = true; continue }
        if (normalizedId !== id) repaired = true
        if (!(normalizedId in state.quizAnswers) || normalizedId === id) {
          state.quizAnswers[normalizedId] = answer
        }
      } else repaired = true
    }
  }
  const notes = state.lessonNotes
  if (!notes || typeof notes !== 'object' || Array.isArray(notes)) {
    state.lessonNotes = {}
    repaired = true
  } else {
    state.lessonNotes = {}
    for (const [id, text] of Object.entries(notes)) {
      if (UNSAFE_KEYS.has(id)) { repaired = true; continue }
      if (typeof text === 'string' && id.trim()) {
        state.lessonNotes[id] = text.slice(0, 4000)
      } else repaired = true
    }
  }
  return { state, repaired }
}

// Apply only edits made since this tab last successfully read or saved.
// A union alone would resurrect lessons unchecked in another tab.
export function mergeGuest(base: AppState, local: AppState, latest: AppState): AppState {
  const next = { ...latest }
  for (const key of Object.keys(local) as (keyof AppState)[]) {
    if (JSON.stringify(local[key]) !== JSON.stringify(base[key])) Object.assign(next, { [key]: local[key] })
  }
  for (const key of lists) {
    const previous = new Set(base[key])
    const current = new Set(local[key])
    const merged = new Set(latest[key])
    for (const id of previous) if (!current.has(id)) merged.delete(id)
    for (const id of current) if (!previous.has(id)) merged.add(id)
    next[key] = [...merged]
  }
  next.quizAnswers = { ...latest.quizAnswers }
  for (const id of Object.keys(base.quizAnswers)) {
    if (!Object.prototype.hasOwnProperty.call(local.quizAnswers, id)) delete next.quizAnswers[id]
  }
  for (const [id, value] of Object.entries(local.quizAnswers)) {
    if (JSON.stringify(value) !== JSON.stringify(base.quizAnswers[id])) next.quizAnswers[id] = value
  }
  next.lessonNotes = { ...(latest.lessonNotes ?? {}) }
  for (const id of Object.keys(base.lessonNotes ?? {})) {
    if (!Object.prototype.hasOwnProperty.call(local.lessonNotes ?? {}, id)) delete next.lessonNotes[id]
  }
  for (const [id, value] of Object.entries(local.lessonNotes ?? {})) {
    if (value !== (base.lessonNotes ?? {})[id]) next.lessonNotes[id] = value
  }
  return next
}
