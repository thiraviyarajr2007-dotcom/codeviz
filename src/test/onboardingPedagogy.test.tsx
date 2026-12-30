import { describe, it, expect, beforeEach } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { AppProvider } from '../state/AppContext';
import { ThemeProvider } from '../state/ThemeContext';
import { AllCoursesPage } from '../pages/AllCoursesPage';
import { LegacyLessonWorkspacePage } from '../pages/LegacyLessonWorkspacePage';
import { LegacyCourseDetailsPage } from '../pages/LegacyCourseDetailsPage';
import { StudentDashboardPage } from '../pages/StudentDashboardPage';
import { PracticeQuizPage } from '../pages/PracticeQuizPage';
import { FaqSupportPage } from '../pages/FaqSupportPage';
import { GLOSSARY } from '../data/glossary';
import { COURSES, QUIZ_QUESTIONS } from '../data/catalog';

describe('Onboarding Clarity, Glossary & Pedagogy Fixes', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('glossary includes Big-O Notation, Variable Rebinding, LIFO, and Pyodide in plain English', () => {
    const terms = GLOSSARY.map((g) => g.term);
    expect(terms).toContain('Big-O Notation');
    expect(terms).toContain('Variable Rebinding');
    expect(terms).toContain('LIFO (Last-In, First-Out)');
    expect(terms).toContain('Pyodide (Browser Python Sandbox)');
  });

  it('catalog cards label lessons clearly instead of bare "available" and explain course hierarchy', () => {
    render(
      <ThemeProvider>
        <AppProvider>
          <MemoryRouter initialEntries={['/courses']}>
            <AllCoursesPage />
          </MemoryRouter>
        </AppProvider>
      </ThemeProvider>
    );

    expect(screen.getByText(/Each track groups lessons into modules across skill sections/i)).toBeInTheDocument();
    expect(screen.getByText('36 lessons')).toBeInTheDocument();
  });

  it('workspace renders Recommended Path stepper, Glossary, Study Guide, and explicit DSA binary search transition', () => {
    render(
      <ThemeProvider>
        <AppProvider>
          <MemoryRouter initialEntries={['/workspace?course=dsa&lesson=dsa-6']}>
            <LegacyLessonWorkspacePage />
          </MemoryRouter>
        </AppProvider>
      </ThemeProvider>
    );

    expect(screen.getByLabelText('Recommended learning path')).toBeInTheDocument();
    expect(screen.getAllByText(/Plain-language glossary/i).length).toBeGreaterThanOrEqual(1);
    expect(screen.getByText(/Track study guide/i)).toBeInTheDocument();
    expect(screen.getByText(/locate\(\) below shows an O\(n\) linear scan baseline/i)).toBeInTheDocument();
  });

  it('explains section difficulty levels on LegacyCourseDetailsPage and places Guest Demo notice inside Dashboard progress card', () => {
    render(
      <ThemeProvider>
        <AppProvider>
          <MemoryRouter initialEntries={['/courses/dsa']}>
            <Routes>
              <Route path="/courses/:slug" element={<LegacyCourseDetailsPage />} />
            </Routes>
          </MemoryRouter>
        </AppProvider>
      </ThemeProvider>
    );
    expect(screen.getByText(/Extra High \(Capstone · builds on earlier sections\)/i)).toBeInTheDocument();

    const { container } = render(
      <ThemeProvider>
        <AppProvider>
          <MemoryRouter initialEntries={['/dashboard']}>
            <StudentDashboardPage />
          </MemoryRouter>
        </AppProvider>
      </ThemeProvider>
    );
    const resumePanel = container.querySelector('.cv6-resume');
    expect(resumePanel?.textContent).toContain('Guest Demo Mode');
    expect(resumePanel?.textContent).toContain('Start Fresh (0%)');
  });

  it('PracticeQuizPage shows mutation vs rebinding reference diagram and FaqSupportPage clarifies local demo beside submit', () => {
    const aliasQ = QUIZ_QUESTIONS.find(
      (q) => /rebinding|moves label/i.test(q.explanation) || /b\.append\(3\)/i.test(q.codeSnippet)
    );
    expect(aliasQ).toBeDefined();

    const course = COURSES.find((c) => c.slug === aliasQ!.courseSlug)!;
    const modQuestions = QUIZ_QUESTIONS.filter((q) => q.courseSlug === course.slug && q.moduleId === aliasQ!.moduleId);
    const idx = modQuestions.findIndex((q) => q.id === aliasQ!.id);

    render(
      <ThemeProvider>
        <AppProvider>
          <MemoryRouter initialEntries={[`/practice?course=${course.slug}&module=${aliasQ!.moduleId}`]}>
            <PracticeQuizPage />
          </MemoryRouter>
        </AppProvider>
      </ThemeProvider>
    );

    if (idx > 0) {
      fireEvent.click(screen.getAllByRole('button', { name: new RegExp(`^Q${idx + 1}:`) })[0]);
    }
    fireEvent.click(screen.getAllByRole('radio')[0]);
    fireEvent.click(screen.getByRole('button', { name: 'Check Answer' }));
    expect(screen.getByText(/Reference diagram: Mutation vs\. Rebinding/i)).toBeInTheDocument();

    render(
      <ThemeProvider>
        <AppProvider>
          <MemoryRouter initialEntries={['/support']}>
            <FaqSupportPage />
          </MemoryRouter>
        </AppProvider>
      </ThemeProvider>
    );
    expect(screen.getByText(/Local demo only — validates inputs here without sending tickets to a server/i)).toBeInTheDocument();
  });
});
