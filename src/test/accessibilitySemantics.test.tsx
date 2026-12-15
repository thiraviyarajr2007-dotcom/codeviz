import React from 'react';
import axe from 'axe-core';
import { afterAll, beforeAll, describe, expect, it, vi } from 'vitest';
import { render, cleanup } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { AppProvider } from '../state/AppContext';
import { LandingPage } from '../pages/LandingPage';
import { VisualizerCatalogPage } from '../pages/VisualizerCatalogPage';

describe('Public page accessibility semantics', () => {
  beforeAll(() => {
    // jsdom has no canvas renderer. Contrast is checked in the browser QA script.
    vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockReturnValue(null);
  });
  afterAll(() => vi.restoreAllMocks());
  it.each([
    ['landing', LandingPage],
    ['visualizer catalog', VisualizerCatalogPage],
  ])('has no detectable WCAG semantic violations on %s', async (_name, Page) => {
    const { container } = render(<AppProvider><MemoryRouter><Page/></MemoryRouter></AppProvider>);
    const result = await axe.run(container, {
      runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'] },
      rules: { 'color-contrast': { enabled: false } },
    });
    cleanup();
    expect(result.violations.map(({id, nodes}) => ({id, targets: nodes.map(n => n.target)}))).toEqual([]);
  });
});
