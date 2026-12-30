import { COURSES } from '../data/catalog';
import React, { useState } from 'react';
import { PublicNavbar } from '../components/PublicNavbar';
import { useAppState } from '../state/AppContext';
import { submitSupportRequestToFirestore } from '../lib/firestoreSync';

const FAQS = [
  {
    q: 'Are the available courses free?',
    a: `All ${COURSES.length} currently available course collections are free. More courses may be added over time. Paid plans are inactive.`,
  },
  {
    q: 'How does the interactive visualization stepper work?',
    a: 'Every visualizer uses deterministic, step-by-step execution states. You can play/pause, step forward or backward, reset, and adjust playback speed while watching code lines, memory addresses, and data structures stay synchronized.',
  },
  {
    q: 'Does CodeViz execute arbitrary code on a server?',
    a: 'No. Python (Pyodide) and SQL (SQLite WASM) run locally inside isolated browser Web Worker sandboxes with zero server-side code execution, while C and PostgreSQL internals use curated step-by-step traces.',
  },
  {
    q: 'How are internship applications handled?',
    a: 'All current internship listings are synthetic examples. Local demo applications never reach employers. Applications are disabled in configured account mode until real listings and integrations exist.',
  },
];

export const FaqSupportPage: React.FC = () => {
  const { state, isFirebaseConfigured } = useAppState();
  const [search, setSearch] = useState('');
  const [openIdx, setOpenIdx] = useState<number | null>(0);
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  const filteredFaqs = FAQS.filter(
    (f) =>
      f.q.toLowerCase().includes(search.toLowerCase()) ||
      f.a.toLowerCase().includes(search.toLowerCase())
  );

  const handleSupportSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!subject.trim() || !message.trim()) { setError('Enter both a subject and a message.'); return; }
    setError('');

    if (isFirebaseConfigured) {
      if (!state.user.uid) {
        setError('Please sign in first so your support request can be linked to your account.');
        return;
      }
      try {
        setSubmitting(true);
        await submitSupportRequestToFirestore(state.user.uid, subject.trim(), message.trim());
        setSubmitted(true);
        setSubject('');
        setMessage('');
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Unable to submit support request to Firestore.');
      } finally {
        setSubmitting(false);
      }
      return;
    }

    setSubmitted(true);
    setSubject('');
    setMessage('');
  };

  return (
    <div className="min-h-screen flex flex-col bg-background text-on-background">
      <PublicNavbar />

      <main className="flex-1 max-w-5xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10 animate-fade-slide-in">
        <header className="space-y-2">
          <span className="text-label-caps font-label-caps text-primary-ink uppercase">Help Center</span>
          <h1 className="font-display-lg-mobile sm:font-display-lg text-display-lg-mobile sm:text-display-lg text-on-surface">
            FAQ &amp; Support
          </h1>
          <p className="text-body-base text-on-surface-variant max-w-2xl">
            Find answers about CodeViz tracks, interactive visualizers, and platform setup.
          </p>
        </header>

        <div className="relative max-w-md">
          <span aria-hidden="true" className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-outline text-[18px]">
            search
          </span>
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search help topics..."
            aria-label="Search FAQs"
            className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-outline-variant bg-surface-container-lowest text-sm"
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <section className="lg:col-span-7 space-y-3">
            {filteredFaqs.map((item, idx) => {
              const isOpen = openIdx === idx;
              return (
                <div key={item.q} className="bg-surface-container-lowest border border-outline-variant rounded-xl overflow-hidden depth-card">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenIdx(isOpen ? null : idx)}
                    className="w-full px-5 py-4 flex items-center justify-between text-left hover:bg-surface-container-low"
                  >
                    <span className="font-title-sm text-title-sm text-on-surface">{item.q}</span>
                    <span aria-hidden="true" className="material-symbols-outlined text-on-surface-variant">
                      {isOpen ? 'expand_less' : 'expand_more'}
                    </span>
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-4 pt-2 text-sm text-on-surface-variant border-t border-outline-variant/40">
                      {item.a}
                    </div>
                  )}
                </div>
              );
            })}
          </section>

          <section className="lg:col-span-5 bg-surface-container-lowest border border-outline-variant rounded-xl p-6 space-y-4 depth-card">
          <h2 className="font-headline-md text-headline-md text-on-surface">
            {isFirebaseConfigured ? 'Contact Support' : 'Contact Support (Demo Form)'}
          </h2>
          {!isFirebaseConfigured && !submitted && (
            <div className="p-3 rounded-lg border border-outline-variant bg-surface-container-low text-xs text-on-surface-variant">
              <strong className="text-on-surface">Preview Mode:</strong> This demo form validates locally and does not send tickets to a server.
            </div>
          )}
          {error && (
            <div role="alert" className="p-3 rounded-lg bg-error-container text-on-error-container text-xs font-medium">
              {error}
            </div>
          )}
          {submitted ? (
            isFirebaseConfigured ? (
              <div className="p-4 rounded-lg bg-emerald-50 border border-emerald-200 text-sm text-emerald-900">
                <strong>Request Saved:</strong> Your support request has been saved to Cloud Firestore.
              </div>
            ) : (
              <div className="p-4 rounded-lg bg-amber-50 border border-amber-200 text-sm text-amber-900">
                <strong>Prototype Notice:</strong> Your message was validated locally, but no support email or ticket was sent because Firebase is not configured.
              </div>
            )
          ) : (
            <form onSubmit={handleSupportSubmit} className="space-y-4">
              <div>
                <label htmlFor="support-subject" className="block text-xs font-medium text-on-surface mb-1">
                  Subject
                </label>
                <input
                  id="support-subject"
                  type="text"
                  required
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="e.g., Question about C Pointers lesson"
                  className="w-full px-3 py-2 rounded-lg border border-outline-variant bg-surface-container-lowest text-on-surface placeholder:text-on-surface-variant text-sm"
                />
              </div>
              <div>
                <label htmlFor="support-msg" className="block text-xs font-medium text-on-surface mb-1">
                  Message
                </label>
                <textarea
                  id="support-msg"
                  rows={3}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Describe what you need help with..."
                  className="w-full px-3 py-2 rounded-lg border border-outline-variant bg-surface-container-lowest text-on-surface placeholder:text-on-surface-variant text-sm"
                />
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="submit"
                  disabled={submitting}
                  className="px-5 py-2.5 rounded-lg bg-primary-container text-on-primary text-sm font-semibold hover:bg-primary disabled:opacity-60"
                >
                  {submitting
                    ? 'Sending...'
                    : isFirebaseConfigured
                    ? 'Submit Support Request'
                    : 'Preview Support Request'}
                </button>
                {!isFirebaseConfigured && (
                  <span className="text-[11px] text-on-surface-variant">
                    Local demo only — validates inputs here without sending tickets to a server.
                  </span>
                )}
              </div>
            </form>
          )}
          </section>
        </div>
      </main>
    </div>
  );
};
