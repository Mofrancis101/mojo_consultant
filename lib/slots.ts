/**
 * Call times. Availability is set in site.config.ts in your time zone;
 * these helpers turn it into exact moments and back, with no extra libraries.
 * Used by the booking form (to list times) and by the server (to check them).
 */
import { site } from "@/site.config";

const A = site.availability;
const pad = (n: number) => String(n).padStart(2, "0");

type Parts = { y: number; m: number; d: number; hh: number; mm: number };

const fmtCache = new Map<string, Intl.DateTimeFormat>();
function partsIn(date: Date, timeZone: string): Parts {
  let f = fmtCache.get(timeZone);
  if (!f) {
    f = new Intl.DateTimeFormat("en-US", {
      timeZone,
      hourCycle: "h23",
      year: "numeric",
      month: "numeric",
      day: "numeric",
      hour: "numeric",
      minute: "numeric",
    });
    fmtCache.set(timeZone, f);
  }
  const p: Record<string, number> = {};
  for (const x of f.formatToParts(date)) if (x.type !== "literal") p[x.type] = Number(x.value);
  return { y: p.year, m: p.month, d: p.day, hh: p.hour % 24, mm: p.minute };
}

/** The exact moment of a wall-clock time in a given time zone. */
export function zonedToDate(y: number, m: number, d: number, hh: number, mm: number, timeZone: string): Date {
  const want = Date.UTC(y, m - 1, d, hh, mm);
  let t = want;
  for (let i = 0; i < 3; i++) {
    const p = partsIn(new Date(t), timeZone);
    const diff = want - Date.UTC(p.y, p.m - 1, p.d, p.hh, p.mm);
    if (diff === 0) break;
    t += diff;
  }
  return new Date(t);
}

export function isValidTimeZone(tz: unknown): tz is string {
  if (typeof tz !== "string" || tz.length > 64) return false;
  try {
    new Intl.DateTimeFormat("en-US", { timeZone: tz });
    return true;
  } catch {
    return false;
  }
}

/** Does this wall-clock date and time in your zone fall inside your availability? */
function isOpen(p: Parts): boolean {
  const weekday = new Date(Date.UTC(p.y, p.m - 1, p.d)).getUTCDay();
  return (
    A.weekdays.includes(weekday) &&
    !A.closedDates.includes(`${pad(p.m)}-${pad(p.d)}`) &&
    A.times.includes(`${pad(p.hh)}:${pad(p.mm)}`)
  );
}

const DAY = 86_400_000;
const earliest = (now: number) => now + A.minNoticeHours * 3_600_000;
const latest = (now: number) => now + (A.monthsAhead + 1) * 31 * DAY;

/** Every open call time between now and the end of the booking window, in order. */
export function openSlots(now: number): Date[] {
  const out: Date[] = [];
  const start = partsIn(new Date(now), A.timeZone);
  const first = Date.UTC(start.y, start.m - 1, start.d);
  const lo = earliest(now);
  const hi = latest(now);
  for (let t = first; t <= hi; t += DAY) {
    const day = new Date(t);
    const y = day.getUTCFullYear();
    const m = day.getUTCMonth() + 1;
    const d = day.getUTCDate();
    for (const time of A.times) {
      const [hh, mm] = time.split(":").map(Number);
      if (!isOpen({ y, m, d, hh, mm })) continue;
      const slot = zonedToDate(y, m, d, hh, mm, A.timeZone);
      if (slot.getTime() >= lo && slot.getTime() <= hi) out.push(slot);
    }
  }
  return out;
}

/** Server check: is this moment one of the call times you offer, and not in the past? */
export function isOfferedSlot(iso: unknown, now: number): iso is string {
  if (typeof iso !== "string" || iso.length > 40) return false;
  const t = Date.parse(iso);
  if (Number.isNaN(t)) return false;
  // allow an hour of slack for a visitor who sat on the page
  if (t < earliest(now) - 3_600_000 || t > latest(now)) return false;
  return isOpen(partsIn(new Date(t), A.timeZone));
}

/** "Tuesday, January 6" in a time zone. */
export const longDate = (date: Date, timeZone?: string) =>
  date.toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric", timeZone });

/** "1:00 PM" in a time zone. */
export const clockTime = (date: Date, timeZone?: string) =>
  date.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit", timeZone });

/** "y-m-d" key for a moment's date in the visitor's own time zone. */
export const localKey = (date: Date) => `${date.getFullYear()}-${date.getMonth() + 1}-${date.getDate()}`;
