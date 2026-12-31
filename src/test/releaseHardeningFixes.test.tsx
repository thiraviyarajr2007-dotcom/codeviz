import { describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { readGuest } from '../state/guestProgress';
import { AppProvider } from '../state/AppContext';
import { ThemeProvider } from '../state/ThemeContext';
import { LessonWorkspacePage } from '../pages/LessonWorkspacePage';
import { PracticeQuizPage } from '../pages/PracticeQuizPage';

const baseState = {
  user: { name: 'Test User', email: 'test@example.com', role: 'student' as const },
  completedLessons: [],
  completedProblems: [],
  verifiedProblems: [],
  activityDates: [],
  bookmarkedCourses: [],
  bookmarkedLessons: [],
  enrolledCourses: [],
  lessonNotes: {},
  quizAnswers: {},
  notifications: [],
  internshipApplications: [],
  featureFlags: [],
  coursePricing: [],
};

describe('releaseHardeningFixes', () => {
  it('sanitizes prototype-pollution keys and caps lesson notes at 4000 chars in readGuest', () => {
    const raw = JSON.stringify({
      ...baseState,
      bookmarkedLessons: ['py-1', 'py-3', 'py-1', ''],
      lessonNotes: {
        'py-1': 'a'.repeat(4500),
        __proto__: 'evil',
        constructor: 'evil',
        prototype: 'evil',
      },
      quizAnswers: {
        'checkpoint:py-3': { selectedIndex: 1, isCorrect: true },
        constructor: { selectedIndex: 0, isCorrect: false },
      },
    });

    const { state, repaired } = readGuest(raw, baseState as never);
    expect(repaired).toBe(true);
    expect(state.bookmarkedLessons).toEqual(['py-1', 'py-3']);
    expect(state.lessonNotes?.['py-1']).toHaveLength(4000);
    expect(Object.prototype.hasOwnProperty.call(state.lessonNotes ?? {}, '__proto__')).toBe(false);
    expect(Object.prototype.hasOwnProperty.call(state.lessonNotes ?? {}, 'constructor')).toBe(false);
    expect(Object.prototype.hasOwnProperty.call(state.lessonNotes ?? {}, 'prototype')).toBe(false);
    expect(state.quizAnswers['checkpoint-py-3']).toEqual({ selectedIndex: 1, isCorrect: true });
    expect(Object.prototype.hasOwnProperty.call(state.quizAnswers, 'constructor')).toBe(false);
  });

  it('renders Bookmark toggle and My Study Notes drawer on /workspace?course=python&lesson=py-3', async () => {
    render(
      <ThemeProvider>
        <AppProvider>
          <MemoryRouter initialEntries={['/workspace?course=python&lesson=py-3']}>
            <LessonWorkspacePage />
          </MemoryRouter>
        </AppProvider>
      </ThemeProvider>
    );

    const bookmarkBtn = await screen.findByRole('button', { name: /Bookmark lesson/i });
    expect(bookmarkBtn).toHaveAttribute('aria-pressed', 'false');
    fireEvent.click(bookmarkBtn);
    expect(await screen.findByRole('button', { name: /Bookmarked/i })).toHaveAttribute('aria-pressed', 'true');

    const notesInput = screen.getByLabelText(/My Study Notes for/i);
    fireEvent.change(notesInput, { target: { value: 'Aliasing shares the same object reference.' } });
    expect(notesInput).toHaveValue('Aliasing shares the same object reference.');
  });

  it('starts Timed Sprint on /practice and unmounts cleanly with no console errors', async () => {
    const errorSpy = vi.spyOn(console, 'error').mockImplementation(() => {});
    const { unmount } = render(
      <ThemeProvider>
        <AppProvider>
          <MemoryRouter initialEntries={['/practice']}>
            <PracticeQuizPage />
          </MemoryRouter>
        </AppProvider>
      </ThemeProvider>
    );

    const sprintBtn = screen.getByRole('button', { name: /Timed Sprint/i });
    fireEvent.click(sprintBtn);
    unmount();
    expect(errorSpy).not.toHaveBeenCalled();
    errorSpy.mockRestore();
  });
});
