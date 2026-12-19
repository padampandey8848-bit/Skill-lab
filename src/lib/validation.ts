import { z } from "zod";
import { SPEND_CATEGORIES } from "./constants";

export const dateKeySchema = z
  .string()
  .regex(/^\d{4}-\d{2}-\d{2}$/, "Date must be in YYYY-MM-DD format.");

export const dayEntrySchema = z.object({
  date: dateKeySchema,
  status: z.enum(["no-spend", "spent"]),
  amountSpent: z
    .number()
    .finite()
    .min(0, "Amount cannot be negative.")
    .max(10_000_000, "Amount looks too large.")
    .optional(),
  category: z.enum(SPEND_CATEGORIES as [string, ...string[]]).optional(),
  temptationSaved: z
    .number()
    .finite()
    .min(0, "Saved amount cannot be negative.")
    .max(10_000_000, "Amount looks too large.")
    .optional(),
  note: z.string().max(240, "Note must be 240 characters or fewer.").optional(),
  updatedAt: z.string(),
});

export const settingsSchema = z.object({
  challengeName: z
    .string()
    .trim()
    .min(2, "Challenge name must be at least 2 characters.")
    .max(60, "Challenge name must be 60 characters or fewer."),
  currency: z.string().trim().min(1).max(4),
  goalDays: z
    .number()
    .int("Goal must be a whole number.")
    .min(1, "Goal must be at least 1 day.")
    .max(365, "Goal cannot exceed 365 days."),
  dailyBudget: z
    .number()
    .finite()
    .min(1, "Daily budget must be at least 1.")
    .max(100_000, "Daily budget looks unusually high."),
  essentials: z
    .array(z.string().trim().min(1).max(60))
    .max(20, "Keep essentials list to 20 items or fewer."),
});

export const trackerBackupSchema = z.object({
  version: z.literal(1),
  settings: settingsSchema,
  entries: z.record(dateKeySchema, dayEntrySchema),
});
