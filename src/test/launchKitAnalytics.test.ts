import { describe, it, expect, beforeEach } from 'vitest';
import { initMicrosoftClarity } from '../lib/analytics';

describe('Launch Kit & Optional Microsoft Clarity Analytics', () => {
  beforeEach(() => {
    document.head.innerHTML = '';
    delete window.clarity;
  });

  it('does not inject any script when VITE_CLARITY_PROJECT_ID is unset or invalid', () => {
    expect(initMicrosoftClarity('')).toBe(false);
    expect(initMicrosoftClarity('invalid!id$')).toBe(false);
    expect(document.getElementById('codeviz-clarity-script')).toBeNull();
  });

  it('injects Microsoft Clarity script cleanly once when a valid Project ID is supplied', () => {
    expect(initMicrosoftClarity('abc123xyz')).toBe(true);
    const script = document.getElementById('codeviz-clarity-script') as HTMLScriptElement | null;
    expect(script).not.toBeNull();
    expect(script?.src).toBe('https://www.clarity.ms/tag/abc123xyz');
    expect(typeof window.clarity).toBe('function');

    // Subsequent calls deduplicate safely
    expect(initMicrosoftClarity('abc123xyz')).toBe(true);
    expect(document.querySelectorAll('#codeviz-clarity-script')).toHaveLength(1);
  });
});
