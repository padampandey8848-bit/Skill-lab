"use client";

import { ChevronLeft, ChevronRight, CalendarDays } from "lucide-react";
import {
  formatMoney,
  formatMonthTitle,
  getMonthGrid,
  getTodayKey,
  isFutureDate,
} from "@/lib/date-utils";
import type { ChallengeSettings, DayEntry } from "@/lib/types";

interface CalendarGridProps {
  year: number;
  monthIndex: number;
  selectedDate: string;
  entries: Record<string, DayEntry>;
  settings: ChallengeSettings;
  onPrevMonth: () => void;
  onNextMonth: () => void;
  onJumpToday: () => void;
  onSelectDate: (dateKey: string) => void;
}

const WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

export function CalendarGrid({
  year,
  monthIndex,
  selectedDate,
  entries,
  settings,
  onPrevMonth,
  onNextMonth,
  onJumpToday,
  onSelectDate,
}: CalendarGridProps) {
  const todayKey = getTodayKey();
  const cells = getMonthGrid(year, monthIndex);
  const monthPrefix = `${year}-${String(monthIndex + 1).padStart(2, "0")}`;

  const monthEntries = Object.values(entries).filter((e) =>
    e.date.startsWith(monthPrefix)
  );
  const monthNoSpend = monthEntries.filter((e) => e.status === "no-spend").length;
  const monthSpentDays = monthEntries.filter((e) => e.status === "spent").length;
  const monthSpentAmount = monthEntries.reduce(
    (s, e) => s + (e.amountSpent ?? 0),
    0
  );

  return (
    <section
      aria-label="Monthly no-spend calendar"
      className="rounded-2xl border border-stone-200 bg-white p-5 shadow-xs sm:p-6 dark:border-stone-800 dark:bg-[#111b18]"
    >
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <CalendarDays className="h-4 w-4 text-emerald-700 dark:text-emerald-400" />
          <h2 className="text-base font-bold text-stone-900 dark:text-white">
            {formatMonthTitle(year, monthIndex)}
          </h2>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={onJumpToday}
            className="rounded-lg border border-stone-200 bg-stone-50 px-2.5 py-1 text-xs font-medium text-stone-700 transition hover:bg-stone-100 dark:border-stone-700 dark:bg-stone-800 dark:text-stone-200 dark:hover:bg-stone-700"
          >
            Today
          </button>
          <button
            type="button"
            onClick={onPrevMonth}
            aria-label="Previous month"
            className="inline-flex h-7 w-7 items-center justify-center rounded-lg border border-stone-200 bg-white text-stone-600 transition hover:bg-stone-50 dark:border-stone-700 dark:bg-stone-800 dark:text-stone-300"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={onNextMonth}
            aria-label="Next month"
            className="inline-flex h-7 w-7 items-center justify-center rounded-lg border border-stone-200 bg-white text-stone-600 transition hover:bg-stone-50 dark:border-stone-700 dark:bg-stone-800 dark:text-stone-300"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Weekday headers */}
      <div className="mb-1.5 grid grid-cols-7 gap-1 text-center text-[11px] font-semibold uppercase tracking-wide text-stone-400 dark:text-stone-500">
        {WEEKDAYS.map((day) => (
          <div key={day} className="py-1">
            {day}
          </div>
        ))}
      </div>

      {/* Calendar days */}
      <div className="grid grid-cols-7 gap-1.5">
        {cells.map((cell) => {
          const entry = entries[cell.dateKey];
          const isToday = cell.dateKey === todayKey;
          const isSelected = cell.dateKey === selectedDate;
          const future = isFutureDate(cell.dateKey, todayKey);
          const hasNoteOrWin = Boolean(entry?.note || (entry?.temptationSaved ?? 0) > 0);

          let tileClasses =
            "border-stone-200/70 bg-stone-50/70 text-stone-700 hover:border-emerald-300 dark:border-stone-800/90 dark:bg-stone-900/50 dark:text-stone-300";

          if (!cell.inCurrentMonth) {
            tileClasses =
              "border-transparent bg-transparent text-stone-300 dark:text-stone-700";
          } else if (entry?.status === "no-spend") {
            tileClasses =
              "border-emerald-500/40 bg-emerald-600 text-white shadow-xs hover:bg-emerald-700 dark:border-emerald-500/40 dark:bg-emerald-600/90";
          } else if (entry?.status === "spent") {
            tileClasses =
              "border-rose-300 bg-rose-100 text-rose-800 hover:bg-rose-200/70 dark:border-rose-800/70 dark:bg-rose-950/60 dark:text-rose-200";
          } else if (future) {
            tileClasses =
              "border-stone-100 bg-stone-50/30 text-stone-300 cursor-not-allowed dark:border-stone-900 dark:bg-transparent dark:text-stone-700";
          }

          return (
            <button
              key={cell.dateKey}
              type="button"
              disabled={future}
              onClick={() => onSelectDate(cell.dateKey)}
              aria-label={`${cell.dateKey}${entry ? `, ${entry.status}` : ""}`}
              className={`relative flex aspect-square flex-col items-center justify-center rounded-xl border text-xs font-semibold transition sm:text-sm ${tileClasses} ${
                isSelected
                  ? "ring-2 ring-amber-400 ring-offset-2 ring-offset-white dark:ring-offset-[#111b18]"
                  : isToday
                  ? "ring-2 ring-emerald-500/60"
                  : ""
              }`}
            >
              <span>{cell.day}</span>
              {hasNoteOrWin && cell.inCurrentMonth && (
                <span
                  className={`absolute bottom-1 h-1 w-1 rounded-full ${
                    entry?.status === "no-spend"
                      ? "bg-amber-200"
                      : "bg-rose-500 dark:bg-rose-400"
                  }`}
                />
              )}
            </button>
          );
        })}
      </div>

      {/* Legend & Monthly summary */}
      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-stone-100 pt-3.5 text-xs dark:border-stone-800/80">
        <div className="flex flex-wrap items-center gap-3 text-stone-500 dark:text-stone-400">
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-sm bg-emerald-600" />
            No-spend ({monthNoSpend})
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-sm border border-rose-300 bg-rose-100 dark:border-rose-700 dark:bg-rose-950" />
            Spent ({monthSpentDays})
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-amber-400" />
            Has note / win
          </span>
        </div>

        <span className="font-mono text-[11px] font-semibold text-stone-600 dark:text-stone-300">
          Month slips: {formatMoney(monthSpentAmount, settings.currency)}
        </span>
      </div>
    </section>
  );
}
