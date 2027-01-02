import React, { useState } from 'react';

interface AiHintAssistantProps {
  topicTitle: string;
  problemStatement?: string;
  starterCode?: string;
  deterministicHints?: string[];
}

const SESSION_KEY = 'codeviz_gemini_byo_key';

export const AiHintAssistant: React.FC<AiHintAssistantProps> = ({
  topicTitle,
  problemStatement,
  starterCode,
  deterministicHints = [],
}) => {
  const [open, setOpen] = useState(false);
  const [apiKey, setApiKey] = useState(() => sessionStorage.getItem(SESSION_KEY) || '');
  const [question, setQuestion] = useState('');
  const [answer, setAnswer] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleAsk = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    const trimmedKey = apiKey.trim();
    if (trimmedKey) {
      sessionStorage.setItem(SESSION_KEY, trimmedKey);
    }

    if (!trimmedKey) {
      const fallback = deterministicHints[0]
        ? `Offline Hint: ${deterministicHints[0]}`
        : `Offline Hint for ${topicTitle}: Break the problem into input, state change, and expected output, then trace step-by-step.`;
      setAnswer(fallback);
      return;
    }

    setLoading(true);
    try {
      const prompt = [
        `You are a concise, Socratic coding tutor for CodeViz.`,
        `Topic: ${topicTitle}`,
        problemStatement ? `Problem: ${problemStatement}` : '',
        starterCode ? `Code:\n${starterCode.slice(0, 600)}` : '',
        `Student question: ${question.trim() || 'Give me a 2-sentence hint without spoiling the full solution.'}`,
      ]
        .filter(Boolean)
        .join('\n\n');

      const res = await fetch(
        'https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'x-goog-api-key': trimmedKey,
          },
          body: JSON.stringify({
            contents: [{ parts: [{ text: prompt }] }],
          }),
        }
      );

      if (!res.ok) {
        throw new Error(`API returned ${res.status}. Check your Gemini API key.`);
      }
      const data = await res.json();
      const text = data?.candidates?.[0]?.content?.parts?.[0]?.text;
      setAnswer(text || 'No hint returned. Try rephrasing your question.');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch AI hint.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="rounded-xl border border-outline-variant bg-surface-container-lowest p-3 space-y-2">
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span aria-hidden="true" className="material-symbols-outlined text-[18px] text-primary">
            psychology
          </span>
          <span className="text-xs font-bold text-on-surface">AI Hint Assistant (BYO Key)</span>
        </div>
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="min-h-[40px] sm:min-h-[36px] px-3 rounded-lg border border-outline-variant text-xs font-semibold text-on-surface hover:bg-surface-container-low"
        >
          {open ? 'Hide' : 'Ask Tutor'}
        </button>
      </div>

      {open && (
        <form onSubmit={handleAsk} className="space-y-2.5 pt-2 border-t border-outline-variant/60">
          <div>
            <label htmlFor="ai-byo-key" className="block text-[11px] font-medium text-on-surface-variant mb-1">
              Gemini API Key (optional, kept in sessionStorage only — leave blank for offline hint)
            </label>
            <input
              id="ai-byo-key"
              type="password"
              value={apiKey}
              onChange={(e) => setApiKey(e.target.value)}
              placeholder="AIza..."
              className="w-full min-h-[36px] rounded-lg border border-outline-variant bg-surface-container-low px-2.5 text-xs text-on-surface"
            />
          </div>
          <div>
            <label htmlFor="ai-hint-q" className="block text-[11px] font-medium text-on-surface-variant mb-1">
              Where are you stuck?
            </label>
            <input
              id="ai-hint-q"
              type="text"
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              placeholder="e.g. Why is my loop off by one?"
              className="w-full min-h-[36px] rounded-lg border border-outline-variant bg-surface-container-low px-2.5 text-xs text-on-surface"
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="min-h-[40px] sm:min-h-[36px] px-3.5 rounded-lg bg-primary-container text-on-primary text-xs font-semibold hover:bg-primary disabled:opacity-50"
          >
            {loading ? 'Thinking...' : 'Get Hint'}
          </button>
          {error && (
            <p role="alert" className="text-xs text-error font-medium">
              {error}
            </p>
          )}
          {answer && (
            <div className="rounded-lg bg-primary-fixed/20 border border-primary/20 p-2.5 text-xs text-on-surface whitespace-pre-wrap">
              {answer}
            </div>
          )}
        </form>
      )}
    </div>
  );
};
