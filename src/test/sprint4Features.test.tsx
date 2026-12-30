import { describe, it, expect, beforeEach } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { AppProvider } from '../state/AppContext';
import { PracticeQuizPage } from '../pages/PracticeQuizPage';
import { InternshipOpportunitiesPage } from '../pages/InternshipOpportunitiesPage';
import { MyLearningPage } from '../pages/MyLearningPage';
import { QUIZ_QUESTIONS } from '../data/catalog';

function renderWithApp(ui: React.ReactElement, route = '/') {
  return render(
    <AppProvider>
      <MemoryRouter initialEntries={[route]}>{ui}</MemoryRouter>
    </AppProvider>
  );
}

describe('Sprint 4 Quiz Review, Readiness Bar & Certificate Modal', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('PracticeQuizPage filters by Mistakes, supports Try Again, and links to visualizer', () => {
    const firstQ = QUIZ_QUESTIONS[0];
    const wrongIdx = firstQ.correctIndex === 0 ? 1 : 0;

    renderWithApp(<PracticeQuizPage />, '/practice');

    const radios = screen.getAllByRole('radio');
    fireEvent.click(radios[wrongIdx]);
    fireEvent.click(screen.getByRole('button', { name: 'Check Answer' }));

    expect(screen.getByText(/Not quite — here is why:/i)).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /Explore in Visualizer/i })).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /Mistakes \(1\)/i }));
    expect(screen.getByText('Question 1 of 1')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Try Again' }));
    expect(screen.getByRole('button', { name: 'Check Answer' })).toBeInTheDocument();
  });

  it('InternshipOpportunitiesPage renders skill readiness progressbar with valid aria-valuenow', () => {
    renderWithApp(<InternshipOpportunitiesPage />, '/internships');
    const bars = screen.getAllByRole('progressbar');
    expect(bars.length).toBeGreaterThan(0);
    const val = Number(bars[0].getAttribute('aria-valuenow'));
    expect(val).toBeGreaterThanOrEqual(0);
    expect(val).toBeLessThanOrEqual(100);
  });

  it('CourseCertificateModal opens from MyLearningPage, displays learner & track, and closes on Escape', () => {
    renderWithApp(<MyLearningPage />, '/my-learning');
    const certButtons = screen.getAllByRole('button', { name: 'Certificate' });
    fireEvent.click(certButtons[0]);

    const dialog = screen.getByRole('dialog');
    expect(dialog).toBeInTheDocument();
    expect(dialog).toHaveTextContent('Aarav Sharma');
    expect(dialog).toHaveTextContent('Python Programming');

    fireEvent.keyDown(window, { key: 'Escape' });
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });
});
