import fs from 'node:fs';
import path from 'node:path';
import { describe, it, expect, beforeEach } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { AppProvider } from '../state/AppContext';
import { ThemeProvider } from '../state/ThemeContext';
import { AppRoutes } from '../App';
import { VisualizerShell } from '../components/VisualizerShell';

describe('CodeViz Motion & Choreography System', () => {
  beforeEach(() => {
    localStorage.clear();
    sessionStorage.clear();
    document.documentElement.classList.remove('cv-intro');
  });

  it('index.html includes non-blocking cv-intro head script with reduced-motion and sessionStorage guards', () => {
    const html = fs.readFileSync(path.resolve(process.cwd(), 'index.html'), 'utf8');
    expect(html).toContain("sessionStorage.getItem('cv-intro')");
    expect(html).toContain("prefers-reduced-motion: reduce");
    expect(html).toContain("classList.add('cv-intro')");
    expect(html).toContain("'pointerdown'");
    expect(html).toContain("'keydown'");
  });

  it('motion.css defines canonical tokens, scrub guard, and reduced-motion rules', () => {
    const css = fs.readFileSync(path.resolve(process.cwd(), 'src/styles/motion.css'), 'utf8');
    for (const token of ['--dur-1', '--dur-2', '--dur-3', '--dur-4', '--dur-5', '--ease-out', '--ease-spring', '--speed']) {
      expect(css).toContain(token);
    }
    expect(css).toContain('.is-scrubbing');
    expect(css).toContain('@media (prefers-reduced-motion: reduce)');
  });

  it('VisualizerShell toggles .is-scrubbing on scrubber pointer drag and exposes --speed', () => {
    const { container } = render(
      <ThemeProvider>
        <MemoryRouter initialEntries={['/visualize/bubble-sort']}>
          <VisualizerShell
            title="Bubble Sort"
            trackLabel="DSA"
            filename="bubble_sort.py"
            stepIndex={0}
            totalSteps={5}
            playing={false}
            speed={1.5}
            onStepChange={() => {}}
            onTogglePlay={() => {}}
            onReset={() => {}}
            onSpeedChange={() => {}}
            codeLines={['a = 1', 'b = 2']}
            activeLine={1}
            explanation="Step 1"
          >
            <div>Canvas</div>
          </VisualizerShell>
        </MemoryRouter>
      </ThemeProvider>,
    );

    const shellRoot = container.firstElementChild as HTMLElement;
    expect(shellRoot.style.getPropertyValue('--speed')).toBe('1.5');
    expect(shellRoot).not.toHaveClass('is-scrubbing');

    const slider = screen.getByRole('slider', { name: 'Step scrubber' });
    fireEvent.pointerDown(slider);
    expect(shellRoot).toHaveClass('is-scrubbing');

    fireEvent.pointerUp(slider);
    expect(shellRoot).not.toHaveClass('is-scrubbing');
  });

  it('Landing page keeps H1 and binary_search.py interactive at t=0 and exposes Replay intro', async () => {
    render(
      <ThemeProvider>
        <AppProvider>
          <MemoryRouter initialEntries={['/']}>
            <AppRoutes />
          </MemoryRouter>
        </AppProvider>
      </ThemeProvider>,
    );

    await waitFor(
      () => {
        expect(screen.queryByText('Loading workspace...')).not.toBeInTheDocument();
      },
      { timeout: 20000 },
    );

    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(/Read the code/i);
    expect(screen.getByText('Step 1 of 5')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Next Step' }));
    expect(screen.getByText('Step 2 of 5')).toBeInTheDocument();

    const replayBtn = screen.getByRole('button', { name: /Replay intro/i });
    expect(replayBtn).toBeInTheDocument();
  });
});
