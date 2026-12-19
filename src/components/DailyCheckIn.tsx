"use client";

import { useEffect, useState } from "react";
import {
  AlertCircle,
  Check,
  CheckCircle2,
  RotateCcw,
  ShoppingBag,
  Sparkles,
  Trash2,
} from "lucide-react";
import { SPEND_CATEGORIES } from "@/lib/constants";
import { formatMoney, formatReadableDate, getTodayKey } from "@/lib/date-utils";
import type { ChallengeSettings, DayEntry, DayStatus, SpendCategory } from "@/lib/types";

interface DailyCheckInProps {
  selectedDate: string;
  entry?: DayEntry;
  settings: ChallengeSettings;
  onSave: (entry: Omit<DayEntry, "updatedAt">) => void;
  onClear: (date: string) => void;
  onSelectToday: () => void;
}

export function DailyCheckIn({
  selectedDate,
  entry,
  settings,
  onSave,
  onClear,
  onSelectToday,
}: DailyCheckInProps) {
  const isToday = selectedDate === getTodayKey();
  const [status, setStatus] = useState<DayStatus>(entry?.status ?? "no-spend");
  const [amountSpent, setAmountSpent] = useState(
    entry?.amountSpent !== undefined ? String(entry.amountSpent) : ""
  );
  const [category, setCategory] = useState<SpendCategory>(
    entry?.category ?? "Food & Coffee"
  );
  const [temptationSaved, setTemptationSaved] = useState(
    entry?.temptationSaved !== undefined ? String(entry.temptationSaved) : ""
  );
  const [note, setNote] = useState(entry?.note ?? "");
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setStatus(entry?.status ?? "no-spend");
    setAmountSpent(entry?.amountSpent !== undefined ? String(entry.amountSpent) : "");
    setCategory(entry?.category ?? "Food & Coffee");
    setTemptationSaved(
      entry?.temptationSaved !== undefined ? String(entry.temptationSaved) : ""
    );
    setNote(entry?.note ?? "");
    setError(null);
  }, [selectedDate, entry]);

  const handleQuickNoSpend = () => {
    setStatus("no-spend");
    setError(null);
    onSave({
      date: selectedDate,
      status: "no-spend",
      temptationSaved: temptationSaved ? Number(temptationSaved) : undefined,
      note,
    });
  };

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    setError(null);

    if (note.length > 240) {
      setError("Keep your note under 240 characters.");
      return;
    }

    if (status === "spent") {
      const parsed = amountSpent.trim() === "" ? 0 : Number(amountSpent);
      if (!Number.isFinite(parsed) || parsed < 0) {
        setError("Enter a valid non-negative spending amount.");
        return;
      }
      if (parsed > 10_000_000) {
        setError("That amount looks too large — please double-check it.");
        return;
      }
      onSave({
        date: selectedDate,
        status: "spent",
        amountSpent: parsed > 0 ? parsed : undefined,
        category,
        note,
      });
      return;
    }

    const parsedSaved = temptationSaved.trim() === "" ? 0 : Number(temptationSaved);
    if (!Number.isFinite(parsedSaved) || parsedSaved < 0) {
      setError("Enter a valid non-negative saved amount.");
      return;
    }
    onSave({
      date: selectedDate,
      status: "no-spend",
      temptationSaved: parsedSaved > 0 ? parsedSaved : undefined,
      note,
    });
  };

  return (
    <section
      aria-label="Daily check-in"
      className="rounded-2xl border border-stone-200 bg-white p-5 shadow-xs sm:p-6 dark:border-stone-800 dark:bg-[#111b18]"
    >
      <div className="mb-4 flex flex-wrap items-start justify-between gap-2">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-xs font-semibold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
              {isToday ? "Today's Check-In" : "Editing Past Day"}
            </span>
            {entry && (
              <span
                className={`rounded-full px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide ${
                  entry.status === "no-spend"
                    ? "bg-emerald-100 text-emerald-800 dark:bg-emerald-500/20 dark:text-emerald-300"
                    : "bg-rose-100 text-rose-700 dark:bg-rose-500/20 dark:text-rose-300"
                }`}
              >
                {entry.status === "no-spend" ? "Saved" : "Slip logged"}
              </span>
            )}
          </div>
          <h2 className="mt-1 text-lg font-bold text-stone-900 dark:text-white">
            {formatReadableDate(selectedDate)}
          </h2>
        </div>

        {!isToday && (
          <button
            type="button"
            onClick={onSelectToday}
            className="inline-flex items-center gap-1 rounded-lg border border-stone-200 bg-stone-50 px-2.5 py-1.5 text-xs font-medium text-stone-700 transition hover:bg-stone-100 dark:border-stone-700 dark:bg-stone-800 dark:text-stone-200 dark:hover:bg-stone-700"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Back to today</span>
          </button>
        )}
      </div>

      {/* Big tactile status toggle */}
      <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
        <button
          type="button"
          onClick={handleQuickNoSpend}
          className={`flex items-center gap-3 rounded-xl border p-3.5 text-left transition active:scale-[0.99] ${
            status === "no-spend" && entry?.status === "no-spend"
              ? "border-emerald-600 bg-emerald-600 text-white shadow-sm dark:border-emerald-500 dark:bg-emerald-600"
              : status === "no-spend"
              ? "border-emerald-400 bg-emerald-50 text-emerald-950 dark:border-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-100"
              : "border-stone-200 bg-stone-50 text-stone-700 hover:border-emerald-300 hover:bg-emerald-50/40 dark:border-stone-700 dark:bg-stone-900 dark:text-stone-300"
          }`}
        >
          <div
            className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${
              status === "no-spend" && entry?.status === "no-spend"
                ? "bg-white/20 text-white"
                : "bg-emerald-100 text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-300"
            }`}
          >
            <CheckCircle2 className="h-5 w-5" />
          </div>
          <div>
            <div className="text-sm font-bold">No-Spend Day</div>
            <div
              className={`text-xs ${
                status === "no-spend" && entry?.status === "no-spend"
                  ? "text-emerald-100"
                  : "text-stone-500 dark:text-stone-400"
              }`}
            >
              +{formatMoney(settings.dailyBudget, settings.currency)} est. saved
            </div>
          </div>
        </button>

        <button
          type="button"
          onClick={() => {
            setStatus("spent");
            setError(null);
          }}
          className={`flex items-center gap-3 rounded-xl border p-3.5 text-left transition active:scale-[0.99] ${
            status === "spent"
              ? "border-rose-500 bg-rose-50 text-rose-950 dark:border-rose-600/80 dark:bg-rose-950/40 dark:text-rose-100"
              : "border-stone-200 bg-stone-50 text-stone-700 hover:border-rose-300 hover:bg-rose-50/30 dark:border-stone-700 dark:bg-stone-900 dark:text-stone-300"
          }`}
        >
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-rose-100 text-rose-700 dark:bg-rose-500/20 dark:text-rose-300">
            <ShoppingBag className="h-5 w-5" />
          </div>
          <div>
            <div className="text-sm font-bold">Spent Non-Essential</div>
            <div className="text-xs text-stone-500 dark:text-stone-400">
              Log the slip &amp; reflect honestly
            </div>
          </div>
        </button>
      </div>

      {/* Optional detail form */}
      <form onSubmit={handleSubmit} className="mt-4 space-y-3 border-t border-stone-100 pt-4 dark:border-stone-800/80">
        {status === "no-spend" ? (
          <div>
            <label
              htmlFor="temptation-saved"
              className="mb-1 flex items-center gap-1.5 text-xs font-semibold text-stone-600 dark:text-stone-300"
            >
              <Sparkles className="h-3.5 w-3.5 text-amber-500" />
              <span>Temptation resisted (optional, {settings.currency})</span>
            </label>
            <input
              id="temptation-saved"
              type="number"
              step="0.01"
              min="0"
              value={temptationSaved}
              onChange={(e) => setTemptationSaved(e.target.value)}
              placeholder="e.g., 14 — skipped takeout"
              className="w-full rounded-xl border border-stone-200 bg-stone-50 px-3.5 py-2 text-sm text-stone-900 placeholder:text-stone-400 focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 dark:border-stone-700 dark:bg-stone-900 dark:text-white dark:placeholder:text-stone-500"
            />
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div>
              <label
                htmlFor="amount-spent"
                className="mb-1 block text-xs font-semibold text-stone-600 dark:text-stone-300"
              >
                Amount spent ({settings.currency})
              </label>
              <input
                id="amount-spent"
                type="number"
                step="0.01"
                min="0"
                value={amountSpent}
                onChange={(e) => setAmountSpent(e.target.value)}
                placeholder="e.g., 18.50"
                className="w-full rounded-xl border border-stone-200 bg-stone-50 px-3.5 py-2 text-sm text-stone-900 placeholder:text-stone-400 focus:border-rose-500 focus:outline-none focus:ring-2 focus:ring-rose-500/20 dark:border-stone-700 dark:bg-stone-900 dark:text-white dark:placeholder:text-stone-500"
              />
            </div>

            <div>
              <label
                htmlFor="spend-category"
                className="mb-1 block text-xs font-semibold text-stone-600 dark:text-stone-300"
              >
                Category
              </label>
              <select
                id="spend-category"
                value={category}
                onChange={(e) => setCategory(e.target.value as SpendCategory)}
                className="w-full rounded-xl border border-stone-200 bg-stone-50 px-3 py-2 text-sm text-stone-900 focus:border-rose-500 focus:outline-none focus:ring-2 focus:ring-rose-500/20 dark:border-stone-700 dark:bg-stone-900 dark:text-white"
              >
                {SPEND_CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>
          </div>
        )}

        <div>
          <label
            htmlFor="day-note"
            className="mb-1 flex items-center justify-between text-xs font-semibold text-stone-600 dark:text-stone-300"
          >
            <span>Quick note (optional)</span>
            <span className="font-mono text-[10px] font-normal text-stone-400">
              {note.length}/240
            </span>
          </label>
          <input
            id="day-note"
            type="text"
            maxLength={240}
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder={
              status === "no-spend"
                ? "Cooked at home, skipped iced latte..."
                : "What triggered the purchase?"
            }
            className="w-full rounded-xl border border-stone-200 bg-stone-50 px-3.5 py-2 text-sm text-stone-900 placeholder:text-stone-400 focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 dark:border-stone-700 dark:bg-stone-900 dark:text-white dark:placeholder:text-stone-500"
          />
        </div>

        {error && (
          <div
            role="alert"
            className="flex items-center gap-2 rounded-lg border border-rose-200 bg-rose-50 px-3 py-2 text-xs font-medium text-rose-700 dark:border-rose-800/60 dark:bg-rose-950/40 dark:text-rose-300"
          >
            <AlertCircle className="h-4 w-4 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
          {entry ? (
            <button
              type="button"
              onClick={() => onClear(selectedDate)}
              className="inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-medium text-stone-500 transition hover:bg-rose-50 hover:text-rose-700 dark:text-stone-400 dark:hover:bg-rose-950/40 dark:hover:text-rose-300"
            >
              <Trash2 className="h-3.5 w-3.5" />
              <span>Clear day</span>
            </button>
          ) : (
            <span />
          )}

          <button
            type="submit"
            className={`inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-bold text-white shadow-xs transition active:scale-[0.99] ${
              status === "no-spend"
                ? "bg-emerald-700 hover:bg-emerald-800 dark:bg-emerald-600 dark:hover:bg-emerald-500"
                : "bg-rose-600 hover:bg-rose-700 dark:bg-rose-600 dark:hover:bg-rose-500"
            }`}
          >
            <Check className="h-3.5 w-3.5" />
            <span>{entry ? "Update day" : status === "no-spend" ? "Save no-spend day" : "Log spending slip"}</span>
          </button>
        </div>
      </form>
    </section>
  );
}
