import { describe, it, expect, beforeEach } from 'vitest';
import { render, screen, fireEvent, waitFor, within } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { AppProvider } from '../state/AppContext';
import { AppRoutes } from '../App';

async function renderHome() {
  const res = render(
    <AppProvider>
      <MemoryRouter initialEntries={['/']}>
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

describe('Module 1 Fixes (Landing, UnifiedNavShell, SiteFooter)', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('supports ArrowRight, ArrowLeft, and Space keyboard shortcuts on Hero stepper (M1-02)', async () => {
    await renderHome();

    const stepper = screen.getByLabelText(/Interactive binary search stepper/i);
    expect(stepper).toHaveAttribute('tabindex', '0');
    expect(screen.getByText('Step 1 of 5')).toBeInTheDocument();

    fireEvent.keyDown(stepper, { key: 'ArrowRight' });
    expect(screen.getByText('Step 2 of 5')).toBeInTheDocument();

    fireEvent.keyDown(stepper, { key: 'ArrowLeft' });
    expect(screen.getByText('Step 1 of 5')).toBeInTheDocument();

    fireEvent.keyDown(stepper, { key: ' ' });
    expect(screen.getByRole('button', { name: 'Pause' })).toBeInTheDocument();

    fireEvent.keyDown(stepper, { key: ' ' });
    expect(screen.getByRole('button', { name: 'Play' })).toBeInTheDocument();
  });

  it('renders unique Computed Traces diagram, accurate footer links, and dynamic year (M1-05, M1-07, M1-10)', async () => {
    await renderHome();

    expect(await screen.findByLabelText('traces educational diagram', {}, { timeout: 5000 })).toBeInTheDocument();

    const footer = screen.getByRole('contentinfo');
    expect(within(footer).getByText(new RegExp(`© ${new Date().getFullYear()} CodeViz`))).toBeInTheDocument();
    expect(within(footer).getByRole('link', { name: 'DSA — Linear' })).toHaveAttribute('href', '/courses/dsa');
    expect(within(footer).getByRole('link', { name: 'DSA — Non-Linear' })).toHaveAttribute('href', '/courses/dsa-nonlinear');
    expect(within(footer).getByRole('link', { name: 'C Programming' })).toHaveAttribute('href', '/courses/c-pointers');
    expect(within(footer).getByRole('link', { name: 'SQL & PostgreSQL' })).toHaveAttribute('href', '/courses/sql-postgresql');
    expect(within(footer).getByRole('link', { name: 'Visualizers' })).toHaveAttribute('href', '/#interactive-labs');
  });
});
