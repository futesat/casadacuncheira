/**
 * Last-minute booking rules used by the /booking page.
 *
 * A check-in is treated as "last-minute" when BOTH conditions hold:
 *
 * 1. Lead time: the check-in is strictly less than `LAST_MINUTE_LEAD_DAYS`
 *    calendar days away from today (lead = checkin - today; in practice
 *    lead ∈ {1..4} since the date input minimum is tomorrow).
 * 2. Season: the check-in month/day falls inside a restricted season window,
 *    year-agnostic: Sep 15 → Dec 31 OR Jan 1 → Jun 1 (both ends inclusive).
 *    The free window is Jun 2 → Sep 14.
 *
 * All comparisons use local calendar days (Y-M-D), never UTC millisecond
 * arithmetic, so results are immune to timezone skew.
 */

/**
 * Lead-time limit (in days) for a booking to be considered "last-minute".
 *
 * The popup condition is `leadDays < LAST_MINUTE_LEAD_DAYS` (strict), matching
 * the user-facing copy: bookings must be made "with more than five days of
 * notice" ("con más de cinco días de antelación"). Change this single constant
 * to tune the rule (e.g. 4 tightens the window to leads {1..3}).
 */
export const LAST_MINUTE_LEAD_DAYS = 5;

/**
 * Restricted season windows expressed as `month * 100 + day` bounds, which
 * makes the comparison year-agnostic without any Date construction:
 * - High season (autumn/winter): Sep 15 → Dec 31 (inclusive).
 * - Low season (winter/spring): Jan 1 → Jun 1 (inclusive).
 * Free window (no last-minute notice): Jun 2 → Sep 14.
 */
const SEASON_HIGH_START = 915; // Sep 15
const SEASON_HIGH_END = 1231; // Dec 31
const SEASON_LOW_START = 101; // Jan 1
const SEASON_LOW_END = 601; // Jun 1

const ISO_DATE_PATTERN = /^(\d{4})-(\d{2})-(\d{2})$/;

/**
 * Parses a `YYYY-MM-DD` string into local calendar components.
 * Returns null when the string does not match the pattern.
 */
function parseISODate(dateStr: string): { year: number; month: number; day: number } | null {
  const match = ISO_DATE_PATTERN.exec(dateStr);
  if (!match) return null;
  return {
    year: Number(match[1]),
    month: Number(match[2]),
    day: Number(match[3]),
  };
}

/**
 * Converts a Date to an integer day number based on its LOCAL calendar date,
 * so differences are exact calendar-day counts without timezone skew.
 */
function toLocalDayNumber(date: Date): number {
  return Math.round(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()) / 86_400_000);
}

/**
 * Whole calendar days between two dates (local Y-M-D), i.e. `to - from`.
 * Negative when `to` is before `from`.
 */
export function getCalendarDayDifference(from: Date, to: Date): number {
  return toLocalDayNumber(to) - toLocalDayNumber(from);
}

/**
 * Year-agnostic season check: true when the given month/day falls inside the
 * restricted last-minute windows (09-15 → 12-31 or 01-01 → 06-01, inclusive).
 */
export function isLastMinuteSeason(month: number, day: number): boolean {
  const monthDay = month * 100 + day;
  return (
    (monthDay >= SEASON_HIGH_START && monthDay <= SEASON_HIGH_END) ||
    (monthDay >= SEASON_LOW_START && monthDay <= SEASON_LOW_END)
  );
}

/**
 * Full last-minute rule for a `YYYY-MM-DD` check-in string:
 * lead time strictly below `leadDaysLimit` (default LAST_MINUTE_LEAD_DAYS)
 * AND check-in inside a restricted season window.
 *
 * @param checkinStr Check-in date as `YYYY-MM-DD` (empty/invalid → false).
 * @param today Reference date for the lead-time computation (defaults to now).
 * @param leadDaysLimit Exclusive lead-time limit in days.
 */
export function isLastMinuteCheckin(
  checkinStr: string,
  today: Date = new Date(),
  leadDaysLimit: number = LAST_MINUTE_LEAD_DAYS
): boolean {
  const parsed = parseISODate(checkinStr);
  if (!parsed) return false;

  const checkinDate = new Date(parsed.year, parsed.month - 1, parsed.day);
  const leadDays = getCalendarDayDifference(today, checkinDate);

  return (
    leadDays >= 0 &&
    leadDays < leadDaysLimit &&
    isLastMinuteSeason(parsed.month, parsed.day)
  );
}