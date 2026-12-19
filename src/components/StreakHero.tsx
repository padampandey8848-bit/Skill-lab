"use client";

import { Award, Flame, PiggyBank, TrendingUp, Trophy } from "lucide-react";
import { formatMoney } from "@/lib/date-utils";
import type { ChallengeSettings, TrackerStats } from "@/lib/types";

interface StreakHeroProps {
  stats: TrackerStats;
  settings: ChallengeSettings;
}

export function StreakHero({ stats, settings }: StreakHeroProps) {
  const daysToGoal = Math.max(0, settings.goalDays - stats.currentStreak);

  return (
    <section aria-label="Streak overview" className="grid grid-cols-2 gap-3 lg:grid-cols-4">
      {/* Primary Current Streak card */}
      <div className="col-span-2 flex flex-col justify-between rounded-2xl border border-emerald-800/15 bg-gradient-to-br from-emerald-800 via-emerald-800 to-teal-900 p-5 text-white shadow-sm sm:p-6 dark:border-emerald-700/30 dark:from-emerald-900 dark:via-[#0f2922] dark:to-[#0d1f1b]">
        <div className="flex items-start justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-emerald-100">
              <Flame className="h-3.5 w-3.5 text-amber-300" />
              <span>Current Streak</span>
            </div>
            <div className="mt-3 flex items-baseline gap-2">
              <span className="text-4xl font-extrabold tracking-tight sm:text-5xl">
                {stats.currentStreak}
              </span>
              <span className="text-sm font-medium text-emerald-100/90">
                consecutive day{stats.currentStreak === 1 ? "" : "s"}
              </span>
            </div>
          </div>

          <div className="rounded-xl bg-white/10 px-3 py-2 text-right backdrop-blur-sm">
            <div className="text-[10px] font-semibold uppercase tracking-wider text-emerald-200">
              Goal
            </div>
            <div className="font-mono text-sm font-bold text-white">
              {stats.goalProgress}%
            </div>
          </div>
        </div>

        <div className="mt-5">
          <div className="mb-1.5 flex items-center justify-between text-xs text-emerald-100/90">
            <span>
              {daysToGoal === 0
                ? `${settings.goalDays}-day goal reached!`
                : `${daysToGoal} day${daysToGoal === 1 ? "" : "s"} to ${settings.goalDays}-day goal`}
            </span>
            {stats.nextStreakBadge && (
              <span className="inline-flex items-center gap-1 font-medium text-amber-200">
                <Award className="h-3.5 w-3.5" />
                Next: {stats.nextStreakBadge.title} ({stats.nextStreakBadge.remaining}d)
              </span>
            )}
          </div>
          <div className="h-2.5 w-full overflow-hidden rounded-full bg-black/25">
            <div
              className="h-full rounded-full bg-gradient-to-r from-amber-300 via-amber-400 to-emerald-300 transition-all duration-500"
              style={{ width: `${Math.max(stats.goalProgress, stats.currentStreak > 0 ? 4 : 0)}%` }}
            />
          </div>
        </div>
      </div>

      {/* Longest streak + Badges */}
      <div className="flex flex-col justify-between rounded-2xl border border-stone-200 bg-white p-4 shadow-xs sm:p-5 dark:border-stone-800 dark:bg-[#111b18]">
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold uppercase tracking-wider text-stone-500 dark:text-stone-400">
            Best Streak
          </span>
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-amber-100 text-amber-700 dark:bg-amber-500/20 dark:text-amber-300">
            <Trophy className="h-4 w-4" />
          </div>
        </div>
        <div className="mt-3">
          <div className="text-3xl font-extrabold tracking-tight text-stone-900 dark:text-white">
            {stats.longestStreak}
            <span className="ml-1 text-sm font-medium text-stone-400">days</span>
          </div>
          <p className="mt-1 text-xs text-stone-500 dark:text-stone-400">
            {stats.unlockedBadgeCount} / {stats.badges.length} badges earned
          </p>
        </div>
      </div>

      {/* Estimated Net Saved */}
      <div className="flex flex-col justify-between rounded-2xl border border-stone-200 bg-white p-4 shadow-xs sm:p-5 dark:border-stone-800 dark:bg-[#111b18]">
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold uppercase tracking-wider text-stone-500 dark:text-stone-400">
            Net Saved
          </span>
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-100 text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-300">
            <PiggyBank className="h-4 w-4" />
          </div>
        </div>
        <div className="mt-3">
          <div
            className={`text-3xl font-extrabold tracking-tight ${
              stats.netSaved < 0
                ? "text-rose-600 dark:text-rose-400"
                : "text-emerald-700 dark:text-emerald-300"
            }`}
          >
            {stats.netSaved < 0 ? "-" : ""}
            {formatMoney(Math.abs(stats.netSaved), settings.currency)}
          </div>
          <p className="mt-1 flex items-center gap-1 text-xs text-stone-500 dark:text-stone-400">
            <TrendingUp className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
            <span>
              {stats.noSpendRate}% no-spend ({stats.totalNoSpendDays}/{stats.totalLoggedDays})
            </span>
          </p>
        </div>
      </div>
    </section>
  );
}
