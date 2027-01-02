import React, { useEffect, useMemo, useState } from 'react';
import { UnifiedTopBar } from '../components/UnifiedNavShell';
import { SiteFooter } from '../components/SiteFooter';
import { ARENA_CHALLENGES } from '../data/arenaChallenges';
import { useAppState } from '../state/AppContext';
import type {
  ArenaChallenge,
  ArenaGameMode,
  ArenaGameStatus,
  ArenaSessionResult,
  ArenaTrack,
  BugHuntPayload,
  DsaEscapePayload,
  GraphBossPayload,
  SqlDetectivePayload,
} from '../types/arena';
import {
  HINT_COSTS,
  calculateArenaScore,
  formatArenaTime,
  getComboMultiplier,
} from '../engine/arenaEngine';
import { BugHuntGame } from '../components/arena/BugHuntGame';
import { SqlDetectiveGame } from '../components/arena/SqlDetectiveGame';
import { DsaEscapeGame } from '../components/arena/DsaEscapeGame';
import { GraphBossGame } from '../components/arena/GraphBossGame';
import { ArenaResultCard } from '../components/arena/ArenaResultCard';

const TRACK_LABELS: Record<'all' | ArenaTrack, string> = {
  all: 'All Arenas',
  python: 'Python Bug Hunter',
  sql: 'SQL Crime Lab',
  c: 'C Memory Defusal',
  'linear-dsa': 'DSA Escape',
  'nonlinear-dsa': 'Graph Boss',
};

export const ArenaPage: React.FC = () => {
  const { state, recordArenaResult } = useAppState();
  const arenaStats = state.arenaStats ?? {
    totalXp: 0,
    currentStreak: 0,
    bestStreak: 0,
    completedChallengeIds: [],
  };

  const [mode, setMode] = useState<ArenaGameMode>('time-attack');
  const [trackFilter, setTrackFilter] = useState<'all' | ArenaTrack>('all');
  const [status, setStatus] = useState<ArenaGameStatus>('lobby');
  const [activeChallenge, setActiveChallenge] = useState<ArenaChallenge | null>(null);
  const [sessionKey, setSessionKey] = useState(0);

  const [hearts, setHearts] = useState(3);
  const [secondsLeft, setSecondsLeft] = useState(180);
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [comboStreak, setComboStreak] = useState(0);
  const [bestCombo, setBestCombo] = useState(1);
  const [revealedHintLevels, setRevealedHintLevels] = useState<Array<1 | 2 | 3>>([]);
  const [result, setResult] = useState<ArenaSessionResult | null>(null);

  const visibleChallenges = useMemo(
    () => ARENA_CHALLENGES.filter((c) => trackFilter === 'all' || c.track === trackFilter),
    [trackFilter],
  );

  const startChallenge = (challenge: ArenaChallenge) => {
    setActiveChallenge(challenge);
    setHearts(challenge.maxHearts);
    setSecondsLeft(challenge.timeLimitSeconds);
    setElapsedSeconds(0);
    setComboStreak(0);
    setBestCombo(1);
    setRevealedHintLevels([]);
    setResult(null);
    setSessionKey((k) => k + 1);
    setStatus('playing');
  };

  useEffect(() => {
    if (status !== 'playing' || !activeChallenge) return;
    const timer = window.setInterval(() => {
      setElapsedSeconds((e) => e + 1);
      if (mode === 'time-attack') {
        setSecondsLeft((prev) => {
          if (prev <= 1) {
            window.clearInterval(timer);
            const failRes: ArenaSessionResult = {
              challengeId: activeChallenge.id,
              won: false,
              mode,
              xpEarned: 0,
              accuracyPct: 0,
              bestCombo,
              elapsedSeconds: activeChallenge.timeLimitSeconds,
              heartsLeft: hearts,
              maxHearts: activeChallenge.maxHearts,
              hintsUsed: revealedHintLevels.length,
              achievementTitle: activeChallenge.achievementTitle,
            };
            recordArenaResult(activeChallenge.id, false, 0);
            setResult(failRes);
            setStatus('failed');
            return 0;
          }
          return prev - 1;
        });
      }
    }, 1000);
    return () => window.clearInterval(timer);
  }, [status, mode, activeChallenge, bestCombo, hearts, revealedHintLevels.length, recordArenaResult]);

  const handleActionCorrect = () => {
    setComboStreak((prev) => {
      const next = prev + 1;
      const mult = getComboMultiplier(next);
      setBestCombo((b) => Math.max(b, mult));
      return next;
    });
  };

  const handleActionWrong = () => {
    setComboStreak(0);
    if (mode !== 'time-attack' || !activeChallenge) return;
    setHearts((prev) => {
      const next = prev - 1;
      if (next <= 0) {
        const failRes: ArenaSessionResult = {
          challengeId: activeChallenge.id,
          won: false,
          mode,
          xpEarned: 0,
          accuracyPct: 0,
          bestCombo,
          elapsedSeconds,
          heartsLeft: 0,
          maxHearts: activeChallenge.maxHearts,
          hintsUsed: revealedHintLevels.length,
          achievementTitle: activeChallenge.achievementTitle,
        };
        recordArenaResult(activeChallenge.id, false, 0);
        setResult(failRes);
        setStatus('failed');
      }
      return Math.max(0, next);
    });
  };

  const handleWin = ({ attempts }: { attempts: number }) => {
    if (!activeChallenge) return;
    const wrongAttempts = Math.max(0, attempts - 1);
    const correctnessPct = Math.max(60, 100 - wrongAttempts * 15);
    const speedPct =
      mode === 'zen'
        ? 100
        : Math.max(20, Math.round((secondsLeft / activeChallenge.timeLimitSeconds) * 100));

    const { accuracyPct, xpEarned } = calculateArenaScore({
      baseXp: activeChallenge.xpReward,
      correctnessPct,
      understandingPct: 100,
      efficiencyPct: wrongAttempts === 0 ? 100 : 85,
      executionPct: 100,
      speedPct,
      mode,
      hintsUsedLevels: revealedHintLevels,
      bestCombo: Math.max(bestCombo, getComboMultiplier(comboStreak + 1)),
    });

    const winRes: ArenaSessionResult = {
      challengeId: activeChallenge.id,
      won: true,
      mode,
      xpEarned,
      accuracyPct,
      bestCombo: Math.max(bestCombo, getComboMultiplier(comboStreak + 1)),
      elapsedSeconds,
      heartsLeft: hearts,
      maxHearts: activeChallenge.maxHearts,
      hintsUsed: revealedHintLevels.length,
      achievementTitle: activeChallenge.achievementTitle,
    };
    recordArenaResult(activeChallenge.id, true, xpEarned);
    setResult(winRes);
    setStatus('won');
  };

  const handleRevealNextHint = () => {
    if (!activeChallenge) return;
    const nextLevel = (revealedHintLevels.length + 1) as 1 | 2 | 3;
    if (nextLevel > activeChallenge.maxHints) return;
    setRevealedHintLevels((prev) => [...prev, nextLevel]);
  };

  return (
    <div className="min-h-screen flex flex-col bg-background text-on-surface">
      <UnifiedTopBar />

      <main className="flex-1 mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {status === 'lobby' && (
          <div className="space-y-8">
            {/* Season Overview Header */}
            <section className="rounded-2xl border border-outline-variant bg-surface-container-lowest p-6 sm:p-8">
              <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
                <div className="max-w-2xl">
                  <div className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
                    <span className="material-symbols-outlined text-[14px]" aria-hidden="true">sports_esports</span>
                    CodeViz Arena · Season 01
                  </div>
                  <h1 className="mt-3 text-3xl font-semibold tracking-tight text-on-surface sm:text-4xl">
                    Solve real technical missions, not textbook MCQs
                  </h1>
                  <p className="mt-2 text-sm text-on-surface-variant sm:text-base">
                    Hunt bugs in Python &amp; C, investigate records in live SQLite WASM, build combos, and unlock section boss badges.
                  </p>
                </div>

                <div className="grid grid-cols-3 gap-3 sm:min-w-[340px]">
                  <div className="rounded-xl border border-outline-variant bg-surface-container p-3.5">
                    <div className="flex items-center gap-1 text-xs text-on-surface-variant">
                      <span className="material-symbols-outlined text-[15px] text-amber-500" aria-hidden="true">local_fire_department</span> Streak
                    </div>
                    <div className="mt-1 text-2xl font-semibold tabular-nums text-on-surface">
                      {String(arenaStats.currentStreak).padStart(2, '0')}
                    </div>
                  </div>
                  <div className="rounded-xl border border-outline-variant bg-surface-container p-3.5">
                    <div className="flex items-center gap-1 text-xs text-on-surface-variant">
                      <span className="material-symbols-outlined text-[15px] text-primary" aria-hidden="true">emoji_events</span> Arena XP
                    </div>
                    <div className="mt-1 text-2xl font-semibold tabular-nums text-on-surface">
                      {arenaStats.totalXp.toLocaleString()}
                    </div>
                  </div>
                  <div className="rounded-xl border border-outline-variant bg-surface-container p-3.5">
                    <div className="flex items-center gap-1 text-xs text-on-surface-variant">
                      <span className="material-symbols-outlined text-[15px] text-emerald-500" aria-hidden="true">verified_user</span> Cleared
                    </div>
                    <div className="mt-1 text-2xl font-semibold tabular-nums text-on-surface">
                      {arenaStats.completedChallengeIds.length}/{ARENA_CHALLENGES.length}
                    </div>
                  </div>
                </div>
              </div>

              {/* Rank Tier & Pilot Leaderboard */}
              {(() => {
                const combinedXp = arenaStats.totalXp + state.completedLessons.length * 25 + state.verifiedProblems.length * 50;
                const rankTier =
                  combinedXp >= 1500 ? 'Grandmaster' :
                  combinedXp >= 700 ? 'Platinum' :
                  combinedXp >= 300 ? 'Gold' :
                  combinedXp >= 100 ? 'Silver' : 'Bronze I';
                const peers = [
                  { name: `${state.user.name} (You)`, xp: combinedXp, tier: rankTier, isYou: true },
                  { name: 'Kavya R.', xp: 840, tier: 'Platinum', isYou: false },
                  { name: 'Rohan M.', xp: 520, tier: 'Gold', isYou: false },
                  { name: 'Diya S.', xp: 240, tier: 'Silver', isYou: false },
                ].sort((a, b) => b.xp - a.xp);
                return (
                  <div className="mt-5 rounded-xl border border-outline-variant bg-surface-container p-4 space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <span className="material-symbols-outlined text-[18px] text-primary" aria-hidden="true">leaderboard</span>
                        <h2 className="text-sm font-bold text-on-surface">
                          Pilot XP Leaderboard · <span className="text-primary">{rankTier}</span> ({combinedXp} XP)
                        </h2>
                      </div>
                      {combinedXp === 0 && (
                        <span className="text-xs text-on-surface-variant">
                          Complete 1 lesson or Arena blitz to reach 100 XP
                        </span>
                      )}
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
                      {peers.map((p, idx) => (
                        <div
                          key={p.name}
                          className={`rounded-lg border px-3 py-2 text-xs flex items-center justify-between ${
                            p.isYou
                              ? 'border-primary/40 bg-primary-fixed/20 text-on-surface font-semibold'
                              : 'border-outline-variant bg-surface-container-lowest text-on-surface-variant'
                          }`}
                        >
                          <span className="truncate">#{idx + 1} {p.name}</span>
                          <span className="shrink-0 font-mono">{p.xp} XP</span>
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })()}

              {/* Mode Selector + Track Filter */}
              <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-outline-variant pt-5">
                <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Game Mode">
                  <button
                    type="button"
                    onClick={() => setMode('time-attack')}
                    className={`inline-flex min-h-[40px] items-center gap-2 rounded-xl border px-4 py-2 text-xs font-bold transition ${
                      mode === 'time-attack'
                        ? 'border-primary bg-primary text-white'
                        : 'border-outline-variant bg-surface-container text-on-surface hover:border-primary/50'
                    }`}
                  >
                    <span className="material-symbols-outlined text-[16px]" aria-hidden="true">timer</span>
                    Time Attack (03:00 · 3 Hearts)
                  </button>
                  <button
                    type="button"
                    onClick={() => setMode('zen')}
                    className={`inline-flex min-h-[40px] items-center gap-2 rounded-xl border px-4 py-2 text-xs font-bold transition ${
                      mode === 'zen'
                        ? 'border-primary bg-primary text-white'
                        : 'border-outline-variant bg-surface-container text-on-surface hover:border-primary/50'
                    }`}
                  >
                    <span className="material-symbols-outlined text-[16px]" aria-hidden="true">all_inclusive</span>
                    Zen Mode (Unlimited · No Timer)
                  </button>
                </div>

                <div className="flex flex-wrap gap-2" role="group" aria-label="Track Filter">
                  {(['all', 'python', 'sql', 'c', 'linear-dsa', 'nonlinear-dsa'] as const).map((t) => (
                    <button
                      key={t}
                      type="button"
                      onClick={() => setTrackFilter(t)}
                      className={`min-h-[40px] sm:min-h-[36px] rounded-full border px-3 py-1 text-xs font-semibold transition ${
                        trackFilter === t
                          ? 'border-primary bg-primary/10 text-primary'
                          : 'border-outline-variant bg-surface-container text-on-surface-variant hover:text-on-surface'
                      }`}
                    >
                      {TRACK_LABELS[t]}
                    </button>
                  ))}
                </div>
              </div>
            </section>

            {/* Challenge Grid */}
            <section className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {visibleChallenges.map((challenge) => {
                const cleared = arenaStats.completedChallengeIds.includes(challenge.id);
                return (
                  <article
                    key={challenge.id}
                    className="flex flex-col justify-between rounded-2xl border border-outline-variant bg-surface-container-lowest p-5 transition hover:border-primary/50"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-surface-container px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-on-surface-variant">
                          {challenge.gameType === 'bug-hunt' ? (
                            <span className="material-symbols-outlined text-[14px] text-primary" aria-hidden="true">bug_report</span>
                          ) : (
                            <span className="material-symbols-outlined text-[14px] text-primary" aria-hidden="true">database</span>
                          )}
                          {challenge.track.toUpperCase()} · {challenge.difficulty}
                        </span>
                        {cleared && (
                          <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-600 dark:text-emerald-400">
                            <span className="material-symbols-outlined text-[16px]" aria-hidden="true">check_circle</span> Cleared
                          </span>
                        )}
                      </div>

                      <p className="mt-3 text-[11px] font-bold uppercase tracking-wider text-primary">
                        {challenge.sectionLabel}
                      </p>
                      <h2 className="mt-1 text-lg font-bold text-on-surface">{challenge.title}</h2>
                      <p className="mt-1.5 text-sm text-on-surface-variant">{challenge.description}</p>
                    </div>

                    <div className="mt-5 flex items-center justify-between gap-3 border-t border-outline-variant pt-4">
                      <span className="text-xs font-semibold text-on-surface-variant">
                        Reward: <strong className="text-on-surface">+{challenge.xpReward} XP</strong>
                      </span>
                      <button
                        type="button"
                        onClick={() => startChallenge(challenge)}
                        className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl bg-primary px-4 py-2 text-xs font-bold text-white transition hover:opacity-90"
                      >
                        <span className="material-symbols-outlined text-[16px]" aria-hidden="true">play_arrow</span>
                        Play
                      </button>
                    </div>
                  </article>
                );
              })}
            </section>
          </div>
        )}

        {status === 'playing' && activeChallenge && (
          <div className="space-y-5">
            {/* Active Game HUD */}
            <header className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-outline-variant bg-surface-container-lowest p-4">
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => setStatus('lobby')}
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-outline-variant bg-surface-container px-3 py-1.5 text-xs font-semibold text-on-surface hover:bg-surface-container-high"
                >
                  <span className="material-symbols-outlined text-[16px]" aria-hidden="true">arrow_back</span>
                  Arena
                </button>
                <div>
                  <div className="text-[11px] font-bold uppercase tracking-wider text-primary">
                    {activeChallenge.sectionLabel}
                  </div>
                  <h1 className="text-base font-bold text-on-surface sm:text-lg">{activeChallenge.title}</h1>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                {/* Hearts */}
                <div className="flex items-center gap-1.5 rounded-xl border border-outline-variant bg-surface-container px-3 py-1.5 text-xs font-bold">
                  {mode === 'zen' ? (
                    <>
                      <span className="material-symbols-outlined text-[16px] text-emerald-500" aria-hidden="true">all_inclusive</span>
                      <span>Zen Hearts</span>
                    </>
                  ) : (
                    Array.from({ length: activeChallenge.maxHearts }).map((_, idx) => (
                      <span
                        key={idx}
                        className={`material-symbols-outlined text-[16px] ${
                          idx < hearts ? 'text-rose-500' : 'text-on-surface-variant/40'
                        }`}
                        aria-hidden="true"
                      >
                        favorite
                      </span>
                    ))
                  )}
                </div>

                {/* Combo */}
                <div className="flex items-center gap-1.5 rounded-xl border border-outline-variant bg-surface-container px-3 py-1.5 text-xs font-bold">
                  <span className="material-symbols-outlined text-[16px] text-amber-500" aria-hidden="true">local_fire_department</span>
                  <span>x{getComboMultiplier(comboStreak)} Combo</span>
                </div>

                {/* Timer */}
                <div className="flex items-center gap-1.5 rounded-xl border border-outline-variant bg-surface-container px-3 py-1.5 font-mono text-xs font-bold">
                  <span className="material-symbols-outlined text-[16px] text-primary" aria-hidden="true">timer</span>
                  <span>{mode === 'zen' ? '∞' : formatArenaTime(secondsLeft)}</span>
                </div>

                {/* Hint Button */}
                <button
                  type="button"
                  onClick={handleRevealNextHint}
                  disabled={revealedHintLevels.length >= activeChallenge.maxHints}
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-amber-500/40 bg-amber-500/10 px-3 py-1.5 text-xs font-bold text-on-surface transition hover:bg-amber-500/20 disabled:opacity-50"
                >
                  <span className="material-symbols-outlined text-[16px] text-amber-500" aria-hidden="true">lightbulb</span>
                  Hint ({activeChallenge.maxHints - revealedHintLevels.length} left)
                </button>
              </div>
            </header>

            {revealedHintLevels.length > 0 && (
              <div className="space-y-2 rounded-2xl border border-amber-500/30 bg-amber-500/10 p-4">
                <div className="text-xs font-bold uppercase tracking-wider text-amber-700 dark:text-amber-300">
                  Unlocked Hints (No heart lost)
                </div>
                {revealedHintLevels.map((lvl) => {
                  const hint = activeChallenge.payload.hints.find((h) => h.level === lvl);
                  if (!hint) return null;
                  return (
                    <p key={lvl} className="text-xs text-on-surface">
                      <strong>Hint {lvl} (-{HINT_COSTS[lvl]} XP):</strong> {hint.text}
                    </p>
                  );
                })}
              </div>
            )}

            {activeChallenge.gameType === 'bug-hunt' && (
              <BugHuntGame
                key={`${activeChallenge.id}-${sessionKey}`}
                payload={activeChallenge.payload as BugHuntPayload}
                onActionCorrect={handleActionCorrect}
                onActionWrong={handleActionWrong}
                onWin={handleWin}
              />
            )}
            {activeChallenge.gameType === 'sql-detective' && (
              <SqlDetectiveGame
                key={`${activeChallenge.id}-${sessionKey}`}
                payload={activeChallenge.payload as SqlDetectivePayload}
                onActionCorrect={handleActionCorrect}
                onActionWrong={handleActionWrong}
                onWin={handleWin}
              />
            )}
            {activeChallenge.gameType === 'dsa-escape' && (
              <DsaEscapeGame
                key={`${activeChallenge.id}-${sessionKey}`}
                payload={activeChallenge.payload as DsaEscapePayload}
                onActionCorrect={handleActionCorrect}
                onActionWrong={handleActionWrong}
                onWin={handleWin}
              />
            )}
            {activeChallenge.gameType === 'graph-boss' && (
              <GraphBossGame
                key={`${activeChallenge.id}-${sessionKey}`}
                payload={activeChallenge.payload as GraphBossPayload}
                onActionCorrect={handleActionCorrect}
                onActionWrong={handleActionWrong}
                onWin={handleWin}
              />
            )}
          </div>
        )}

        {(status === 'won' || status === 'failed') && activeChallenge && result && (
          <ArenaResultCard
            challenge={activeChallenge}
            result={result}
            playerName={state.user.name}
            onRetry={() => startChallenge(activeChallenge)}
            onBackToLobby={() => setStatus('lobby')}
          />
        )}
      </main>

      <SiteFooter />
    </div>
  );
};

export default ArenaPage;
