"use client";

import { Flame, Leaf, Moon, Settings, Sparkles, Sun } from "lucide-react";

interface HeaderProps {
  challengeName: string;
  currentStreak: number;
  hasEntries: boolean;
  isDark: boolean;
  onToggleTheme: () => void;
  onOpenSettings: () => void;
  onLoadDemo: () => void;
}

export function Header({
  challengeName,
  currentStreak,
  hasEntries,
  isDark,
  onToggleTheme,
  onOpenSettings,
  onLoadDemo,
}: HeaderProps) {
  return (
    <header className="sticky top-0 z-30 border-b border-stone-200/80 bg-[#f5f6f2]/85 backdrop-blur-md dark:border-emerald-950/70 dark:bg-[#0b1210]/85">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-700 text-amber-200 shadow-sm dark:bg-emerald-500 dark:text-stone-950">
            <Leaf className="h-5 w-5" strokeWidth={2.2} />
          </div>
          <div className="leading-tight">
            <span className="block text-sm font-bold tracking-tight text-stone-900 sm:text-base dark:text-white">
              {challengeName}
            </span>
            <span className="hidden text-xs text-stone-500 sm:block dark:text-stone-400">
              Skip non-essentials · stack streaks · unlock badges
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <div
            className="hidden items-center gap-1.5 rounded-full border border-amber-200 bg-amber-50 px-3 py-1 text-xs font-bold text-amber-800 sm:inline-flex dark:border-amber-500/30 dark:bg-amber-950/40 dark:text-amber-300"
            title="Current consecutive no-spend streak"
          >
            <Flame className="h-3.5 w-3.5 text-amber-600 dark:text-amber-400" />
            <span>
              {currentStreak} day{currentStreak === 1 ? "" : "s"}
            </span>
          </div>

          {!hasEntries && (
            <button
              type="button"
              onClick={onLoadDemo}
              className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-emerald-200 bg-emerald-50 px-3 text-xs font-semibold text-emerald-800 transition hover:bg-emerald-100 dark:border-emerald-800/70 dark:bg-emerald-950/50 dark:text-emerald-300 dark:hover:bg-emerald-900/60"
            >
              <Sparkles className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Load demo</span>
            </button>
          )}

          <button
            type="button"
            onClick={onOpenSettings}
            className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-stone-200 bg-white px-3 text-xs font-medium text-stone-700 shadow-xs transition hover:bg-stone-50 dark:border-stone-800 dark:bg-stone-900/80 dark:text-stone-200 dark:hover:bg-stone-800"
            aria-label="Open challenge settings"
          >
            <Settings className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Settings</span>
          </button>

          <button
            type="button"
            onClick={onToggleTheme}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-stone-200 bg-white text-stone-600 shadow-xs transition hover:bg-stone-50 hover:text-stone-900 dark:border-stone-800 dark:bg-stone-900/80 dark:text-stone-300 dark:hover:bg-stone-800 dark:hover:text-white"
            aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
          >
            {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>
        </div>
      </div>
    </header>
  );
}
