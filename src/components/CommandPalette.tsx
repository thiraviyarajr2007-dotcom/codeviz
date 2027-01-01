import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { OPEN_COMMAND_PALETTE_EVENT } from '../lib/commandPaletteEvents';
import { COURSES, VISUALIZER_LINKS, getOrderedCourseLessons } from '../data/catalog';
import { GLOSSARY } from '../data/glossary';
import { useOptionalTheme } from '../state/ThemeContext';

interface PaletteItem {
  id: string;
  category: 'Action' | 'Course' | 'Visualizer' | 'Lesson' | 'Glossary';
  title: string;
  subtitle: string;
  run: () => void;
}

export interface CommandPaletteProps {
  controlledOpen?: boolean;
  onClose?: () => void;
}

export const CommandPalette: React.FC<CommandPaletteProps> = ({ controlledOpen, onClose }) => {
  const navigate = useNavigate();
  const themeCtx = useOptionalTheme();
  const [internalOpen, setInternalOpen] = useState(false);
  const isControlled = controlledOpen !== undefined;
  const open = isControlled ? controlledOpen : internalOpen;
  const closePalette = () => {
    if (isControlled) onClose?.();
    else setInternalOpen(false);
  };
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLUListElement>(null);

  useEffect(() => {
    if (isControlled) {
      const onEsc = (e: KeyboardEvent) => {
        if (e.key === 'Escape') onClose?.();
      };
      window.addEventListener('keydown', onEsc);
      return () => window.removeEventListener('keydown', onEsc);
    }
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setInternalOpen((prev) => !prev);
      } else if (e.key === 'Escape') {
        setInternalOpen(false);
      }
    };
    const onCustomOpen = () => setInternalOpen(true);

    window.addEventListener('keydown', onKeyDown);
    window.addEventListener(OPEN_COMMAND_PALETTE_EVENT, onCustomOpen);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener(OPEN_COMMAND_PALETTE_EVENT, onCustomOpen);
    };
  }, [isControlled, onClose]);

  useEffect(() => {
    if (open) {
      setQuery('');
      setActiveIndex(0);
      requestAnimationFrame(() => inputRef.current?.focus({ preventScroll: true }));
    }
  }, [open]);

  // Lock page scroll while open without moving the viewport (restored verbatim on close).
  useEffect(() => {
    if (!open || typeof document === 'undefined') return;
    const html = document.documentElement;
    const prevOverflow = html.style.overflow;
    html.style.overflow = 'hidden';
    return () => {
      html.style.overflow = prevOverflow;
    };
  }, [open]);

  useEffect(() => {
    if (!open || !listRef.current) return;
    const activeEl = listRef.current.children[activeIndex] as HTMLElement | undefined;
    activeEl?.scrollIntoView?.({ block: 'nearest' });
  }, [open, activeIndex]);

  const allItems = useMemo<PaletteItem[]>(() => {
    const items: PaletteItem[] = [
      {
        id: 'act-theme',
        category: 'Action',
        title: 'Toggle Dark / Light Theme',
        subtitle: 'Switch application color theme',
        run: () => {
          if (themeCtx) {
            themeCtx.setTheme(themeCtx.resolvedTheme === 'dark' ? 'light' : 'dark');
          } else if (typeof document !== 'undefined') {
            document.documentElement.dataset.theme =
              document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
          }
        },
      },
      {
        id: 'act-practice',
        category: 'Action',
        title: 'Practice Quiz',
        subtitle: 'Test Python, DSA, C, and SQL concepts',
        run: () => navigate('/practice'),
      },
      {
        id: 'act-mylearning',
        category: 'Action',
        title: 'My Learning',
        subtitle: 'Resume enrolled and bookmarked courses',
        run: () => navigate('/my-learning'),
      },
      {
        id: 'act-profile',
        category: 'Action',
        title: 'Profile & Progress',
        subtitle: 'View mastery, verified problems, and backups',
        run: () => navigate('/profile'),
      },
    ];

    for (const c of COURSES) {
      items.push({
        id: `course-${c.slug}`,
        category: 'Course',
        title: c.title,
        subtitle: `${c.category} · ${c.level}`,
        run: () => navigate(`/courses/${c.slug}`),
      });
    }

    for (const v of VISUALIZER_LINKS) {
      items.push({
        id: `viz-${v.path}`,
        category: 'Visualizer',
        title: v.title,
        subtitle: 'Interactive Visual Lab',
        run: () => navigate(v.path),
      });
    }

    for (const c of COURSES) {
      for (const l of getOrderedCourseLessons(c)) {
        if (!l.route) continue;
        items.push({
          id: `lesson-${l.id}`,
          category: 'Lesson',
          title: l.title,
          subtitle: `${c.title} · ${l.type}`,
          run: () => navigate(l.route!),
        });
      }
    }

    for (const g of GLOSSARY) {
      items.push({
        id: `glossary-${g.term}`,
        category: 'Glossary',
        title: g.term,
        subtitle: g.plainDefinition,
        run: () => navigate(`/courses/${g.tracks[0]}`),
      });
    }

    return items;
  }, [navigate, themeCtx]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) {
      return allItems.filter(
        (item) => item.category === 'Action' || item.category === 'Visualizer' || item.category === 'Course'
      );
    }
    const rank = (item: PaletteItem) => {
      const titleLower = item.title.toLowerCase();
      const catWeight =
        item.category === 'Course' ? 0 : item.category === 'Visualizer' ? 1 : item.category === 'Lesson' ? 2 : item.category === 'Action' ? 3 : 4;
      const matchWeight = titleLower.startsWith(q) ? 0 : titleLower.includes(q) ? 1 : 2;
      return matchWeight * 10 + catWeight;
    };
    return allItems
      .filter(
        (item) =>
          item.title.toLowerCase().includes(q) ||
          item.subtitle.toLowerCase().includes(q) ||
          item.category.toLowerCase().includes(q),
      )
      .sort((a, b) => rank(a) - rank(b))
      .slice(0, 15);
  }, [allItems, query]);

  const safeActive = Math.min(activeIndex, Math.max(0, filtered.length - 1));

  const executeItem = (item: PaletteItem) => {
    closePalette();
    item.run();
  };

  // Keyboard handling lives on the window while the palette is open so ArrowUp/ArrowDown/Enter
  // work no matter what holds focus (input, result button, or body). preventDefault stops the
  // page from scrolling under Arrow keys and suppresses double-activation of result buttons.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.defaultPrevented || e.isComposing || e.altKey || e.ctrlKey || e.metaKey) return;
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        if (filtered.length > 0) setActiveIndex((i) => (Math.min(i, filtered.length - 1) + 1) % filtered.length);
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        if (filtered.length > 0) setActiveIndex((i) => (Math.max(0, Math.min(i, filtered.length - 1)) - 1 + filtered.length) % filtered.length);
      } else if (e.key === 'Enter') {
        const item = filtered[safeActive];
        if (item) {
          e.preventDefault();
          executeItem(item);
        }
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, filtered, safeActive]);

  if (!open) return null;

  return (
    <div
      className="cv-scrim-enter fixed inset-0 z-50 flex items-start justify-center bg-black/50 px-4 pt-16 sm:pt-24"
      onClick={(e) => {
        if (e.target === e.currentTarget) closePalette();
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Global command palette"
        className="cv-palette-panel w-full max-w-xl rounded-2xl border border-outline-variant bg-surface-container-lowest shadow-2xl overflow-hidden"
      >
        <div className="flex items-center gap-2 border-b border-outline-variant px-4 py-3">
          <span aria-hidden="true" className="material-symbols-outlined text-on-surface-variant text-[20px]">
            search
          </span>
          <input
            ref={inputRef}
            type="text"
            aria-label="Search courses, lessons, visualizers, glossary, or actions"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setActiveIndex(0);
            }}
            placeholder="Search courses, lessons, visualizers, glossary, or actions..."
            className="w-full bg-transparent text-sm text-on-surface placeholder:text-on-surface-variant focus:outline-none"
          />
          <button
            type="button"
            onClick={closePalette}
            className="inline-flex items-center justify-center min-h-[32px] min-w-[40px] px-3 rounded border border-outline-variant text-[11px] font-mono text-on-surface-variant hover:bg-surface-container-low"
          >
            Esc
          </button>
        </div>

        <ul ref={listRef} role="listbox" aria-label="Command results" className="max-h-80 overflow-y-auto pb-2 divide-y divide-outline-variant/50">
          {filtered.length === 0 ? (
            <li className="px-4 py-6 text-center text-xs text-on-surface-variant">
              No matching courses, lessons, or actions found.
            </li>
          ) : (
            filtered.map((item, idx) => (
              <li key={item.id} role="option" aria-selected={idx === safeActive}>
                <button
                  type="button"
                  onMouseEnter={() => setActiveIndex(idx)}
                  onClick={() => executeItem(item)}
                  className={`w-full px-4 py-2.5 text-left flex items-center justify-between gap-3 transition-colors ${
                    idx === safeActive ? 'bg-primary-fixed/60 text-on-surface' : 'hover:bg-surface-container-low'
                  }`}
                >
                  <div className="min-w-0">
                    <div className="text-sm font-semibold text-on-surface truncate">{item.title}</div>
                    <div className="text-xs text-on-surface-variant truncate">{item.subtitle}</div>
                  </div>
                  <span className="shrink-0 px-2 py-0.5 rounded-full bg-surface-container text-[11px] font-semibold text-on-surface-variant">
                    {item.category}
                  </span>
                </button>
              </li>
            ))
          )}
        </ul>
      </div>
    </div>
  );
};
