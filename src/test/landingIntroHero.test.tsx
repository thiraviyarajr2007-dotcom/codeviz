import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import { render, screen, fireEvent, waitFor, act } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { AppProvider } from '../state/AppContext';
import { AppRoutes } from '../App';

async function renderLanding() {
  const res = render(
    <AppProvider>
      <MemoryRouter initialEntries={['/']}>
        <AppRoutes />
      </MemoryRouter>
    </AppProvider>
  );
  await waitFor(
    () => {
      expect(screen.queryByText('Loading workspace...')).not.toBeInTheDocument();
    },
    { timeout: 20000 }
  );
  return res;
}

describe('LandingIntroHero & Hero Choreography', () => {
  const originalMatchMedia = window.matchMedia;

  beforeEach(() => {
    localStorage.clear();
    sessionStorage.clear();
    document.documentElement.classList.remove('cv-intro');
  });

  afterEach(() => {
    vi.useRealTimers();
    window.matchMedia = originalMatchMedia;
  });

  it('auto-plays opening ignition on first session visit without blocking BinaryDemo controls', async () => {
    await renderLanding();

    const ribbon = document.querySelector('[data-intro-phase]');
    expect(ribbon).toHaveAttribute('data-intro-phase', 'igniting');
    expect(screen.getByText('Tracing mid -> index 4')).toBeInTheDocument();
    expect(sessionStorage.getItem('codeviz.landing.intro.seen.v1')).toBe('1');

    // Interactive binary search stepper must work immediately from frame 0
    expect(screen.getByText('Step 1 of 5')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Next Step' }));
    expect(screen.getByText('Step 2 of 5')).toBeInTheDocument();

    // Proof strip and accurate 5-course copy
    expect(screen.getByText('Free tracks')).toBeInTheDocument();
    expect(screen.getByText('In-browser runners')).toBeInTheDocument();
    expect(screen.getByText(/^5 free courses/i)).toBeInTheDocument();
    expect(document.body.textContent).not.toContain('6 core tracks');
  });

  it('starts settled on subsequent session visits and replays on click', async () => {
    sessionStorage.setItem('codeviz.landing.intro.seen.v1', '1');
    await renderLanding();

    const ribbon = document.querySelector('[data-intro-phase]');
    expect(ribbon).toHaveAttribute('data-intro-phase', 'settled');
    expect(ribbon).toHaveAttribute('data-intro-cycle', '0');
    expect(screen.getByText('Live execution stage')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /Replay intro/i }));
    expect(ribbon).toHaveAttribute('data-intro-phase', 'igniting');
    expect(ribbon).toHaveAttribute('data-intro-cycle', '1');
    expect(screen.getByText('Tracing mid -> index 4')).toBeInTheDocument();

    await waitFor(
      () => {
        expect(ribbon).toHaveAttribute('data-intro-phase', 'settled');
      },
      { timeout: 3000 }
    );
  });

  it('settles immediately when prefers-reduced-motion: reduce is active', async () => {
    window.matchMedia = vi.fn().mockImplementation((query: string) => ({
      matches: query === '(prefers-reduced-motion: reduce)',
      media: query,
      onchange: null,
      addListener: () => {},
      removeListener: () => {},
      addEventListener: () => {},
      removeEventListener: () => {},
      dispatchEvent: () => false,
    }));

    await renderLanding();

    const ribbon = document.querySelector('[data-intro-phase]');
    expect(ribbon).toHaveAttribute('data-intro-phase', 'settled');

    act(() => {
      fireEvent.click(screen.getByRole('button', { name: /Replay intro/i }));
    });
    expect(ribbon).toHaveAttribute('data-intro-phase', 'settled');
    expect(ribbon).toHaveAttribute('data-intro-cycle', '1');
  });
});
