"use client";

import { BarChart3, CheckCircle2, History, ShieldCheck } from "lucide-react";
import { formatMoney, formatReadableDate } from "@/lib/date-utils";
import type { ChallengeSettings, DayEntry, TrackerStats } from "@/lib/types";

interface SpendInsightsProps {
  entries: Record<string, DayEntry>;
  stats: TrackerStats;
  settings: ChallengeSettings;
  onSelectDate: (dateKey: string) => void;
}

export function SpendInsights({
  entries,
  stats,
  settings,
  onSelectDate,
}: SpendInsightsProps) {
  const recentEntries = Object.values(entries)
    .sort((a, b) => b.date.localeCompare(a.date))
    .slice(0, 6);

  return (
    <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
      {/* Category Breakdown */}
      <section className="rounded-2xl border border-stone-200 bg-white p-5 shadow-xs dark:border-stone-800 dark:bg-[#111b18]">
        <div className="mb-3 flex items-center gap-2">
          <BarChart3 className="h-4 w-4 text-rose-600 dark:text-rose-400" />
          <h3 className="text-sm font-bold text-stone-900 dark:text-white">
            Slip Categories
          </h3>
        </div>

        {stats.categoryTotals.length === 0 ? (
          <p className="rounded-xl bg-emerald-50/70 p-3.5 text-xs leading-relaxed text-emerald-800 dark:bg-emerald-950/30 dark:text-emerald-300">
            Zero non-essential spending slips logged so far — keep the streak clean!
          </p>
        ) : (
          <ul className="space-y-2.5">
            {stats.categoryTotals.map((cat) => (
              <li key={cat.category}>
                <div className="mb-1 flex items-center justify-between text-xs">
                  <span className="font-medium text-stone-700 dark:text-stone-200">
                    {cat.category}
                  </span>
                  <span className="font-mono font-semibold text-stone-800 dark:text-stone-100">
                    {formatMoney(cat.amount, settings.currency)}{" "}
                    <span className="text-[10px] font-normal text-stone-400">
                      ({cat.count}×)
                    </span>
                  </span>
                </div>
                <div className="h-2 w-full overflow-hidden rounded-full bg-stone-100 dark:bg-stone-800">
                  <div
                    className="h-full rounded-full bg-rose-500/85 dark:bg-rose-400"
                    style={{ width: `${Math.max(cat.percent, 6)}%` }}
                  />
                </div>
              </li>
            ))}
          </ul>
        )}

        <div className="mt-4 flex items-center justify-between border-t border-stone-100 pt-3 text-xs text-stone-500 dark:border-stone-800 dark:text-stone-400">
          <span>Resisted wins saved</span>
          <span className="font-mono font-semibold text-emerald-700 dark:text-emerald-400">
            +{formatMoney(stats.totalTemptationsSaved, settings.currency)}
          </span>
        </div>
      </section>

      {/* Allowed Essentials Rules */}
      <section className="rounded-2xl border border-stone-200 bg-white p-5 shadow-xs dark:border-stone-800 dark:bg-[#111b18]">
        <div className="mb-3 flex items-center gap-2">
          <ShieldCheck className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
          <h3 className="text-sm font-bold text-stone-900 dark:text-white">
            Allowed Essentials
          </h3>
        </div>
        <p className="mb-3 text-xs text-stone-500 dark:text-stone-400">
          Paying for these never breaks your streak. Edit anytime in Settings.
        </p>

        {settings.essentials.length === 0 ? (
          <p className="text-xs italic text-stone-400">No essentials listed yet.</p>
        ) : (
          <ul className="space-y-1.5">
            {settings.essentials.map((item) => (
              <li
                key={item}
                className="flex items-center gap-2 rounded-lg bg-stone-50 px-2.5 py-1.5 text-xs font-medium text-stone-700 dark:bg-stone-900/70 dark:text-stone-200"
              >
                <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-emerald-600 dark:text-emerald-400" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        )}
      </section>

      {/* Recent Check-In Log */}
      <section className="rounded-2xl border border-stone-200 bg-white p-5 shadow-xs dark:border-stone-800 dark:bg-[#111b18]">
        <div className="mb-3 flex items-center gap-2">
          <History className="h-4 w-4 text-amber-600 dark:text-amber-400" />
          <h3 className="text-sm font-bold text-stone-900 dark:text-white">
            Recent Activity
          </h3>
        </div>

        {recentEntries.length === 0 ? (
          <p className="text-xs text-stone-500 dark:text-stone-400">
            Your logged days will appear here once you check in.
          </p>
        ) : (
          <ul className="space-y-2">
            {recentEntries.map((item) => (
              <li key={item.date}>
                <button
                  type="button"
                  onClick={() => onSelectDate(item.date)}
                  className="flex w-full items-start justify-between gap-2 rounded-xl border border-stone-100 bg-stone-50/70 p-2.5 text-left transition hover:border-emerald-300 dark:border-stone-800 dark:bg-stone-900/50 dark:hover:border-emerald-700"
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-1.5">
                      <span
                        className={`h-2 w-2 shrink-0 rounded-full ${
                          item.status === "no-spend" ? "bg-emerald-500" : "bg-rose-500"
                        }`}
                      />
                      <span className="truncate text-xs font-semibold text-stone-800 dark:text-stone-100">
                        {formatReadableDate(item.date)}
                      </span>
                    </div>
                    {item.note && (
                      <p className="mt-0.5 truncate pl-3.5 text-[11px] text-stone-500 dark:text-stone-400">
                        {item.note}
                      </p>
                    )}
                  </div>
                  <span
                    className={`shrink-0 font-mono text-[11px] font-semibold ${
                      item.status === "no-spend"
                        ? "text-emerald-700 dark:text-emerald-400"
                        : "text-rose-600 dark:text-rose-400"
                    }`}
                  >
                    {item.status === "no-spend"
                      ? item.temptationSaved
                        ? `+${formatMoney(item.temptationSaved, settings.currency)}`
                        : "No-spend"
                      : item.amountSpent
                      ? `-${formatMoney(item.amountSpent, settings.currency)}`
                      : "Slip"}
                  </span>
                </button>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
