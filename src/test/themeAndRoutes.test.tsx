import { describe, it, expect, beforeEach, vi } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { ThemeProvider } from '../state/ThemeContext';
import { ThemeToggle } from '../components/ThemeToggle';
import { AppProvider } from '../state/AppContext';
import { AppRoutes } from '../App';

function installMatchMedia(matches: boolean) {
  Object.defineProperty(window, 'matchMedia', {
    writable: true,
    configurable: true,
    value: (query: string) => ({
      matches,
      media: query,
      onchange: null,
      addEventListener: () => undefined,
      removeEventListener: () => undefined,
      addListener: () => undefined,
      removeListener: () => undefined,
      dispatchEvent: () => false,
    }),
  });
}

describe('ThemeContext', () => {
  beforeEach(() => {
    localStorage.clear();
    delete document.documentElement.dataset.theme;
    installMatchMedia(false);
  });

  it('updates data-theme when the user switches light and dark', () => {
    render(
      <ThemeProvider>
        <ThemeToggle />
      </ThemeProvider>
    );

    const select = screen.getByRole('combobox', { name: 'Color theme' });
    expect(document.documentElement.dataset.theme).toBe('light');

    fireEvent.change(select, { target: { value: 'dark' } });
    expect(select).toHaveValue('dark');
    expect(document.documentElement.dataset.theme).toBe('dark');
    expect(localStorage.getItem('codeviz.theme')).toBe('dark');

    fireEvent.change(select, { target: { value: 'light' } });
    expect(document.documentElement.dataset.theme).toBe('light');
    expect(localStorage.getItem('codeviz.theme')).toBe('light');
  });
});

describe('public info routes', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it.each(['/about', '/privacy', '/terms', '/support'])(
    'renders %s without a runtime error',
    async (route) => {
      const errors: unknown[] = [];
      const spy = vi.spyOn(console, 'error').mockImplementation((...args) => {
        errors.push(args);
      });
      try {
        render(
          <AppProvider>
            <MemoryRouter initialEntries={[route]}>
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
        expect(document.body.textContent?.trim().length).toBeGreaterThan(20);
        expect(errors).toEqual([]);
      } finally {
        spy.mockRestore();
      }
    }
  );
});
