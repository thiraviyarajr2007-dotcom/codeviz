import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { ProblemFilterBar } from '../components/ProblemFilterBar';
import { PilotFeedbackWidget, OPEN_PILOT_FEEDBACK_EVENT } from '../components/PilotFeedbackWidget';
import { AppProvider } from '../state/AppContext';

describe('Sprint 20Q Regression Suite', () => {
  it('ProblemFilterBar renders difficulty/status filters and calls onReset', () => {
    const onDifficultyChange = vi.fn();
    const onStatusChange = vi.fn();
    const onReset = vi.fn();

    render(
      <ProblemFilterBar
        difficulty="hard"
        status="verified"
        onDifficultyChange={onDifficultyChange}
        onStatusChange={onStatusChange}
        totalCount={25}
        filteredCount={0}
        onReset={onReset}
      />
    );

    expect(screen.getByText('Showing 0 of 25 coding problems')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'easy' }));
    expect(onDifficultyChange).toHaveBeenCalledWith('easy');

    fireEvent.click(screen.getByRole('button', { name: 'Reset Filters' }));
    expect(onReset).toHaveBeenCalledTimes(1);
  });

  it('PilotFeedbackWidget opens dialog on event and targets nexciti.official@gmail.com', () => {
    render(
      <AppProvider>
        <MemoryRouter initialEntries={['/courses']}>
          <PilotFeedbackWidget />
        </MemoryRouter>
      </AppProvider>
    );

    fireEvent(window, new CustomEvent(OPEN_PILOT_FEEDBACK_EVENT));
    expect(screen.getByRole('dialog')).toBeInTheDocument();
    expect(screen.getByText('Pilot Feedback')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /nexciti\.official@gmail\.com/i })).toBeInTheDocument();
  });
});
