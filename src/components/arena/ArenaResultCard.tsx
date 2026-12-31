import React from 'react';
import type { ArenaChallenge, ArenaSessionResult } from '../../types/arena';
import { formatArenaTime } from '../../engine/arenaEngine';

interface ArenaResultCardProps {
  challenge: ArenaChallenge;
  result: ArenaSessionResult;
  playerName: string;
  onRetry: () => void;
  onBackToLobby: () => void;
}

export const ArenaResultCard: React.FC<ArenaResultCardProps> = ({
  challenge,
  result,
  playerName,
  onRetry,
  onBackToLobby,
}) => {
  return (
    <section
      aria-label="Arena Result Card"
      className="mx-auto max-w-2xl rounded-2xl border border-outline-variant bg-surface-container-lowest p-6 shadow-sm sm:p-8"
    >
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-outline-variant pb-5">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-primary">
            CODEVIZ ARENA · {challenge.sectionLabel}
          </p>
          <h2 className="mt-1 flex items-center gap-2 text-2xl font-bold text-on-surface">
            {result.won ? (
              <>
                <span className="material-symbols-outlined text-[24px] text-emerald-600 dark:text-emerald-400" aria-hidden="true">check_circle</span>
                VICTORY
              </>
            ) : (
              <>
                <span className="material-symbols-outlined text-[24px] text-rose-600 dark:text-rose-400" aria-hidden="true">cancel</span>
                CHALLENGE FAILED
              </>
            )}
          </h2>
          <p className="mt-1 text-sm text-on-surface-variant">
            {challenge.title} · Player: <strong className="text-on-surface">{playerName}</strong>
          </p>
        </div>

        <div className="rounded-xl border border-primary/30 bg-primary/10 px-4 py-2 text-right">
          <div className="text-xs font-semibold uppercase tracking-wide text-primary">
            {result.mode === 'zen' ? 'Zen Practice' : 'Time Attack'}
          </div>
          <div className="text-2xl font-extrabold text-on-surface">
            {result.won ? `+${result.xpEarned.toLocaleString()} XP` : '0 XP'}
          </div>
        </div>
      </div>

      <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
        <div className="rounded-xl border border-outline-variant bg-surface-container p-3">
          <div className="text-xs text-on-surface-variant">Accuracy</div>
          <div className="mt-1 text-lg font-bold text-on-surface">{result.accuracyPct}%</div>
        </div>
        <div className="rounded-xl border border-outline-variant bg-surface-container p-3">
          <div className="flex items-center gap-1 text-xs text-on-surface-variant">
            <span className="material-symbols-outlined text-[15px] text-amber-500" aria-hidden="true">local_fire_department</span> Best Combo
          </div>
          <div className="mt-1 text-lg font-bold text-on-surface">x{result.bestCombo}</div>
        </div>
        <div className="rounded-xl border border-outline-variant bg-surface-container p-3">
          <div className="flex items-center gap-1 text-xs text-on-surface-variant">
            <span className="material-symbols-outlined text-[15px] text-primary" aria-hidden="true">timer</span> Time
          </div>
          <div className="mt-1 text-lg font-bold text-on-surface">{formatArenaTime(result.elapsedSeconds)}</div>
        </div>
        <div className="rounded-xl border border-outline-variant bg-surface-container p-3">
          <div className="flex items-center gap-1 text-xs text-on-surface-variant">
            <span className="material-symbols-outlined text-[15px] text-rose-500" aria-hidden="true">favorite</span> Hearts Left
          </div>
          <div className="mt-1 text-lg font-bold text-on-surface">
            {result.mode === 'zen' ? '∞' : `${result.heartsLeft}/${result.maxHearts}`}
          </div>
        </div>
      </div>

      {result.won && (
        <div className="mt-5 flex items-center gap-3 rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-4">
          <span className="material-symbols-outlined text-[24px] shrink-0 text-emerald-600 dark:text-emerald-400" aria-hidden="true">workspace_premium</span>
          <div>
            <div className="text-xs font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-300">
              Achievement Unlocked
            </div>
            <div className="text-sm font-bold text-on-surface">{result.achievementTitle}</div>
          </div>
        </div>
      )}

      <p className="mt-4 text-xs text-on-surface-variant">
        Challenge ID: <code className="font-mono">{challenge.id}</code> · Mode: {result.mode} · Hints used:{' '}
        {result.hintsUsed} · Local practice scorecard (not a proctored credential).
      </p>

      <div className="mt-6 flex flex-wrap gap-3">
        <button
          type="button"
          onClick={onRetry}
          className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-primary px-5 py-2.5 text-sm font-semibold text-white transition hover:opacity-90"
        >
          <span className="material-symbols-outlined text-[16px]" aria-hidden="true">replay</span>
          Play Again
        </button>
        <button
          type="button"
          onClick={onBackToLobby}
          className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-outline-variant bg-surface-container px-5 py-2.5 text-sm font-semibold text-on-surface transition hover:bg-surface-container-high"
        >
          Back to Arena
        </button>
      </div>
    </section>
  );
};
