export type DayStatus = "no-spend" | "spent";

export type SpendCategory =
  | "Food & Coffee"
  | "Delivery"
  | "Shopping"
  | "Entertainment"
  | "Subscriptions"
  | "Impulse"
  | "Other";

export interface DayEntry {
  date: string; // YYYY-MM-DD (local timezone)
  status: DayStatus;
  amountSpent?: number;
  category?: SpendCategory;
  temptationSaved?: number;
  note?: string;
  updatedAt: string;
}

export interface ChallengeSettings {
  challengeName: string;
  currency: string;
  goalDays: number;
  dailyBudget: number;
  essentials: string[];
}

export interface TrackerData {
  version: 1;
  settings: ChallengeSettings;
  entries: Record<string, DayEntry>;
}

export interface BadgeDefinition {
  id: string;
  title: string;
  subtitle: string;
  kind: "streak" | "habit";
  threshold: number;
  unit: string;
  icon:
    | "sprout"
    | "flame"
    | "calendar"
    | "shield"
    | "star"
    | "trophy"
    | "crown"
    | "gem"
    | "sparkles"
    | "refresh"
    | "piggy";
  tier: "bronze" | "silver" | "gold" | "emerald" | "diamond";
}

export interface EvaluatedBadge extends BadgeDefinition {
  unlocked: boolean;
  progress: number; // 0..100
  currentValue: number;
  remaining: number;
  unlockedOn?: string;
}

export interface TrackerStats {
  currentStreak: number;
  longestStreak: number;
  todayStatus: DayStatus | null;
  totalNoSpendDays: number;
  totalSpentDays: number;
  totalLoggedDays: number;
  noSpendRate: number; // 0..100
  totalNonEssentialSpent: number;
  totalTemptationsSaved: number;
  temptationCount: number;
  estimatedSaved: number;
  netSaved: number;
  goalProgress: number; // 0..100
  hasComeback: boolean;
  nextStreakBadge: EvaluatedBadge | null;
  categoryTotals: Array<{ category: SpendCategory; amount: number; count: number; percent: number }>;
  badges: EvaluatedBadge[];
  unlockedBadgeCount: number;
}
