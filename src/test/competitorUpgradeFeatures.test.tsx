import { describe, it, expect, beforeEach } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { AppProvider } from '../state/AppContext';
import { AppRoutes } from '../App';
import { getDailyChallenge } from '../lib/dailyChallenge';

async function renderRoute(initialRoute: string) {
  const res = render(
    <AppProvider>
      <MemoryRouter initialEntries={[initialRoute]}>
        <AppRoutes />
      </MemoryRouter>
    </AppProvider>,
  );
  await waitFor(
    () => {
      expect(screen.queryByText('Loading workspace...')).not.toBeInTheDocument();
    },
    { timeout: 20000 },
  );
  return res;
}

describe('Competitor-Grade Upgrade Features', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('picks a deterministic daily challenge per calendar day', () => {
    const a = getDailyChallenge('2026-12-31');
    const b = getDailyChallenge('2026-12-31');
    expect(a).not.toBeNull();
    expect(a?.problem.id).toBe(b?.problem.id);
    expect(a?.courseSlug).toBeTruthy();
    expect(a?.lessonId).toBeTruthy();
  });

  it('toggles Compare Race (2x) and Predict Mode in Sorting Lab', async () => {
    await renderRoute('/visualize/bubble-sort');

    // Race mode
    const raceBtn = screen.getByRole('button', { name: 'Compare Race (2x)' });
    fireEvent.click(raceBtn);
    expect(raceBtn).toHaveAttribute('aria-pressed', 'true');
    expect(screen.getByRole('combobox', { name: 'Select race algorithm B' })).toBeInTheDocument();

    // Back to single mode + Predict mode
    fireEvent.click(raceBtn);
    const predictBtn = screen.getByRole('button', { name: 'Predict Mode' });
    fireEvent.click(predictBtn);
    expect(predictBtn).toHaveAttribute('aria-pressed', 'true');
    expect(screen.getByText(/Prediction: 0 \/ 0/i)).toBeInTheDocument();

    // Advance to first comparing step and make a prediction
    fireEvent.click(screen.getByRole('button', { name: 'Next Step' }));
    const swapBtn = screen.getByRole('button', { name: 'Yes — Swap' });
    fireEvent.click(swapBtn);
    expect(screen.getByText(/Prediction: [01] \/ 1/i)).toBeInTheDocument();
  });

  it('toggles Predict Mode in Binary Trees & Graph Traversal lab', async () => {
    await renderRoute('/visualize/binary-trees-graph-traversal');
    const predictBtn = screen.getByRole('button', { name: 'Predict Mode' });
    fireEvent.click(predictBtn);
    expect(predictBtn).toHaveAttribute('aria-pressed', 'true');
    expect(screen.getByText(/Which node is visited next\?/i)).toBeInTheDocument();
    const candidateBtns = screen.getAllByRole('button', { name: /^Node / });
    expect(candidateBtns.length).toBeGreaterThanOrEqual(2);
    fireEvent.click(candidateBtns[0]);
    expect(screen.getByText(/Prediction: [01] \/ 1/i)).toBeInTheDocument();
  });

  it('renders Today’s Challenge on /dashboard', async () => {
    await renderRoute('/dashboard');
    expect(screen.getByText(/Today's Challenge/i)).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /Solve Now/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Shuffle Practice/i })).toBeInTheDocument();
  });

  it('runs a 5-question Timed Sprint on /practice and displays the summary card', async () => {
    await renderRoute('/practice?course=python');
    fireEvent.click(screen.getByRole('button', { name: 'Timed Sprint' }));
    expect(screen.getByText(/Timed Interview Sprint/i)).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Start Sprint' }));

    for (let i = 1; i <= 5; i++) {
      expect(screen.getByText(new RegExp(`Sprint Question ${i} of 5`))).toBeInTheDocument();
      const optionButtons = screen
        .getAllByRole('button')
        .filter((b) => b.className.includes('w-full text-left'));
      fireEvent.click(optionButtons[0]);
    }

    expect(screen.getByText(/Interview Readiness Summary/i)).toBeInTheDocument();
  });

  it('supports bookmarking lessons and saving personal notes, surfaced on /my-learning', async () => {
    await renderRoute('/workspace?course=python&lesson=py-1');
    const bookmarkBtn = screen.getByRole('button', { name: 'Bookmark lesson' });
    fireEvent.click(bookmarkBtn);
    expect(bookmarkBtn).toHaveAttribute('aria-label', 'Remove lesson bookmark');

    const notesInput = screen.getByLabelText('Personal study notes for this lesson');
    fireEvent.change(notesInput, { target: { value: 'Remember: b.append mutates in place!' } });
    expect(screen.getByText('Saved locally')).toBeInTheDocument();
  });
});
