"use client";

import { useEffect, useRef, useState } from "react";
import {
  AlertCircle,
  Download,
  Plus,
  RotateCcw,
  Sparkles,
  Trash2,
  Upload,
  X,
} from "lucide-react";
import { CURRENCY_OPTIONS } from "@/lib/constants";
import type { ChallengeSettings } from "@/lib/types";
import { settingsSchema } from "@/lib/validation";

interface SettingsModalProps {
  open: boolean;
  settings: ChallengeSettings;
  onClose: () => void;
  onSave: (next: ChallengeSettings) => void;
  onExport: () => string;
  onImport: (raw: string) => { ok: true } | { ok: false; error: string };
  onLoadDemo: () => void;
  onResetAll: () => void;
  onToast: (message: string) => void;
}

export function SettingsModal({
  open,
  settings,
  onClose,
  onSave,
  onExport,
  onImport,
  onLoadDemo,
  onResetAll,
  onToast,
}: SettingsModalProps) {
  const [challengeName, setChallengeName] = useState(settings.challengeName);
  const [currency, setCurrency] = useState(settings.currency);
  const [goalDays, setGoalDays] = useState(String(settings.goalDays));
  const [dailyBudget, setDailyBudget] = useState(String(settings.dailyBudget));
  const [essentials, setEssentials] = useState<string[]>(settings.essentials);
  const [newEssential, setNewEssential] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [confirmReset, setConfirmReset] = useState(false);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (open) {
      setChallengeName(settings.challengeName);
      setCurrency(settings.currency);
      setGoalDays(String(settings.goalDays));
      setDailyBudget(String(settings.dailyBudget));
      setEssentials(settings.essentials);
      setNewEssential("");
      setError(null);
      setConfirmReset(false);
    }
  }, [open, settings]);

  if (!open) return null;

  const handleAddEssential = () => {
    const trimmed = newEssential.trim();
    if (!trimmed) return;
    if (essentials.some((item) => item.toLowerCase() === trimmed.toLowerCase())) {
      setNewEssential("");
      return;
    }
    if (essentials.length >= 20) {
      setError("You can list up to 20 allowed essentials.");
      return;
    }
    setEssentials((prev) => [...prev, trimmed]);
    setNewEssential("");
    setError(null);
  };

  const handleSave = (event: React.FormEvent) => {
    event.preventDefault();
    const parsed = settingsSchema.safeParse({
      challengeName,
      currency,
      goalDays: Number(goalDays),
      dailyBudget: Number(dailyBudget),
      essentials,
    });
    if (!parsed.success) {
      setError(parsed.error.issues[0]?.message ?? "Please check your settings.");
      return;
    }
    onSave(parsed.data);
    onToast("Challenge settings saved!");
    onClose();
  };

  const handleDownloadBackup = () => {
    const blob = new Blob([onExport()], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `no-spend-backup-${new Date().toISOString().slice(0, 10)}.json`;
    link.click();
    URL.revokeObjectURL(url);
    onToast("Backup downloaded!");
  };

  const handleImportFile = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    try {
      const text = await file.text();
      const result = onImport(text);
      if (!result.ok) {
        setError(result.error);
      } else {
        onToast("Backup restored successfully!");
        onClose();
      }
    } catch {
      setError("Could not read the selected file.");
    } finally {
      if (fileInputRef.current) fileInputRef.current.value = "";
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Challenge settings"
    >
      <div
        className="fixed inset-0 bg-stone-950/45 backdrop-blur-[2px]"
        onClick={onClose}
      />

      <div className="relative z-10 max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl border border-stone-200 bg-white p-5 shadow-2xl sm:p-6 dark:border-stone-800 dark:bg-[#111b18]">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-base font-bold text-stone-900 dark:text-white">
            Challenge Settings &amp; Backup
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close settings"
            className="rounded-lg p-1.5 text-stone-500 transition hover:bg-stone-100 hover:text-stone-900 dark:text-stone-400 dark:hover:bg-stone-800 dark:hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <form onSubmit={handleSave} className="space-y-4">
          <div>
            <label
              htmlFor="settings-name"
              className="mb-1 block text-xs font-semibold text-stone-600 dark:text-stone-300"
            >
              Challenge title
            </label>
            <input
              id="settings-name"
              type="text"
              value={challengeName}
              onChange={(e) => setChallengeName(e.target.value)}
              className="w-full rounded-xl border border-stone-200 bg-stone-50 px-3.5 py-2 text-sm text-stone-900 focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 dark:border-stone-700 dark:bg-stone-900 dark:text-white"
            />
          </div>

          <div className="grid grid-cols-3 gap-3">
            <div>
              <label
                htmlFor="settings-currency"
                className="mb-1 block text-xs font-semibold text-stone-600 dark:text-stone-300"
              >
                Currency
              </label>
              <select
                id="settings-currency"
                value={currency}
                onChange={(e) => setCurrency(e.target.value)}
                className="w-full rounded-xl border border-stone-200 bg-stone-50 px-3 py-2 text-sm text-stone-900 focus:border-emerald-500 focus:outline-none dark:border-stone-700 dark:bg-stone-900 dark:text-white"
              >
                {CURRENCY_OPTIONS.map((sym) => (
                  <option key={sym} value={sym}>
                    {sym}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="settings-goal"
                className="mb-1 block text-xs font-semibold text-stone-600 dark:text-stone-300"
              >
                Goal (days)
              </label>
              <input
                id="settings-goal"
                type="number"
                min="1"
                max="365"
                value={goalDays}
                onChange={(e) => setGoalDays(e.target.value)}
                className="w-full rounded-xl border border-stone-200 bg-stone-50 px-3 py-2 text-sm text-stone-900 focus:border-emerald-500 focus:outline-none dark:border-stone-700 dark:bg-stone-900 dark:text-white"
              />
            </div>

            <div>
              <label
                htmlFor="settings-budget"
                className="mb-1 block text-xs font-semibold text-stone-600 dark:text-stone-300"
              >
                Daily save ({currency})
              </label>
              <input
                id="settings-budget"
                type="number"
                min="1"
                step="1"
                value={dailyBudget}
                onChange={(e) => setDailyBudget(e.target.value)}
                className="w-full rounded-xl border border-stone-200 bg-stone-50 px-3 py-2 text-sm text-stone-900 focus:border-emerald-500 focus:outline-none dark:border-stone-700 dark:bg-stone-900 dark:text-white"
              />
            </div>
          </div>

          {/* Essentials editor */}
          <div>
            <span className="mb-1.5 block text-xs font-semibold text-stone-600 dark:text-stone-300">
              Allowed essentials (do not break your streak)
            </span>
            <div className="mb-2 flex gap-2">
              <input
                type="text"
                value={newEssential}
                onChange={(e) => setNewEssential(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    e.preventDefault();
                    handleAddEssential();
                  }
                }}
                placeholder="Add essential (e.g., Pet food)"
                className="flex-1 rounded-xl border border-stone-200 bg-stone-50 px-3 py-1.5 text-xs text-stone-900 focus:border-emerald-500 focus:outline-none dark:border-stone-700 dark:bg-stone-900 dark:text-white"
              />
              <button
                type="button"
                onClick={handleAddEssential}
                className="inline-flex items-center gap-1 rounded-xl border border-emerald-300 bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-800 hover:bg-emerald-100 dark:border-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300"
              >
                <Plus className="h-3.5 w-3.5" />
                Add
              </button>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {essentials.map((item) => (
                <span
                  key={item}
                  className="inline-flex items-center gap-1 rounded-full bg-stone-100 px-2.5 py-1 text-xs font-medium text-stone-700 dark:bg-stone-800 dark:text-stone-200"
                >
                  {item}
                  <button
                    type="button"
                    onClick={() =>
                      setEssentials((prev) => prev.filter((x) => x !== item))
                    }
                    className="rounded-full p-0.5 text-stone-400 hover:bg-stone-200 hover:text-rose-600 dark:hover:bg-stone-700"
                    aria-label={`Remove ${item}`}
                  >
                    <X className="h-3 w-3" />
                  </button>
                </span>
              ))}
            </div>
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

          <div className="flex justify-end gap-2 pt-1">
            <button
              type="button"
              onClick={onClose}
              className="rounded-xl border border-stone-200 px-4 py-2 text-xs font-semibold text-stone-600 hover:bg-stone-50 dark:border-stone-700 dark:text-stone-300 dark:hover:bg-stone-800"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="rounded-xl bg-emerald-700 px-4 py-2 text-xs font-bold text-white shadow-xs hover:bg-emerald-800 dark:bg-emerald-600 dark:hover:bg-emerald-500"
            >
              Save settings
            </button>
          </div>
        </form>

        {/* Data & Backup controls */}
        <div className="mt-5 space-y-2.5 border-t border-stone-200 pt-4 dark:border-stone-800">
          <div className="text-[11px] font-semibold uppercase tracking-wider text-stone-400">
            Data &amp; Backup (stored locally in browser)
          </div>

          <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
            <button
              type="button"
              onClick={handleDownloadBackup}
              className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-stone-200 bg-stone-50 px-3 py-2 text-xs font-semibold text-stone-700 hover:bg-stone-100 dark:border-stone-700 dark:bg-stone-900 dark:text-stone-200"
            >
              <Download className="h-3.5 w-3.5" />
              Export JSON
            </button>

            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-stone-200 bg-stone-50 px-3 py-2 text-xs font-semibold text-stone-700 hover:bg-stone-100 dark:border-stone-700 dark:bg-stone-900 dark:text-stone-200"
            >
              <Upload className="h-3.5 w-3.5" />
              Import JSON
            </button>
            <input
              ref={fileInputRef}
              type="file"
              accept="application/json,.json"
              onChange={handleImportFile}
              className="hidden"
            />

            <button
              type="button"
              onClick={() => {
                onLoadDemo();
                onToast("Loaded 16-day sample challenge!");
                onClose();
              }}
              className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-amber-200 bg-amber-50 px-3 py-2 text-xs font-semibold text-amber-800 hover:bg-amber-100 dark:border-amber-800/60 dark:bg-amber-950/40 dark:text-amber-300"
            >
              <Sparkles className="h-3.5 w-3.5" />
              Load Demo
            </button>
          </div>

          {!confirmReset ? (
            <button
              type="button"
              onClick={() => setConfirmReset(true)}
              className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl border border-stone-200 px-3 py-2 text-xs font-medium text-rose-600 transition hover:border-rose-200 hover:bg-rose-50 dark:border-stone-800 dark:text-rose-400 dark:hover:bg-rose-950/40"
            >
              <Trash2 className="h-3.5 w-3.5" />
              Reset all tracker data
            </button>
          ) : (
            <div className="flex items-center justify-between gap-2 rounded-xl border border-rose-200 bg-rose-50 px-3 py-2 dark:border-rose-800/60 dark:bg-rose-950/40">
              <span className="text-xs font-medium text-rose-800 dark:text-rose-200">
                Delete all entries and reset?
              </span>
              <div className="flex gap-1.5">
                <button
                  type="button"
                  onClick={() => setConfirmReset(false)}
                  className="inline-flex items-center gap-1 rounded-lg bg-white px-2.5 py-1 text-xs font-semibold text-stone-700 dark:bg-stone-800 dark:text-stone-200"
                >
                  <RotateCcw className="h-3 w-3" />
                  Keep
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onResetAll();
                    setConfirmReset(false);
                    onToast("All data reset.");
                    onClose();
                  }}
                  className="rounded-lg bg-rose-600 px-2.5 py-1 text-xs font-bold text-white hover:bg-rose-700"
                >
                  Reset
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
