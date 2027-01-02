import React, { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { isFirebaseConfigured } from '../lib/firebaseConfig';
import { useAppState } from '../state/AppContext';

export const OPEN_PILOT_FEEDBACK_EVENT = 'codeviz:open-pilot-feedback';

interface FeedbackEntry {
  id: string;
  userName: string;
  userEmail: string;
  route: string;
  category: 'bug' | 'ux' | 'idea';
  rating: number;
  message: string;
  createdAt: string;
}

const STORAGE_KEY = 'codeviz_pilot_feedback_v1';
const FEEDBACK_EMAIL = 'nexciti.official@gmail.com';

export const PilotFeedbackWidget: React.FC = () => {
  const location = useLocation();
  const { state } = useAppState();
  const [open, setOpen] = useState(false);
  const [category, setCategory] = useState<'bug' | 'ux' | 'idea'>('bug');
  const [rating, setRating] = useState(5);
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const onOpen = () => setOpen(true);
    window.addEventListener(OPEN_PILOT_FEEDBACK_EVENT, onOpen);
    return () => window.removeEventListener(OPEN_PILOT_FEEDBACK_EVENT, onOpen);
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!message.trim()) return;

    const entry: FeedbackEntry = {
      id: `fb-${Date.now()}`,
      userName: state.user.name,
      userEmail: state.user.email,
      route: `${location.pathname}${location.search}`,
      category,
      rating,
      message: message.trim(),
      createdAt: new Date().toISOString(),
    };

    try {
      const existing = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]') as FeedbackEntry[];
      localStorage.setItem(STORAGE_KEY, JSON.stringify([entry, ...existing].slice(0, 50)));
    } catch {
      // Ignore storage quota errors
    }

    if (isFirebaseConfigured) {
      try {
        const [{ collection, addDoc }, { db }] = await Promise.all([
          import('firebase/firestore'),
          import('../lib/firebase'),
        ]);
        if (db) {
          await addDoc(collection(db, 'pilot_feedback'), entry);
        }
      } catch {
        // Local storage fallback already succeeded
      }
    }

    const subject = encodeURIComponent(`[CodeViz Pilot Feedback - ${category.toUpperCase()}] ${rating}/5 ★`);
    const body = encodeURIComponent(
      [
        `User: ${entry.userName} (${entry.userEmail})`,
        `Route: ${entry.route}`,
        `Category: ${entry.category}`,
        `Rating: ${entry.rating}/5`,
        `Time: ${entry.createdAt}`,
        '',
        'Feedback:',
        entry.message,
      ].join('\n')
    );
    window.open(`mailto:${FEEDBACK_EMAIL}?subject=${subject}&body=${body}`, '_blank', 'noopener');

    setSubmitted(true);
    setMessage('');
    setTimeout(() => {
      setSubmitted(false);
      setOpen(false);
    }, 1500);
  };

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="pilot-feedback-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
      onClick={() => setOpen(false)}
    >
      <div
        className="w-full max-w-md rounded-2xl border border-outline-variant bg-surface-container-lowest p-6 shadow-xl space-y-4"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between">
          <div>
            <h2 id="pilot-feedback-title" className="text-base font-bold text-on-surface">
              Pilot Feedback
            </h2>
            <p className="text-xs text-on-surface-variant">
              Sent as <strong>{state.user.name}</strong> ({state.user.email}) · <code className="font-mono">{location.pathname}</code>
            </p>
          </div>
          <button
            type="button"
            onClick={() => setOpen(false)}
            aria-label="Close feedback dialog"
            className="inline-flex items-center justify-center min-w-[44px] min-h-[44px] sm:min-w-[36px] sm:min-h-[36px] rounded-lg text-on-surface-variant hover:bg-surface-container-low"
          >
            <span aria-hidden="true" className="material-symbols-outlined text-[18px]">close</span>
          </button>
        </div>

        {submitted ? (
          <div role="status" className="rounded-xl bg-emerald-500/10 border border-emerald-500/30 p-4 text-sm font-medium text-emerald-700 dark:text-emerald-300">
            Feedback prepared for {FEEDBACK_EMAIL} and saved locally.
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="flex gap-2">
              {([
                ['bug', 'Bug'],
                ['ux', 'Confusing UX'],
                ['idea', 'Feature Idea'],
              ] as const).map(([val, label]) => (
                <button
                  key={val}
                  type="button"
                  onClick={() => setCategory(val)}
                  className={`flex-1 min-h-[44px] sm:min-h-[36px] rounded-lg text-xs font-semibold border transition-colors ${
                    category === val
                      ? 'bg-primary-container text-on-primary border-primary-container'
                      : 'bg-surface-container-low text-on-surface-variant border-outline-variant'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>

            <div>
              <span className="block text-xs font-semibold text-on-surface-variant mb-1.5">
                Experience Rating ({rating}/5)
              </span>
              <div className="flex gap-1.5">
                {[1, 2, 3, 4, 5].map((n) => (
                  <button
                    key={n}
                    type="button"
                    onClick={() => setRating(n)}
                    className={`flex-1 min-h-[44px] sm:min-h-[36px] rounded-lg text-xs font-bold border ${
                      rating >= n
                        ? 'bg-amber-500/15 border-amber-500/40 text-amber-700 dark:text-amber-300'
                        : 'bg-surface-container-low border-outline-variant text-on-surface-variant'
                    }`}
                  >
                    {n}★
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label htmlFor="pilot-feedback-msg" className="block text-xs font-semibold text-on-surface-variant mb-1.5">
                What happened or what could be clearer?
              </label>
              <textarea
                id="pilot-feedback-msg"
                rows={3}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Describe the issue or suggestion..."
                className="w-full rounded-xl border border-outline-variant bg-surface-container-lowest p-3 text-sm text-on-surface placeholder:text-on-surface-variant focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>

            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="min-h-[44px] sm:min-h-[36px] px-4 rounded-lg border border-outline-variant text-xs font-semibold text-on-surface-variant hover:bg-surface-container-low"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="min-h-[44px] sm:min-h-[36px] px-4 rounded-lg bg-primary-container text-on-primary text-xs font-semibold hover:bg-primary"
              >
                Send to {FEEDBACK_EMAIL}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
