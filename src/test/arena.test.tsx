import { describe, it, expect, beforeEach } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { AppProvider } from '../state/AppContext';
import { AppRoutes } from '../App';
import {
  calculateArenaScore,
  formatArenaTime,
  getComboMultiplier,
  validateSqlTableOutput,
} from '../engine/arenaEngine';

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

describe('Arena Engine Unit Tests', () => {
  it('computes combo multipliers according to the GDD tiers', () => {
    expect(getComboMultiplier(1)).toBe(1);
    expect(getComboMultiplier(2)).toBe(1);
    expect(getComboMultiplier(3)).toBe(1.5);
    expect(getComboMultiplier(5)).toBe(2);
    expect(getComboMultiplier(8)).toBe(3);
    expect(getComboMultiplier(11)).toBe(4);
  });

  it('calculates multi-dimensional scores for Time Attack vs Zen Mode with hint deductions', () => {
    const zen = calculateArenaScore({
      baseXp: 250,
      correctnessPct: 100,
      understandingPct: 100,
      efficiencyPct: 100,
      executionPct: 100,
      speedPct: 10,
      mode: 'zen',
      hintsUsedLevels: [],
      bestCombo: 1,
    });
    expect(zen.accuracyPct).toBe(100);
    expect(zen.xpEarned).toBe(250);

    const timeAttackWithHint = calculateArenaScore({
      baseXp: 250,
      correctnessPct: 100,
      understandingPct: 100,
      efficiencyPct: 100,
      executionPct: 100,
      speedPct: 80,
      mode: 'time-attack',
      hintsUsedLevels: [1],
      bestCombo: 3,
    });
    expect(timeAttackWithHint.hintDeduction).toBe(50);
    expect(timeAttackWithHint.xpEarned).toBeGreaterThan(250);
  });

  it('formats mm:ss timer and validates SQL outputs cleanly', () => {
    expect(formatArenaTime(185)).toBe('03:05');
    expect(
      validateSqlTableOutput(['name'], [['Arun'], ['Priya']], ['name'], [['Priya'], ['Arun']], false).ok,
    ).toBe(true);
    expect(
      validateSqlTableOutput(['id'], [['1']], ['name'], [['Priya']], false).ok,
    ).toBe(false);
  });
});

describe('CodeViz Interactive Arena (/arena)', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('renders Arena lobby, filters tracks, and completes Python Bug Hunter end-to-end', async () => {
    await renderRoute('/arena');

    expect(screen.getByText(/CodeViz Arena · Season 01/i)).toBeInTheDocument();
    expect(screen.getByText(/Python Bug Hunter: The Missing Element/i)).toBeInTheDocument();
    expect(screen.getByText(/SQL Crime Lab: The Run-Code Trace/i)).toBeInTheDocument();

    // Filter to SQL Crime Lab
    fireEvent.click(screen.getByRole('button', { name: 'SQL Crime Lab' }));
    expect(screen.queryByText(/Python Bug Hunter: The Missing Element/i)).not.toBeInTheDocument();
    expect(screen.getByText(/SQL Crime Lab: The Run-Code Trace/i)).toBeInTheDocument();

    // Back to All Arenas and switch to Zen Mode
    fireEvent.click(screen.getByRole('button', { name: 'All Arenas' }));
    fireEvent.click(screen.getByRole('button', { name: /Zen Mode/i }));

    // Launch Python Bug Hunter: The Missing Element
    const playButtons = screen.getAllByRole('button', { name: 'Play' });
    fireEvent.click(playButtons[0]);

    expect(screen.getByText(/Step 1: Tap the faulty line/i)).toBeInTheDocument();
    expect(screen.getByText(/Zen Hearts/i)).toBeInTheDocument();

    // Select line 3, Logical Error, and the correct replacement
    fireEvent.click(screen.getByRole('button', { name: /^3\s+for i in range\(len\(numbers\) - 1\):/i }));
    fireEvent.click(screen.getByRole('button', { name: 'Logical Error' }));
    fireEvent.click(screen.getByRole('button', { name: /Include final index with range\(len\(numbers\)\)/i }));

    fireEvent.click(screen.getByRole('button', { name: /Run Tests & Verify Fix/i }));

    expect(await screen.findByText(/VICTORY/i)).toBeInTheDocument();
    expect(screen.getByText(/BUG TERMINATOR/i)).toBeInTheDocument();
  });

  it('completes DSA Escape Protocol and Graph Boss Battle end-to-end', async () => {
    await renderRoute('/arena');

    // Filter to DSA Escape
    fireEvent.click(screen.getByRole('button', { name: 'DSA Escape' }));
    fireEvent.click(screen.getByRole('button', { name: 'Play' }));
    expect(screen.getByText(/DSA Escape Protocol · LINKED-LIST/i)).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /^7\s/i }));
    fireEvent.click(screen.getByRole('button', { name: /^2\s/i }));
    expect(await screen.findByText(/VICTORY/i)).toBeInTheDocument();
    expect(screen.getByText(/POINTER NAVIGATOR/i)).toBeInTheDocument();

    // Return to lobby and play Graph Boss Battle
    fireEvent.click(screen.getByRole('button', { name: 'Back to Arena' }));
    fireEvent.click(screen.getByRole('button', { name: 'Graph Boss' }));
    fireEvent.click(screen.getByRole('button', { name: 'Play' }));
    expect(screen.getByText(/Algorithm Overlord · DIJKSTRA/i)).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /Node B/i }));
    fireEvent.click(screen.getByRole('button', { name: /Node A/i }));
    fireEvent.click(screen.getByRole('button', { name: /Node T/i }));
    expect(await screen.findByText(/VICTORY/i)).toBeInTheDocument();
    expect(screen.getByText(/SYSTEM ARCHITECT/i)).toBeInTheDocument();
  });
});
