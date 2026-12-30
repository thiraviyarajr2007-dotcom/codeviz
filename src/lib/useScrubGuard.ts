import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';

/**
 * Coordinates the `.is-scrubbing` guard class so range timeline drags and
 * repeated ArrowLeft/ArrowRight key holds disable step interpolation cleanly.
 */
export function useScrubGuard() {
  const [isScrubbing, setIsScrubbing] = useState(false);
  const timerRef = useRef<number | null>(null);

  const clearPendingTimer = useCallback(() => {
    if (timerRef.current !== null && typeof window !== 'undefined') {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  useEffect(() => clearPendingTimer, [clearPendingTimer]);

  const startScrub = useCallback(() => {
    clearPendingTimer();
    setIsScrubbing(true);
  }, [clearPendingTimer]);

  const endScrub = useCallback(() => {
    clearPendingTimer();
    setIsScrubbing(false);
  }, [clearPendingTimer]);

  const pulseRepeatScrub = useCallback(() => {
    clearPendingTimer();
    setIsScrubbing(true);
    if (typeof window !== 'undefined') {
      timerRef.current = window.setTimeout(() => {
        timerRef.current = null;
        setIsScrubbing(false);
      }, 140);
    }
  }, [clearPendingTimer]);

  return {
    isScrubbing,
    rangeScrubProps: {
      onPointerDown: startScrub,
      onPointerUp: endScrub,
      onPointerCancel: endScrub,
      onBlur: endScrub,
    },
    pulseRepeatScrub,
  };
}

/**
 * Measures the active `[data-code-line]` row inside a container so the GPU-only
 * `.cv-code-glide` highlight slides smoothly via `translate3d(0, y, 0)`.
 */
export function useActiveLineGlide<T extends HTMLElement>(activeLine: number, lineCount: number) {
  const containerRef = useRef<T>(null);
  const [metrics, setMetrics] = useState<{ y: number; h: number } | null>(null);

  useLayoutEffect(() => {
    const container = containerRef.current;
    if (!container || activeLine < 1 || activeLine > lineCount) {
      setMetrics(null);
      return;
    }
    const row = container.querySelector<HTMLElement>(`[data-code-line="${activeLine}"]`);
    if (!row || row.offsetHeight === 0) {
      setMetrics(null);
      return;
    }
    setMetrics({ y: row.offsetTop, h: row.offsetHeight });
  }, [activeLine, lineCount]);

  return { containerRef, metrics };
}
