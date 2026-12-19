"use client";

import { useEffect, useRef, useState } from "react";
import { Award, CheckCircle2, Sparkles } from "lucide-react";
import { BadgeShowcase } from "@/components/BadgeShowcase";
import { CalendarGrid } from "@/components/CalendarGrid";
import { DailyCheckIn } from "@/components/DailyCheckIn";
import { Header } from "@/components/Header";
import { SettingsModal } from "@/components/SettingsModal";
import { SpendInsights } from "@/components/SpendInsights";
import { StreakHero } from "@/components/StreakHero";
import { useNoSpendStore } from "@/hooks/useNoSpendStore";
import { getTodayKey, parseDateKey } from "@/lib/date-utils";
import type { DayEntry } from "@/lib/types";

export default function HomePage() {
  const {
    data,
    stats,
    hydrated,
    saveEntry,
    removeEntry,
    updateSettings,
    loadDemoData,
    resetAllData,
    exportJson,
    importJson,
  } = useNoSpendStore();

  const todayKey = getTodayKey();
  const todayDate = parseDateKey(todayKey);

  const [selectedDate, setSelectedDate] = useState(todayKey);
  const [calYear, setCalYear] = useState(todayDate.getFullYear());
  const [calMonth, setCalMonth] = useState(todayDate.getMonth());
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [isDark, setIsDark] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const [bannerBadge, setBannerBadge] = useState<string | null>(null);

  const prevUnlockedRef = useRef<number | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  useEffect(() => {
    setIsDark(document.documentElement.classList.contains("dark"));
  }, []);

  // Celebrate newly earned badges!
  useEffect(() => {
    if (!hydrated) return;
    if (prevUnlockedRef.current === null) {
      prevUnlockedRef.current = stats.unlockedBadgeCount;
      return;
    }
    if (stats.unlockedBadgeCount > prevUnlockedRef.current) {
      const latest = stats.badges
        .filter((b) => b.unlocked)
        .slice(-1)[0];
      if (latest) {
        setBannerBadge(latest.title);
        window.setTimeout(() => setBannerBadge(null), 4200);
      }
    }
    prevUnlockedRef.current = stats.unlockedBadgeCount;
  }, [hydrated, stats.unlockedBadgeCount, stats.badges]);

  const showToast = (message: string) => {
    setToast(message);
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    toastTimerRef.current = window.setTimeout(() => setToast(null), 2600);
  };

  const toggleTheme = () => {
    const next = !isDark;
    setIsDark(next);
    document.documentElement.classList.toggle("dark", next);
    try {
      window.localStorage.setItem("nosc_theme", next ? "dark" : "light");
    } catch {
      // Ignore storage error
    }
  };

  const handleSaveEntry = (entry: Omit<DayEntry, "updatedAt">) => {
    saveEntry(entry);
    showToast(
      entry.status === "no-spend"
        ? "No-spend day saved — keep it going!"
        : "Spending slip logged. Tomorrow is a fresh day."
    );
  };

  const handleClearEntry = (date: string) => {
    removeEntry(date);
    showToast("Day entry cleared.");
  };

  const handleSelectDate = (dateKey: string) => {
    setSelectedDate(dateKey);
    const parsed = parseDateKey(dateKey);
    setCalYear(parsed.getFullYear());
    setCalMonth(parsed.getMonth());
  };

  const handlePrevMonth = () => {
    if (calMonth === 0) {
      setCalMonth(11);
      setCalYear((y) => y - 1);
    } else {
      setCalMonth((m) => m - 1);
    }
  };

  const handleNextMonth = () => {
    if (calMonth === 11) {
      setCalMonth(0);
      setCalYear((y) => y + 1);
    } else {
      setCalMonth((m) => m + 1);
    }
  };

  const handleJumpToday = () => {
    const now = parseDateKey(getTodayKey());
    setCalYear(now.getFullYear());
    setCalMonth(now.getMonth());
    setSelectedDate(getTodayKey());
  };

  const hasEntries = Object.keys(data.entries).length > 0;

  return (
    <div className="flex min-h-screen flex-col">
      <Header
        challengeName={data.settings.challengeName}
        currentStreak={stats.currentStreak}
        hasEntries={hasEntries}
        isDark={isDark}
        onToggleTheme={toggleTheme}
        onOpenSettings={() => setSettingsOpen(true)}
        onLoadDemo={() => {
          loadDemoData();
          showToast("Loaded 16-day sample challenge to explore!");
        }}
      />

      <main className="mx-auto w-full max-w-6xl flex-1 space-y-6 px-4 pb-16 pt-6 sm:px-6 sm:pt-8">
        {/* Badge unlock banner */}
        {bannerBadge && (
          <div className="animate-badge-pulse flex items-center justify-between gap-3 rounded-2xl border border-amber-300 bg-gradient-to-r from-amber-50 via-yellow-50 to-emerald-50 px-4 py-3 text-sm shadow-sm dark:border-amber-500/40 dark:from-amber-950/50 dark:via-yellow-950/30 dark:to-emerald-950/40">
            <div className="flex items-center gap-2.5 font-semibold text-amber-950 dark:text-amber-100">
              <Award className="h-5 w-5 text-amber-600 dark:text-amber-400" />
              <span>
                Badge unlocked: <strong>{bannerBadge}</strong>!
              </span>
            </div>
            <Sparkles className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
          </div>
        )}

        {/* Hero streak metrics */}
        <StreakHero stats={stats} settings={data.settings} />

        {/* Empty-state welcome nudge */}
        {hydrated && !hasEntries && (
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-dashed border-emerald-300 bg-emerald-50/60 px-5 py-4 dark:border-emerald-800/70 dark:bg-emerald-950/25">
            <div>
              <h1 className="text-sm font-bold text-emerald-950 dark:text-emerald-100">
                Ready to start Day 1?
              </h1>
              <p className="mt-0.5 text-xs text-emerald-800/90 dark:text-emerald-300/90">
                Click <strong>No-Spend Day</strong> below to begin your streak, or load a 16-day sample challenge to preview badges and analytics.
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                loadDemoData();
                showToast("Loaded 16-day sample challenge!");
              }}
              className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-700 px-3.5 py-2 text-xs font-bold text-white shadow-xs transition hover:bg-emerald-800 dark:bg-emerald-600 dark:hover:bg-emerald-500"
            >
              <Sparkles className="h-3.5 w-3.5" />
              Preview with demo data
            </button>
          </div>
        )}

        {/* Main interactive workbench: Check-In + Calendar */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <DailyCheckIn
              selectedDate={selectedDate}
              entry={data.entries[selectedDate]}
              settings={data.settings}
              onSave={handleSaveEntry}
              onClear={handleClearEntry}
              onSelectToday={handleJumpToday}
            />
          </div>

          <div className="lg:col-span-7">
            <CalendarGrid
              year={calYear}
              monthIndex={calMonth}
              selectedDate={selectedDate}
              entries={data.entries}
              settings={data.settings}
              onPrevMonth={handlePrevMonth}
              onNextMonth={handleNextMonth}
              onJumpToday={handleJumpToday}
              onSelectDate={handleSelectDate}
            />
          </div>
        </div>

        {/* Streak Badges showcase */}
        <BadgeShowcase badges={stats.badges} unlockedCount={stats.unlockedBadgeCount} />

        {/* Spending insights, rules, and recent log */}
        <SpendInsights
          entries={data.entries}
          stats={stats}
          settings={data.settings}
          onSelectDate={handleSelectDate}
        />
      </main>

      <footer className="border-t border-stone-200/80 py-6 text-center text-xs text-stone-500 dark:border-stone-800/80 dark:text-stone-500">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          {data.settings.challengeName} · All data stays privately in your browser with JSON backup/restore
        </div>
      </footer>

      <SettingsModal
        open={settingsOpen}
        settings={data.settings}
        onClose={() => setSettingsOpen(false)}
        onSave={updateSettings}
        onExport={exportJson}
        onImport={importJson}
        onLoadDemo={loadDemoData}
        onResetAll={resetAllData}
        onToast={showToast}
      />

      {toast && (
        <div
          role="status"
          className="fixed bottom-5 left-1/2 z-50 flex -translate-x-1/2 items-center gap-2 rounded-full bg-stone-900 px-4 py-2 text-xs font-medium text-white shadow-lg dark:bg-emerald-100 dark:text-stone-950"
        >
          <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400 dark:text-emerald-700" />
          <span>{toast}</span>
        </div>
      )}
    </div>
  );
}
