"use client";

import { useState } from "react";
import {
  Award,
  Calendar,
  Crown,
  Flame,
  Gem,
  Lock,
  PiggyBank,
  RefreshCw,
  Shield,
  Sparkles,
  Sprout,
  Star,
  Trophy,
} from "lucide-react";
import { formatReadableDate } from "@/lib/date-utils";
import type { BadgeDefinition, EvaluatedBadge } from "@/lib/types";

interface BadgeShowcaseProps {
  badges: EvaluatedBadge[];
  unlockedCount: number;
}

const TIER_STYLES: Record<
  BadgeDefinition["tier"],
  { ring: string; bg: string; icon: string; pill: string }
> = {
  bronze: {
    ring: "border-amber-300/80 dark:border-amber-700/60",
    bg: "bg-gradient-to-br from-amber-50 to-orange-50/70 dark:from-amber-950/40 dark:to-orange-950/30",
    icon: "bg-amber-600 text-white",
    pill: "bg-amber-100 text-amber-800 dark:bg-amber-500/20 dark:text-amber-300",
  },
  silver: {
    ring: "border-slate-300 dark:border-slate-600",
    bg: "bg-gradient-to-br from-slate-50 to-stone-100 dark:from-slate-800/70 dark:to-stone-900",
    icon: "bg-slate-600 text-white dark:bg-slate-500",
    pill: "bg-slate-200/80 text-slate-700 dark:bg-slate-700 dark:text-slate-200",
  },
  gold: {
    ring: "border-yellow-400/90 dark:border-yellow-600/70",
    bg: "bg-gradient-to-br from-yellow-50 via-amber-50 to-orange-50/60 dark:from-yellow-950/40 dark:to-amber-950/30",
    icon: "bg-amber-500 text-white",
    pill: "bg-yellow-100 text-yellow-800 dark:bg-yellow-500/20 dark:text-yellow-300",
  },
  emerald: {
    ring: "border-emerald-300 dark:border-emerald-700/70",
    bg: "bg-gradient-to-br from-emerald-50 to-teal-50/80 dark:from-emerald-950/50 dark:to-teal-950/40",
    icon: "bg-emerald-600 text-white",
    pill: "bg-emerald-100 text-emerald-800 dark:bg-emerald-500/20 dark:text-emerald-300",
  },
  diamond: {
    ring: "border-sky-300 dark:border-sky-600/70",
    bg: "bg-gradient-to-br from-sky-50 to-indigo-50/70 dark:from-sky-950/40 dark:to-indigo-950/40",
    icon: "bg-sky-600 text-white",
    pill: "bg-sky-100 text-sky-800 dark:bg-sky-500/20 dark:text-sky-300",
  },
};

function BadgeIcon({ name, className }: { name: BadgeDefinition["icon"]; className?: string }) {
  switch (name) {
    case "sprout":
      return <Sprout className={className} />;
    case "flame":
      return <Flame className={className} />;
    case "calendar":
      return <Calendar className={className} />;
    case "shield":
      return <Shield className={className} />;
    case "star":
      return <Star className={className} />;
    case "trophy":
      return <Trophy className={className} />;
    case "crown":
      return <Crown className={className} />;
    case "gem":
      return <Gem className={className} />;
    case "sparkles":
      return <Sparkles className={className} />;
    case "refresh":
      return <RefreshCw className={className} />;
    case "piggy":
      return <PiggyBank className={className} />;
  }
}

export function BadgeShowcase({ badges, unlockedCount }: BadgeShowcaseProps) {
  const [filter, setFilter] = useState<"all" | "unlocked" | "locked">("all");
  const [selected, setSelected] = useState<EvaluatedBadge | null>(null);

  const visible = badges.filter((badge) => {
    if (filter === "unlocked") return badge.unlocked;
    if (filter === "locked") return !badge.unlocked;
    return true;
  });

  return (
    <section
      aria-label="Streak badges"
      className="rounded-2xl border border-stone-200 bg-white p-5 shadow-xs sm:p-6 dark:border-stone-800 dark:bg-[#111b18]"
    >
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <Award className="h-5 w-5 text-amber-600 dark:text-amber-400" />
          <h2 className="text-base font-bold text-stone-900 dark:text-white">
            Streak Badges
          </h2>
          <span className="rounded-full bg-amber-100 px-2 py-0.5 text-xs font-bold text-amber-800 dark:bg-amber-500/20 dark:text-amber-300">
            {unlockedCount} / {badges.length}
          </span>
        </div>

        <div className="flex rounded-lg border border-stone-200 bg-stone-50 p-0.5 text-xs font-medium dark:border-stone-700 dark:bg-stone-900">
          {(["all", "unlocked", "locked"] as const).map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setFilter(tab)}
              className={`rounded-md px-2.5 py-1 capitalize transition ${
                filter === tab
                  ? "bg-white text-stone-900 shadow-xs dark:bg-stone-800 dark:text-white"
                  : "text-stone-500 hover:text-stone-800 dark:text-stone-400 dark:hover:text-stone-200"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      {visible.length === 0 ? (
        <div className="rounded-xl border border-dashed border-stone-200 py-8 text-center text-xs text-stone-500 dark:border-stone-700 dark:text-stone-400">
          {filter === "unlocked"
            ? "Log your first no-spend day to unlock the First Step badge!"
            : "Incredible — you've unlocked every single badge!"}
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
          {visible.map((badge) => {
            const tier = TIER_STYLES[badge.tier];
            const isSelected = selected?.id === badge.id;

            return (
              <button
                key={badge.id}
                type="button"
                onClick={() => setSelected(isSelected ? null : badge)}
                className={`group flex flex-col items-start rounded-xl border p-3.5 text-left transition ${
                  badge.unlocked
                    ? `${tier.ring} ${tier.bg} shadow-xs hover:-translate-y-0.5`
                    : "border-stone-200/80 bg-stone-50/70 opacity-80 hover:opacity-100 dark:border-stone-800 dark:bg-stone-900/50"
                } ${isSelected ? "ring-2 ring-emerald-500" : ""}`}
              >
                <div className="flex w-full items-center justify-between gap-2">
                  <div
                    className={`flex h-9 w-9 items-center justify-center rounded-xl shadow-xs ${
                      badge.unlocked
                        ? tier.icon
                        : "bg-stone-200 text-stone-500 dark:bg-stone-800 dark:text-stone-500"
                    }`}
                  >
                    {badge.unlocked ? (
                      <BadgeIcon name={badge.icon} className="h-5 w-5" />
                    ) : (
                      <Lock className="h-4 w-4" />
                    )}
                  </div>
                  <span
                    className={`rounded-full px-1.5 py-0.5 text-[10px] font-bold uppercase ${
                      badge.unlocked
                        ? tier.pill
                        : "bg-stone-200/80 text-stone-500 dark:bg-stone-800 dark:text-stone-400"
                    }`}
                  >
                    {badge.unlocked ? "Earned" : `${badge.progress}%`}
                  </span>
                </div>

                <h3 className="mt-2.5 text-xs font-bold text-stone-900 sm:text-sm dark:text-white">
                  {badge.title}
                </h3>
                <p className="mt-0.5 line-clamp-2 text-[11px] leading-snug text-stone-500 dark:text-stone-400">
                  {badge.subtitle}
                </p>

                <div className="mt-3 w-full">
                  <div className="h-1.5 w-full overflow-hidden rounded-full bg-stone-200/80 dark:bg-stone-800">
                    <div
                      className={`h-full rounded-full transition-all duration-500 ${
                        badge.unlocked ? "bg-emerald-600 dark:bg-emerald-400" : "bg-amber-400"
                      }`}
                      style={{ width: `${badge.progress}%` }}
                    />
                  </div>
                  <div className="mt-1 font-mono text-[10px] text-stone-500 dark:text-stone-400">
                    {badge.unlocked
                      ? `${badge.threshold} ${badge.unit} ✓`
                      : `${badge.currentValue} / ${badge.threshold} ${badge.unit}`}
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      )}

      {selected && (
        <div className="animate-pop-in mt-4 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-emerald-200 bg-emerald-50/70 px-4 py-3 text-xs dark:border-emerald-800/60 dark:bg-emerald-950/30">
          <div>
            <span className="font-bold text-emerald-950 dark:text-emerald-100">
              {selected.title}:
            </span>{" "}
            <span className="text-emerald-900 dark:text-emerald-200">
              {selected.subtitle}.
            </span>
          </div>
          <span className="font-mono text-[11px] font-semibold text-emerald-800 dark:text-emerald-300">
            {selected.unlocked
              ? selected.unlockedOn
                ? `Unlocked ${formatReadableDate(selected.unlockedOn)}`
                : "Unlocked!"
              : `${selected.remaining} ${selected.unit} to go`}
          </span>
        </div>
      )}
    </section>
  );
}
