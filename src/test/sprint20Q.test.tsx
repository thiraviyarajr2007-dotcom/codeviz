import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { ProblemFilterBar } from '../components/ProblemFilterBar';
import { PilotFeedbackWidget } from '../components/PilotFeedbackWidget';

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

  it('PilotFeedbackWidget opens dialog on click', () => {
    render(
      <MemoryRouter initialEntries={['/courses']}>
        <PilotFeedbackWidget />
      </MemoryRouter>
    );

    fireEvent.click(screen.getByRole('button', { name: 'Send pilot feedback' }));
    expect(screen.getByRole('dialog')).toBeInTheDocument();
    expect(screen.getByText('College Pilot Feedback')).toBeInTheDocument();
  });
});
