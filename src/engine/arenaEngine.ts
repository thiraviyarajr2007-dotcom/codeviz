import type { ArenaGameMode } from '../types/arena';

export const HINT_COSTS: Record<1 | 2 | 3, number> = {
  1: 50,
  2: 100,
  3: 150,
};

/**
 * Combo multiplier table from the CodeViz Arena GDD:
 * 1-2 -> x1, 3-4 -> x1.5, 5-7 -> x2, 8-10 -> x3, 11+ -> x4.
 */
export function getComboMultiplier(streak: number): number {
  if (streak >= 11) return 4;
  if (streak >= 8) return 3;
  if (streak >= 5) return 2;
  if (streak >= 3) return 1.5;
  return 1;
}

export interface ArenaScoreInput {
  baseXp: number;
  correctnessPct: number;
  understandingPct: number;
  efficiencyPct: number;
  executionPct: number;
  speedPct: number;
  mode: ArenaGameMode;
  hintsUsedLevels: Array<1 | 2 | 3>;
  bestCombo: number;
}

/**
 * Multi-dimensional Arena scoring:
 * Time Attack: Correctness 50%, Understanding 20%, Efficiency 15%, Execution 10%, Speed 5%.
 * Zen Mode: Speed weight (5%) is redistributed to Correctness (53%) and Understanding (22%).
 */
export function calculateArenaScore(input: ArenaScoreInput): {
  accuracyPct: number;
  xpEarned: number;
  hintDeduction: number;
} {
  const clamp = (n: number) => Math.max(0, Math.min(100, n));
  const c = clamp(input.correctnessPct);
  const u = clamp(input.understandingPct);
  const eff = clamp(input.efficiencyPct);
  const ex = clamp(input.executionPct);
  const sp = clamp(input.speedPct);

  const weightedPct =
    input.mode === 'zen'
      ? c * 0.53 + u * 0.22 + eff * 0.15 + ex * 0.1
      : c * 0.5 + u * 0.2 + eff * 0.15 + ex * 0.1 + sp * 0.05;

  const accuracyPct = Math.round(weightedPct);
  const comboMult = getComboMultiplier(input.bestCombo);
  const grossXp = Math.round((input.baseXp * (accuracyPct / 100)) * comboMult);
  const hintDeduction = input.hintsUsedLevels.reduce((sum, lvl) => sum + HINT_COSTS[lvl], 0);
  const xpEarned = Math.max(25, grossXp - Math.min(hintDeduction, Math.floor(grossXp * 0.5)));

  return { accuracyPct, xpEarned, hintDeduction };
}

export function formatArenaTime(totalSeconds: number): string {
  const safe = Math.max(0, Math.floor(totalSeconds));
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

/**
 * Normalize SQL result columns and rows for order-sensitive or order-insensitive comparison.
 */
export function validateSqlTableOutput(
  actualColumns: string[],
  actualRows: (string | number | null)[][],
  expectedColumns: string[],
  expectedRows: (string | number | null)[][],
  orderSensitive: boolean,
): { ok: boolean; reason?: string } {
  const normCol = (c: string) => c.trim().toLowerCase();
  const actCols = actualColumns.map(normCol);
  const expCols = expectedColumns.map(normCol);

  if (actCols.length !== expCols.length || actCols.some((c, i) => c !== expCols[i])) {
    return {
      ok: false,
      reason: `Expected columns [${expectedColumns.join(', ')}], got [${actualColumns.join(', ') || 'none'}].`,
    };
  }

  const serializeRow = (row: (string | number | null)[]) =>
    row.map((cell) => (cell === null ? 'NULL' : String(cell).trim())).join(' | ');

  const actSerialized = actualRows.map(serializeRow);
  const expSerialized = expectedRows.map(serializeRow);

  if (actSerialized.length !== expSerialized.length) {
    return {
      ok: false,
      reason: `Expected ${expSerialized.length} row(s), got ${actSerialized.length}.`,
    };
  }

  if (orderSensitive) {
    const mismatch = actSerialized.findIndex((r, i) => r !== expSerialized[i]);
    if (mismatch !== -1) {
      return {
        ok: false,
        reason: `Row ${mismatch + 1} mismatch: expected "${expSerialized[mismatch]}", got "${actSerialized[mismatch]}".`,
      };
    }
    return { ok: true };
  }

  const sortedAct = [...actSerialized].sort();
  const sortedExp = [...expSerialized].sort();
  const mismatch = sortedAct.findIndex((r, i) => r !== sortedExp[i]);
  if (mismatch !== -1) {
    return {
      ok: false,
      reason: `Result rows do not match expected records (${expSerialized.length} expected).`,
    };
  }
  return { ok: true };
}
