import { useEffect, useRef, useState } from 'react';

interface Draft {
  value: string;
  failed: boolean;
  previous?: string;
}

export function useScratchpad(key: string, starter = '') {
  // Keep failed writes in memory for this workspace only, scoped by account and problem.
  const pending = useRef(new Map<string, Draft>());
  const [current, setCurrent] = useState<Draft & { key: string }>({ key: '', value: '', failed: false });

  useEffect(() => {
    if (!key) return;
    const unsaved = pending.current.get(key);
    if (unsaved) {
      setCurrent({ key, ...unsaved });
      return;
    }
    try {
      setCurrent({ key, value: localStorage.getItem(key) ?? starter, failed: false });
    } catch {
      setCurrent({ key, value: starter, failed: true });
    }
  }, [key, starter]);

  const draft = current.key === key ? current : { value: starter, failed: false, previous: undefined };
  function write(value: string, previous?: string) {
    if (!key) return;
    try {
      if (value === starter) localStorage.removeItem(key);
      else localStorage.setItem(key, value);
      pending.current.delete(key);
      setCurrent({ key, value, failed: false, previous });
    } catch {
      const unsaved = { value, failed: true, previous };
      pending.current.set(key, unsaved);
      setCurrent({ key, ...unsaved });
    }
  }
  return {
    value: draft.value,
    failed: draft.failed,
    change: (value: string) => write(value),
    reset: () => {
      if (draft.value !== starter) write(starter, draft.value);
    },
    undo: draft.previous === undefined ? undefined : () => write(draft.previous!),
  };
}
