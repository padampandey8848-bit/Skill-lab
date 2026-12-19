import { addDays, getTodayKey } from "./date-utils";
import type { DayEntry } from "./types";

/**
 * Creates a realistic 15-day sample history so users can preview streaks,
 * badges (First Step, Momentum Builder, One-Week Wonder, Comeback Kid,
 * Temptation Tamer, Savings Champion), calendar dots, and category breakdowns.
 */
export function buildDemoEntries(todayKey = getTodayKey()): Record<string, DayEntry> {
  const now = new Date().toISOString();
  const entries: Record<string, DayEntry> = {};

  const plan: Array<{
    offset: number;
    entry: Omit<DayEntry, "date" | "updatedAt">;
  }> = [
    { offset: -14, entry: { status: "no-spend", note: "Packed lunch from home." } },
    { offset: -13, entry: { status: "no-spend", temptationSaved: 6, note: "Skipped afternoon iced coffee." } },
    { offset: -12, entry: { status: "no-spend" } },
    { offset: -11, entry: { status: "spent", amountSpent: 28, category: "Delivery", note: "Late-night takeout after work." } },
    { offset: -10, entry: { status: "no-spend", note: "Cooked pasta with pantry items." } },
    { offset: -9, entry: { status: "no-spend", temptationSaved: 18, note: "Removed impulse hoodie from cart." } },
    { offset: -8, entry: { status: "no-spend" } },
    { offset: -7, entry: { status: "no-spend", note: "Free park walk instead of cinema." } },
    { offset: -6, entry: { status: "spent", amountSpent: 12, category: "Food & Coffee", note: "Meetup latte & pastry." } },
    { offset: -5, entry: { status: "no-spend" } },
    { offset: -4, entry: { status: "no-spend", temptationSaved: 15, note: "Brewed tea instead of boba." } },
    { offset: -3, entry: { status: "no-spend" } },
    { offset: -2, entry: { status: "no-spend", note: "Borrowed a book from the library." } },
    { offset: -1, entry: { status: "no-spend", temptationSaved: 24, note: "Cancelled sale tab and closed browser." } },
    { offset: 0, entry: { status: "no-spend", note: "Meal prepped for the week!" } },
  ];

  // Make an 8-day run ending at -7? Wait: -14..-12 (3), -11 slip, -10..-7 (4), -6 slip, -5..0 (6)
  // Better: swap -10..-7 to give a clean 8-day streak so "One-Week Wonder" unlocks right away!
  const polishedPlan: typeof plan = plan.map((item) => {
    if (item.offset === -6) {
      return {
        offset: -6,
        entry: { status: "no-spend", note: "Hosted movie night at home instead." },
      };
    }
    return item;
  });

  // Now: -14..-12 (3 days), -11 slip ($28 Delivery), -10..0 (11-day active streak!)
  // Let's add one earlier slip at -15 so two categories appear in the spend breakdown!
  polishedPlan.push({
    offset: -15,
    entry: {
      status: "spent",
      amountSpent: 14,
      category: "Food & Coffee",
      note: "Quick bakery stop.",
    },
  });

  for (const item of polishedPlan) {
    const date = addDays(todayKey, item.offset);
    entries[date] = {
      date,
      ...item.entry,
      updatedAt: now,
    };
  }

  return entries;
}
