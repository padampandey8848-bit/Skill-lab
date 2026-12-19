import type { BadgeDefinition, ChallengeSettings, SpendCategory } from "./types";

export const SPEND_CATEGORIES: SpendCategory[] = [
  "Food & Coffee",
  "Delivery",
  "Shopping",
  "Entertainment",
  "Subscriptions",
  "Impulse",
  "Other",
];

export const CURRENCY_OPTIONS = ["$", "₹", "€", "£", "¥", "A$", "C$"];

export const DEFAULT_ESSENTIALS = [
  "Rent / Mortgage",
  "Groceries",
  "Utilities & Internet",
  "Public Transit / Fuel",
  "Healthcare & Medicine",
  "Minimum Debt Payments",
];

export const DEFAULT_SETTINGS: ChallengeSettings = {
  challengeName: process.env.NEXT_PUBLIC_APP_NAME?.trim() || "No Spend Challenge",
  currency: process.env.NEXT_PUBLIC_DEFAULT_CURRENCY?.trim() || "$",
  goalDays: (() => {
    const n = Number(process.env.NEXT_PUBLIC_DEFAULT_GOAL_DAYS);
    return Number.isFinite(n) && n >= 1 && n <= 365 ? Math.round(n) : 30;
  })(),
  dailyBudget: (() => {
    const n = Number(process.env.NEXT_PUBLIC_DEFAULT_DAILY_BUDGET);
    return Number.isFinite(n) && n >= 1 && n <= 100000 ? Math.round(n) : 20;
  })(),
  essentials: DEFAULT_ESSENTIALS,
};

export const BADGE_DEFINITIONS: BadgeDefinition[] = [
  {
    id: "streak-1",
    title: "First Step",
    subtitle: "Complete your very first no-spend day",
    kind: "streak",
    threshold: 1,
    unit: "day",
    icon: "sprout",
    tier: "bronze",
  },
  {
    id: "streak-3",
    title: "Momentum Builder",
    subtitle: "3 consecutive days without non-essential spending",
    kind: "streak",
    threshold: 3,
    unit: "days",
    icon: "flame",
    tier: "bronze",
  },
  {
    id: "streak-7",
    title: "One-Week Wonder",
    subtitle: "Stay spending-free for a full 7-day week",
    kind: "streak",
    threshold: 7,
    unit: "days",
    icon: "calendar",
    tier: "silver",
  },
  {
    id: "streak-14",
    title: "Fortnight Focus",
    subtitle: "Keep your streak alive for 14 straight days",
    kind: "streak",
    threshold: 14,
    unit: "days",
    icon: "shield",
    tier: "silver",
  },
  {
    id: "streak-21",
    title: "Habit Forged",
    subtitle: "21 consecutive no-spend days — it's a habit now",
    kind: "streak",
    threshold: 21,
    unit: "days",
    icon: "star",
    tier: "gold",
  },
  {
    id: "streak-30",
    title: "Monthly Master",
    subtitle: "Crush a full 30-day no-spend month",
    kind: "streak",
    threshold: 30,
    unit: "days",
    icon: "trophy",
    tier: "gold",
  },
  {
    id: "streak-60",
    title: "Season Saver",
    subtitle: "60 consecutive days of disciplined spending",
    kind: "streak",
    threshold: 60,
    unit: "days",
    icon: "crown",
    tier: "emerald",
  },
  {
    id: "streak-100",
    title: "Century Club",
    subtitle: "100 uninterrupted no-spend days — legendary!",
    kind: "streak",
    threshold: 100,
    unit: "days",
    icon: "gem",
    tier: "diamond",
  },
  {
    id: "habit-temptation",
    title: "Temptation Tamer",
    subtitle: "Log 3+ resisted temptations with savings",
    kind: "habit",
    threshold: 3,
    unit: "wins",
    icon: "sparkles",
    tier: "silver",
  },
  {
    id: "habit-comeback",
    title: "Comeback Kid",
    subtitle: "Rebuild a 3+ day streak after a spending slip",
    kind: "habit",
    threshold: 3,
    unit: "days",
    icon: "refresh",
    tier: "emerald",
  },
  {
    id: "habit-saver",
    title: "Savings Champion",
    subtitle: "Save at least 5× your daily budget total",
    kind: "habit",
    threshold: 5,
    unit: "× budget",
    icon: "piggy",
    tier: "gold",
  },
];
