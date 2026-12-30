import { describe, it, expect } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(__dirname, '..', '..');
const read = (rel: string) => fs.readFileSync(path.join(ROOT, rel), 'utf8');

describe('Locked Stitch palette contract', () => {
  const tokens = read('src/styles/tokens.css');

  it('defines the four approved seed colors', () => {
    expect(tokens).toContain('--cv-color-primary: #2563EB');
    expect(tokens).toContain('--cv-color-secondary: #8B5CF6');
    expect(tokens).toContain('--cv-color-tertiary: #3B82F6');
    expect(tokens).toContain('--cv-color-background: #F9FAFB');
  });

  it('keeps dark and high-contrast token blocks intact', () => {
    expect(tokens).toContain('[data-theme="dark"]');
    expect(tokens).toContain('[data-contrast="high"]');
    expect(tokens).toContain('[data-theme="dark"][data-contrast="high"]');
  });

  it('has no legacy drift hexes in visualizer SVG sources', () => {
    const files = [
      'src/components/simulators/SimDiagrams.tsx',
      'src/pages/visualizers/BinaryTreesGraphPage.tsx',
      'src/pages/visualizers/PostgresqlPage.tsx',
    ];
    for (const f of files) {
      const src = read(f);
      expect(src, f).not.toMatch(/#004ac6/i);
      expect(src, f).not.toMatch(/#712ae2/i);
      expect(src, f).not.toMatch(/#c3c6d7/i);
    }
  });
});
