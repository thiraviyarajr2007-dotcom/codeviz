import React from 'react';

export interface StudyStreakCardProps {
  activityDates: string[];
  compact?: boolean;
}

function toIsoDate(d: Date): string {
  return d.toISOString().slice(0, 10);
}

export function computeStudyStreak(activityDates: string[], referenceDate = new Date()): number {
  const set = new Set(activityDates);
  if (set.size === 0) return 0;

  const today = new Date(Date.UTC(referenceDate.getUTCFullYear(), referenceDate.getUTCMonth(), referenceDate.getUTCDate()));
  const todayStr = toIsoDate(today);
  const yesterday = new Date(today);
  yesterday.setUTCDate(yesterday.getUTCDate() - 1);
  const yesterdayStr = toIsoDate(yesterday);

  let cursor: Date | null = null;
  if (set.has(todayStr)) cursor = today;
  else if (set.has(yesterdayStr)) cursor = yesterday;
  else return 0;

  let streak = 0;
  while (cursor && set.has(toIsoDate(cursor))) {
    streak += 1;
    cursor = new Date(cursor);
    cursor.setUTCDate(cursor.getUTCDate() - 1);
  }
  return streak;
}

export const StudyStreakCard: React.FC<StudyStreakCardProps> = ({ activityDates, compact = false }) => {
  const streak = computeStudyStreak(activityDates);
  const activeSet = new Set(activityDates);

  const today = new Date();
  const days = Array.from({ length: 7 }, (_, i) => {
    const d = new Date(Date.UTC(today.getUTCFullYear(), today.getUTCMonth(), today.getUTCDate()));
    d.setUTCDate(d.getUTCDate() - (6 - i));
    const iso = toIsoDate(d);
    const label = d.toLocaleDateString('en-US', { weekday: 'narrow', timeZone: 'UTC' });
    return { iso, label, active: activeSet.has(iso) };
  });

  return (
    <section
      aria-label="Daily study streak"
      className={`rounded-xl border border-outline-variant bg-surface-container-lowest ${
        compact ? 'p-4' : 'p-6'
      } space-y-4 depth-card`}
    >
      <div className="flex items-center justify-between gap-3">
        <div>
          <div className="text-xs font-medium uppercase tracking-[0.06em] text-on-surface-variant">Daily Study Streak</div>
          <div className="text-2xl font-semibold text-primary-ink tabular-nums mt-1">
            {streak} {streak === 1 ? 'day' : 'days'}
          </div>
        </div>
        <span className="px-2.5 py-1 rounded-full bg-primary-fixed text-on-primary-fixed-variant text-xs font-semibold tabular-nums">
          {activityDates.length} active {activityDates.length === 1 ? 'day' : 'days'}
        </span>
      </div>

      <div className="grid grid-cols-7 gap-2" aria-label="Last 7 days activity">
        {days.map((day) => (
          <div
            key={day.iso}
            title={day.iso}
            className={`min-h-[40px] rounded-lg py-2 text-center text-xs font-semibold border ${
              day.active
                ? 'bg-primary-container text-on-primary border-primary-container'
                : 'bg-surface-container-low text-on-surface-variant border-outline-variant'
            }`}
          >
            <span className="block">{day.label}</span>
          </div>
        ))}
      </div>
    </section>
  );
};
