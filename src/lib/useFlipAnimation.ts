import { useLayoutEffect, useRef } from 'react';

function isReducedMotion(): boolean {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return false;
  try {
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  } catch {
    return false;
  }
}

/**
 * Lightweight (<1 kB) GPU-only FLIP position glide hook for reordered elements
 * such as sorting bars. Disabled automatically while scrubbing or under reduced motion.
 */
export function useFlipAnimation(
  keys: ReadonlyArray<string | number>,
  disabled = false,
) {
  const prevRectsRef = useRef<Map<string | number, number>>(new Map());
  const nodesRef = useRef<Map<string | number, HTMLElement>>(new Map());

  const setRef = (key: string | number) => (el: HTMLElement | null) => {
    if (el) nodesRef.current.set(key, el);
    else nodesRef.current.delete(key);
  };

  useLayoutEffect(() => {
    const firstNode = nodesRef.current.values().next().value as HTMLElement | undefined;
    const isScrubbing = disabled || Boolean(firstNode?.closest('.is-scrubbing'));

    const nextRects = new Map<string | number, number>();
    nodesRef.current.forEach((el, key) => {
      nextRects.set(key, el.getBoundingClientRect().left);
    });

    if (!isScrubbing && !isReducedMotion()) {
      nextRects.forEach((currLeft, key) => {
        const prevLeft = prevRectsRef.current.get(key);
        const el = nodesRef.current.get(key);
        if (prevLeft === undefined || !el) return;
        const dx = prevLeft - currLeft;
        if (Math.abs(dx) < 1) return;

        el.style.transition = 'none';
        el.style.transform = `translate3d(${dx}px, 0, 0)`;
        void el.offsetWidth;
        el.style.transition =
          'transform calc(var(--dur-4, 360ms) / var(--speed, 1)) var(--ease-in-out, cubic-bezier(0.65, 0, 0.35, 1))';
        el.style.transform = 'translate3d(0, 0, 0)';
      });
    } else if (isScrubbing) {
      nodesRef.current.forEach((el) => {
        el.style.transition = 'none';
        el.style.transform = '';
      });
    }

    prevRectsRef.current = nextRects;
  }, [keys.join('|'), disabled]);

  return setRef;
}
