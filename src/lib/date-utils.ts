export function toDateKey(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export function getTodayKey(): string {
  return toDateKey(new Date());
}

export function parseDateKey(key: string): Date {
  const [y, m, d] = key.split("-").map(Number);
  return new Date(y, (m || 1) - 1, d || 1);
}

export function addDays(key: string, delta: number): string {
  const date = parseDateKey(key);
  date.setDate(date.getDate() + delta);
  return toDateKey(date);
}

export function isFutureDate(key: string, todayKey = getTodayKey()): boolean {
  return key > todayKey;
}

export function formatReadableDate(key: string): string {
  const date = parseDateKey(key);
  return new Intl.DateTimeFormat(undefined, {
    weekday: "short",
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(date);
}

export function formatMonthTitle(year: number, monthIndex: number): string {
  return new Intl.DateTimeFormat(undefined, {
    month: "long",
    year: "numeric",
  }).format(new Date(year, monthIndex, 1));
}

export function getMonthGrid(year: number, monthIndex: number): Array<{
  dateKey: string;
  day: number;
  inCurrentMonth: boolean;
}> {
  const firstOfMonth = new Date(year, monthIndex, 1);
  const startWeekday = firstOfMonth.getDay(); // 0 (Sun) .. 6 (Sat)
  const daysInMonth = new Date(year, monthIndex + 1, 0).getDate();

  const cells: Array<{ dateKey: string; day: number; inCurrentMonth: boolean }> = [];

  // Leading days from previous month
  for (let i = startWeekday - 1; i >= 0; i--) {
    const prevDate = new Date(year, monthIndex, -i);
    cells.push({
      dateKey: toDateKey(prevDate),
      day: prevDate.getDate(),
      inCurrentMonth: false,
    });
  }

  // Current month days
  for (let day = 1; day <= daysInMonth; day++) {
    const curDate = new Date(year, monthIndex, day);
    cells.push({
      dateKey: toDateKey(curDate),
      day,
      inCurrentMonth: true,
    });
  }

  // Trailing days to complete the final week row cleanly
  const remainder = cells.length % 7;
  if (remainder !== 0) {
    const trailing = 7 - remainder;
    for (let day = 1; day <= trailing; day++) {
      const nextDate = new Date(year, monthIndex + 1, day);
      cells.push({
        dateKey: toDateKey(nextDate),
        day: nextDate.getDate(),
        inCurrentMonth: false,
      });
    }
  }

  return cells;
}

export function formatMoney(amount: number, currency: string): string {
  const rounded = Math.round(amount * 100) / 100;
  const formatted = Number.isInteger(rounded)
    ? rounded.toLocaleString()
    : rounded.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  return `${currency}${formatted}`;
}
