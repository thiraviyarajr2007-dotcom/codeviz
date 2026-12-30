declare global {
  interface Window {
    clarity?: ((...args: unknown[]) => void) & { q?: unknown[][] };
  }
}

const CLARITY_SCRIPT_ID = 'codeviz-clarity-script';

/**
 * Lazily attach Microsoft Clarity analytics only when a valid
 * `VITE_CLARITY_PROJECT_ID` is configured in environment variables.
 */
export function initMicrosoftClarity(
  projectId: string | undefined = import.meta.env.VITE_CLARITY_PROJECT_ID
): boolean {
  if (typeof window === 'undefined' || typeof document === 'undefined') {
    return false;
  }

  const trimmed = (projectId ?? '').trim();
  if (!/^[A-Za-z0-9]{6,24}$/.test(trimmed)) {
    return false;
  }

  if (document.getElementById(CLARITY_SCRIPT_ID)) {
    return true;
  }

  if (typeof window.clarity !== 'function') {
    const queueFn = ((...args: unknown[]) => {
      (queueFn.q = queueFn.q || []).push(args);
    }) as ((...args: unknown[]) => void) & { q?: unknown[][] };
    window.clarity = queueFn;
  }

  const script = document.createElement('script');
  script.id = CLARITY_SCRIPT_ID;
  script.async = true;
  script.src = `https://www.clarity.ms/tag/${trimmed}`;
  document.head.appendChild(script);
  return true;
}
