export function toISODate(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

export function parseISODate(iso: string): Date {
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(y, (m || 1) - 1, d || 1);
}

export function getTodayISO(): string {
  return toISODate(new Date());
}

export function addDaysISO(iso: string, days: number): string {
  const dt = parseISODate(iso);
  dt.setDate(dt.getDate() + days);
  return toISODate(dt);
}

export function getDefaultStayDates(): { checkIn: string; checkOut: string } {
  const today = getTodayISO();
  return {
    checkIn: addDaysISO(today, 14),
    checkOut: addDaysISO(today, 17),
  };
}

export function getNightsBetween(checkIn: string, checkOut: string): number {
  if (!checkIn || !checkOut) return 0;
  const start = parseISODate(checkIn);
  const end = parseISODate(checkOut);
  const diffMs = end.getTime() - start.getTime();
  return Math.max(0, Math.round(diffMs / (1000 * 60 * 60 * 24)));
}

export function getNightDates(checkIn: string, checkOut: string): string[] {
  const nights = getNightsBetween(checkIn, checkOut);
  const dates: string[] = [];
  for (let i = 0; i < nights; i++) {
    dates.push(addDaysISO(checkIn, i));
  }
  return dates;
}

export function isWeekendDate(iso: string): boolean {
  const day = parseISODate(iso).getDay();
  return day === 5 || day === 6; // Friday or Saturday night
}

export function formatDisplayDate(iso: string): string {
  if (!iso) return "";
  const dt = parseISODate(iso);
  return dt.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

export function formatUsdFromCents(cents: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: cents % 100 === 0 ? 0 : 2,
  }).format(cents / 100);
}
