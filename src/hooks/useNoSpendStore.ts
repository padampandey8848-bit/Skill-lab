"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { DEFAULT_SETTINGS } from "@/lib/constants";
import { getTodayKey } from "@/lib/date-utils";
import { buildDemoEntries } from "@/lib/demo-data";
import { calculateTrackerStats } from "@/lib/streaks";
import type { ChallengeSettings, DayEntry, TrackerData } from "@/lib/types";
import { trackerBackupSchema } from "@/lib/validation";

const STORAGE_KEY = "no_spend_tracker_v1";

function createInitialData(): TrackerData {
  return {
    version: 1,
    settings: DEFAULT_SETTINGS,
    entries: {},
  };
}

export function useNoSpendStore() {
  const [data, setData] = useState<TrackerData>(createInitialData);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = trackerBackupSchema.safeParse(JSON.parse(raw));
        if (parsed.success) {
          setData(parsed.data as TrackerData);
        }
      }
    } catch {
      // Ignore corrupt localStorage data and start cleanly
    } finally {
      setHydrated(true);
    }
  }, []);

  const persist = useCallback((updater: (prev: TrackerData) => TrackerData) => {
    setData((prev) => {
      const next = updater(prev);
      try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      } catch {
        // Ignore storage quota errors
      }
      return next;
    });
  }, []);

  const saveEntry = useCallback(
    (entry: Omit<DayEntry, "updatedAt">) => {
      const cleanEntry: DayEntry = {
        ...entry,
        note: entry.note?.trim() || undefined,
        amountSpent:
          entry.status === "spent" && entry.amountSpent !== undefined && entry.amountSpent > 0
            ? Math.round(entry.amountSpent * 100) / 100
            : undefined,
        category: entry.status === "spent" ? entry.category ?? "Other" : undefined,
        temptationSaved:
          entry.status === "no-spend" &&
          entry.temptationSaved !== undefined &&
          entry.temptationSaved > 0
            ? Math.round(entry.temptationSaved * 100) / 100
            : undefined,
        updatedAt: new Date().toISOString(),
      };
      persist((prev) => ({
        ...prev,
        entries: {
          ...prev.entries,
          [cleanEntry.date]: cleanEntry,
        },
      }));
    },
    [persist]
  );

  const removeEntry = useCallback(
    (date: string) => {
      persist((prev) => {
        const copy = { ...prev.entries };
        delete copy[date];
        return { ...prev, entries: copy };
      });
    },
    [persist]
  );

  const updateSettings = useCallback(
    (nextSettings: ChallengeSettings) => {
      persist((prev) => ({
        ...prev,
        settings: nextSettings,
      }));
    },
    [persist]
  );

  const loadDemoData = useCallback(() => {
    persist((prev) => ({
      ...prev,
      entries: buildDemoEntries(getTodayKey()),
    }));
  }, [persist]);

  const resetAllData = useCallback(() => {
    persist(() => createInitialData());
  }, [persist]);

  const exportJson = useCallback((): string => {
    return JSON.stringify(data, null, 2);
  }, [data]);

  const importJson = useCallback(
    (rawText: string): { ok: true } | { ok: false; error: string } => {
      let json: unknown;
      try {
        json = JSON.parse(rawText);
      } catch {
        return { ok: false, error: "File is not valid JSON." };
      }
      const parsed = trackerBackupSchema.safeParse(json);
      if (!parsed.success) {
        return {
          ok: false,
          error: "Backup file format is invalid or missing required fields.",
        };
      }
      persist(() => parsed.data as TrackerData);
      return { ok: true };
    },
    [persist]
  );

  const stats = useMemo(
    () => calculateTrackerStats(data.entries, data.settings, getTodayKey()),
    [data.entries, data.settings]
  );

  return {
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
  };
}
