import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { StudentSidebarLayout } from '../components/StudentSidebarLayout';
import { QUIZ_QUESTIONS } from '../data/catalog';
import { useAppState } from '../state/AppContext';

export const PracticeQuizPage: React.FC = () => {
  const { state, recordQuizAnswer, resetQuizAnswers } = useAppState();
  const [currentIdx, setCurrentIdx] = useState(0);
  const [pendingChoice, setPendingChoice] = useState<number | null>(null);

  const q = QUIZ_QUESTIONS[currentIdx];
  const recorded = state.quizAnswers[q.id];
  const selected = recorded ? recorded.selectedIndex : pendingChoice;

  const answeredCount = Object.keys(state.quizAnswers).length;
  const correctCount = Object.values(state.quizAnswers).filter((a) => a.isCorrect).length;

  const handleCheck = () => {
    if (pendingChoice === null) return;
    recordQuizAnswer(q.id, pendingChoice, pendingChoice === q.correctIndex);
  };

  const handleSelectQuestion = (idx: number) => {
    setCurrentIdx(idx);
    setPendingChoice(null);
  };

  return (
    <StudentSidebarLayout>
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6 animate-fade-slide-in">
        <header className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <span className="text-label-caps font-label-caps text-primary uppercase">
              Practice &amp; Checkpoints
            </span>
            <h1 className="font-display-lg-mobile sm:font-display-lg text-display-lg-mobile sm:text-display-lg text-on-surface mt-1">
              Practice Quiz
            </h1>
            <p className="text-sm text-on-surface-variant mt-1">
              Test your mental model of binary search, C pointers, sorting, SQL joins, and Python tracing.
            </p>
          </div>
          <div className="flex items-center gap-3">
            <div className="px-3.5 py-2 rounded-lg bg-surface-container-lowest border border-outline-variant text-xs font-semibold text-on-surface tabular-nums">
              Score: {correctCount} / {QUIZ_QUESTIONS.length} ({answeredCount} answered)
            </div>
            <button
              type="button"
              onClick={() => {
                resetQuizAnswers();
                setPendingChoice(null);
                setCurrentIdx(0);
              }}
              className="px-3 py-2 rounded-lg border border-outline-variant text-xs font-semibold text-on-surface-variant hover:bg-surface-container-low"
            >
              Reset Quiz
            </button>
          </div>
        </header>

        {/* Question Pills */}
        <div className="flex flex-wrap gap-2">
          {QUIZ_QUESTIONS.map((item, idx) => {
            const ans = state.quizAnswers[item.id];
            const active = idx === currentIdx;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelectQuestion(idx)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors ${
                  active
                    ? 'bg-primary-container text-on-primary border-primary-container'
                    : ans
                    ? ans.isCorrect
                      ? 'bg-emerald-50 text-emerald-800 border-emerald-300'
                      : 'bg-error-container text-on-error-container border-error/40'
                    : 'bg-surface-container-lowest text-on-surface-variant border-outline-variant hover:bg-surface-container-low'
                }`}
              >
                Q{idx + 1}: {item.topic}
              </button>
            );
          })}
        </div>

        {/* Question Card */}
        <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-6 space-y-5">
          <div className="flex items-center justify-between">
            <span className="px-2.5 py-0.5 rounded-full bg-secondary-fixed text-on-secondary-fixed-variant text-xs font-semibold">
              {q.topic}
            </span>
            <span className="text-xs text-on-surface-variant tabular-nums">
              Question {currentIdx + 1} of {QUIZ_QUESTIONS.length}
            </span>
          </div>

          <h2 className="font-title-sm text-title-sm text-on-surface">{q.prompt}</h2>

          <pre className="p-4 rounded-lg bg-surface-container-low border border-outline-variant font-code-base text-code-base text-on-surface overflow-x-auto">
            <code>{q.codeSnippet}</code>
          </pre>

          <div className="space-y-2.5" role="radiogroup" aria-label="Answer options">
            {q.options.map((opt, idx) => {
              const isSelected = selected === idx;
              const isCorrectOption = idx === q.correctIndex;
              let style = 'border-outline-variant bg-surface-container-lowest hover:bg-surface-container-low';
              if (recorded) {
                if (isCorrectOption) {
                  style = 'border-emerald-600 bg-emerald-50 text-emerald-900 font-semibold';
                } else if (isSelected && !recorded.isCorrect) {
                  style = 'border-error bg-error-container text-on-error-container';
                }
              } else if (isSelected) {
                style = 'border-primary bg-primary-fixed/50 text-on-primary-fixed font-medium';
              }

              return (
                <button
                  key={idx}
                  type="button"
                  role="radio"
                  aria-checked={isSelected}
                  disabled={Boolean(recorded)}
                  onClick={() => setPendingChoice(idx)}
                  className={`w-full text-left px-4 py-3 rounded-lg border text-sm transition-colors flex items-center justify-between ${style}`}
                >
                  <span>{opt}</span>
                  {recorded && isCorrectOption && (
                    <span className="material-symbols-outlined text-[18px] text-emerald-700">check_circle</span>
                  )}
                  {recorded && isSelected && !isCorrectOption && (
                    <span className="material-symbols-outlined text-[18px] text-error">cancel</span>
                  )}
                </button>
              );
            })}
          </div>

          {recorded && (
            <div
              className={`p-4 rounded-lg border text-sm ${
                recorded.isCorrect
                  ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
                  : 'bg-amber-50 border-amber-200 text-amber-900'
              }`}
            >
              <p className="font-semibold mb-1">
                {recorded.isCorrect ? 'Correct!' : 'Not quite — here is why:'}
              </p>
              <p>{q.explanation}</p>
            </div>
          )}

          <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-outline-variant/60">
            <button
              type="button"
              disabled={currentIdx === 0}
              onClick={() => handleSelectQuestion(currentIdx - 1)}
              className="px-4 py-2 rounded-lg border border-outline-variant text-sm font-medium text-on-surface disabled:opacity-40 hover:bg-surface-container-low"
            >
              Previous
            </button>
            <div className="flex items-center gap-2">
              {!recorded && (
                <button
                  type="button"
                  disabled={pendingChoice === null}
                  onClick={handleCheck}
                  className="px-5 py-2 rounded-lg bg-primary-container text-on-primary text-sm font-semibold disabled:opacity-40 hover:bg-primary transition-colors"
                >
                  Check Answer
                </button>
              )}
              {currentIdx < QUIZ_QUESTIONS.length - 1 ? (
                <button
                  type="button"
                  onClick={() => handleSelectQuestion(currentIdx + 1)}
                  className="px-4 py-2 rounded-lg bg-surface-container-low border border-outline-variant text-sm font-semibold text-on-surface hover:bg-surface-container"
                >
                  Next Question →
                </button>
              ) : (
                <Link
                  to="/profile"
                  className="px-4 py-2 rounded-lg bg-secondary text-on-secondary text-sm font-semibold"
                >
                  View Progress
                </Link>
              )}
            </div>
          </div>
        </div>
      </div>
    </StudentSidebarLayout>
  );
};
