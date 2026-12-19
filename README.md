# No Spend Challenge Tracker

Track consecutive days without non-essential spending, collect milestone **streak badges**, log resisted temptations, and monitor how much money you're keeping in your pocket.

Built with **Next.js 15 (App Router)**, **React 19**, **TypeScript**, **Tailwind CSS 4**, and **Zod**. All data is stored privately in your browser (`localStorage`) with one-click JSON export/import backup.

## Features

- **Daily Check-In Card** — Mark any day as a **No-Spend Day** (with optional resisted temptation amount & note) or **Spent Non-Essential** (with amount, category, and reflection note).
- **Live Streak Engine** — Calculates **Current Streak** (preserves yesterday's streak until today is logged), **Longest Streak**, **No-Spend Rate %**, **Goal Progress**, and **Estimated Net Saved**.
- **11 Collectible Streak & Habit Badges** — Progress bars, filter tabs (`All` / `Earned` / `Locked`), unlock dates, and celebration banner when earning a new badge:
  - Streak milestones: *First Step* (1d), *Momentum Builder* (3d), *One-Week Wonder* (7d), *Fortnight Focus* (14d), *Habit Forged* (21d), *Monthly Master* (30d), *Season Saver* (60d), *Century Club* (100d).
  - Habit badges: *Temptation Tamer*, *Comeback Kid*, *Savings Champion*.
- **Interactive Monthly Calendar** — Color-coded day tiles with note/win indicators, month navigation, future-date protection, and click-to-edit support for any past or current day.
- **Spending Insights & Essentials Checklist** — Category breakdown bar chart for slip days, customizable **Allowed Essentials** rules, and a recent activity log.
- **Backup, Demo & Theme** — Export/Import validated JSON backups, load a 16-day sample challenge to preview streaks & badges, confirm-before-reset modal, and persistent Light / Dark theme toggle.

## Tech Stack

- [Next.js 15](https://nextjs.org/) (App Router)
- [React 19](https://react.dev/) & [TypeScript 5](https://www.typescriptlang.org/)
- [Tailwind CSS 4](https://tailwindcss.com/)
- [Zod](https://zod.dev/) for input & backup schema validation
- [Lucide Icons](https://lucide.dev/)

## Project Structure

```text
no-spend-challenge-tracker/
├── .env.example                 # Optional default configuration placeholders
├── .gitignore                   # Excludes node_modules, .next, .env*, logs, OS files
├── next.config.ts
├── package.json
├── postcss.config.mjs
├── tsconfig.json
└── src/
    ├── app/
    │   ├── globals.css
    │   ├── layout.tsx
    │   └── page.tsx
    ├── components/
    │   ├── BadgeShowcase.tsx    # Collectible streak & habit badges
    │   ├── CalendarGrid.tsx     # Interactive monthly calendar view
    │   ├── DailyCheckIn.tsx     # Today / past day check-in editor
    │   ├── Header.tsx
    │   ├── SettingsModal.tsx    # Goal, budget, essentials, JSON backup/reset
    │   ├── SpendInsights.tsx    # Category bars, rules & recent log
    │   └── StreakHero.tsx       # Current streak, best streak & net savings
    ├── hooks/
    │   └── useNoSpendStore.ts   # Persisted state, stats & JSON import/export
    └── lib/
        ├── constants.ts         # Badges, categories & env-driven defaults
        ├── date-utils.ts        # Timezone-safe YYYY-MM-DD helpers
        ├── demo-data.ts         # 16-day sample challenge generator
        ├── streaks.ts           # Streak runs, badge evaluation & math
        ├── types.ts
        └── validation.ts        # Zod schemas for entries, settings & backups
```

## Getting Started

### Prerequisites

- **Node.js 18.18+** (Node 20+ recommended)
- **npm 9+**

### Installation

```bash
git clone https://github.com/padampandey8848-bit/Skill-lab.git
cd Skill-lab
npm install
```

### Environment Variables (Optional)

Copy `.env.example` to `.env.local` if you'd like to customize the default values for new users:

```bash
cp .env.example .env.local
```

| Variable | Required | Default | Description |
| --- | --- | --- | --- |
| `NEXT_PUBLIC_APP_NAME` | No | `No Spend Challenge Tracker` | Default display title. |
| `NEXT_PUBLIC_DEFAULT_CURRENCY` | No | `$` | Default currency symbol (`$`, `₹`, `€`, `£`, `¥`, etc.). |
| `NEXT_PUBLIC_DEFAULT_GOAL_DAYS` | No | `30` | Default target streak length in days. |
| `NEXT_PUBLIC_DEFAULT_DAILY_BUDGET` | No | `20` | Estimated daily discretionary spend saved per no-spend day. |
| `NEXT_PUBLIC_APP_URL` | No | `http://localhost:3000` | Public base URL for app metadata. |

### Run Locally

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the local Next.js development server |
| `npm run typecheck` | Run TypeScript strict type checking (`tsc --noEmit`) |
| `npm run build` | Build the optimized production bundle |
| `npm run start` | Serve the production build locally |

## License

MIT
