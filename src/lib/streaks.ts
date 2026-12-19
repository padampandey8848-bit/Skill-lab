import { BADGE_DEFINITIONS } from "./constants";
import { addDays, getTodayKey } from "./date-utils";
import type {
  ChallengeSettings,
  DayEntry,
  EvaluatedBadge,
  SpendCategory,
  TrackerStats,
} from "./types";

function computeStreakRuns(entries: Record<string, DayEntry>): Array<{ start: string; end: string; length: number }> {
  const noSpendDates = Object.values(entries)
    .filter((entry) => entry.status === "no-spend")
    .map((entry) => entry.date)
    .sort();

  const runs: Array<{ start: string; end: string; length: number }> = [];
  for (const date of noSpendDates) {
    const prev = runs[runs.length - 1];
    if (prev && addDays(prev.end, 1) === date) {
      prev.end = date;
      prev.length += 1;
    } else {
      runs.push({ start: date, end: date, length: 1 });
    }
  }
  return runs;
}

export function calculateTrackerStats(
  entries: Record<string, DayEntry>,
  settings: ChallengeSettings,
  todayKey = getTodayKey()
): TrackerStats {
  const allEntries = Object.values(entries).filter((e) => e.date <= todayKey);
  const noSpendEntries = allEntries.filter((e) => e.status === "no-spend");
  const spentEntries = allEntries.filter((e) => e.status === "spent");

  const totalNoSpendDays = noSpendEntries.length;
  const totalSpentDays = spentEntries.length;
  const totalLoggedDays = allEntries.length;
  const noSpendRate =
    totalLoggedDays > 0 ? Math.round((totalNoSpendDays / totalLoggedDays) * 100) : 0;

  const todayEntry = entries[todayKey];
  const todayStatus = todayEntry ? todayEntry.status : null;

  // Current streak: count backwards from today; if today isn't logged yet, preserve yesterday's active streak!
  let currentStreak = 0;
  let cursor = todayStatus === "no-spend" ? todayKey : todayStatus === "spent" ? null : addDays(todayKey, -1);

  while (cursor && entries[cursor]?.status === "no-spend") {
    currentStreak += 1;
    cursor = addDays(cursor, -1);
  }

  const runs = computeStreakRuns(entries);
  const longestStreak = runs.reduce((max, run) => Math.max(max, run.length), 0);

  // Detect Comeback Kid: a 3+ day no-spend run starting after at least one "spent" day
  const earliestSpent = spentEntries.map((e) => e.date).sort()[0];
  const comebackRun = earliestSpent
    ? runs.find((run) => run.start > earliestSpent && run.length >= 3)
    : undefined;
  const hasComeback = Boolean(comebackRun);

  // Savings & spending math
  const totalNonEssentialSpent = spentEntries.reduce(
    (sum, e) => sum + (e.amountSpent ?? 0),
    0
  );
  const temptationEntries = allEntries.filter((e) => (e.temptationSaved ?? 0) > 0);
  const totalTemptationsSaved = temptationEntries.reduce(
    (sum, e) => sum + (e.temptationSaved ?? 0),
    0
  );
  const temptationCount = temptationEntries.length;

  const estimatedSaved = totalNoSpendDays * settings.dailyBudget + totalTemptationsSaved;
  const netSaved = estimatedSaved - totalNonEssentialSpent;

  const goalProgress = Math.min(
    100,
    Math.round((Math.max(currentStreak, 0) / Math.max(settings.goalDays, 1)) * 100)
  );

  // Category totals for slip days
  const catMap = new Map<SpendCategory, { amount: number; count: number }>();
  for (const entry of spentEntries) {
    const cat = entry.category ?? "Other";
    const cur = catMap.get(cat) ?? { amount: 0, count: 0 };
    cur.amount += entry.amountSpent ?? 0;
    cur.count += 1;
    catMap.set(cat, cur);
  }

  const categoryTotals = Array.from(catMap.entries())
    .map(([category, info]) => ({
      category,
      amount: Math.round(info.amount * 100) / 100,
      count: info.count,
      percent:
        totalNonEssentialSpent > 0
          ? Math.round((info.amount / totalNonEssentialSpent) * 100)
          : Math.round((info.count / Math.max(totalSpentDays, 1)) * 100),
    }))
    .sort((a, b) => b.amount - a.amount || b.count - a.count);

  // Evaluate badges
  const budgetMultiple =
    settings.dailyBudget > 0 ? Math.max(0, netSaved) / settings.dailyBudget : 0;

  const badges: EvaluatedBadge[] = BADGE_DEFINITIONS.map((def) => {
    if (def.kind === "streak") {
      const unlockedRun = runs.find((run) => run.length >= def.threshold);
      const unlockedOn = unlockedRun
        ? addDays(unlockedRun.start, def.threshold - 1)
        : undefined;
      const currentValue = Math.min(longestStreak, def.threshold);
      return {
        ...def,
        unlocked: longestStreak >= def.threshold,
        progress: Math.min(100, Math.round((longestStreak / def.threshold) * 100)),
        currentValue,
        remaining: Math.max(0, def.threshold - longestStreak),
        unlockedOn,
      };
    }

    if (def.id === "habit-temptation") {
      return {
        ...def,
        unlocked: temptationCount >= def.threshold,
        progress: Math.min(100, Math.round((temptationCount / def.threshold) * 100)),
        currentValue: Math.min(temptationCount, def.threshold),
        remaining: Math.max(0, def.threshold - temptationCount),
      };
    }

    if (def.id === "habit-comeback") {
      const afterSpentBest = earliestSpent
        ? runs
            .filter((r) => r.start > earliestSpent)
            .reduce((m, r) => Math.max(m, r.length), 0)
        : 0;
      return {
        ...def,
        unlocked: hasComeback,
        progress: Math.min(100, Math.round((afterSpentBest / def.threshold) * 100)),
        currentValue: Math.min(afterSpentBest, def.threshold),
        remaining: Math.max(0, def.threshold - afterSpentBest),
        unlockedOn: comebackRun ? addDays(comebackRun.start, 2) : undefined,
      };
    }

    // habit-saver
    const ratio = Math.floor(budgetMultiple * 10) / 10;
    return {
      ...def,
      unlocked: budgetMultiple >= def.threshold,
      progress: Math.min(100, Math.round((budgetMultiple / def.threshold) * 100)),
      currentValue: Math.min(ratio, def.threshold),
      remaining: Math.max(0, Math.round((def.threshold - budgetMultiple) * 10) / 10),
    };
  });

  const nextStreakBadge =
    badges.find((b) => b.kind === "streak" && !b.unlocked) ?? null;

  return {
    currentStreak,
    longestStreak,
    todayStatus,
    totalNoSpendDays,
    totalSpentDays,
    totalLoggedDays,
    noSpendRate,
    totalNonEssentialSpent: Math.round(totalNonEssentialSpent * 100) / 100,
    totalTemptationsSaved: Math.round(totalTemptationsSaved * 100) / 100,
    temptationCount,
    estimatedSaved: Math.round(estimatedSaved * 100) / 100,
    netSaved: Math.round(netSaved * 100) / 100,
    goalProgress,
    hasComeback,
    nextStreakBadge,
    categoryTotals,
    badges,
    unlockedBadgeCount: badges.filter((b) => b.unlocked).length,
  };
}
