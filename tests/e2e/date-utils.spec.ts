import { test, expect } from '@playwright/test';
import { formatDate, getDefaultBookingDates, calculateCheckoutDate } from '../../src/app/utils/date';
import {
  LAST_MINUTE_LEAD_DAYS,
  getCalendarDayDifference,
  isLastMinuteSeason,
  isLastMinuteCheckin,
} from '../../src/app/utils/lastMinute';

test.describe('Booking Date Utilities', () => {
  test('formatDate formats Date into YYYY-MM-DD correctly', () => {
    const d = new Date(2026, 8, 15); // Sept 15, 2026
    expect(formatDate(d)).toBe('2026-09-15');

    const singleDigit = new Date(2026, 0, 5); // Jan 5, 2026
    expect(formatDate(singleDigit)).toBe('2026-01-05');
  });

  test('getDefaultBookingDates computes +1, +5, +12 days offsets from reference date', () => {
    const base = new Date(2026, 8, 1); // Sept 1, 2026
    const range = getDefaultBookingDates(base);

    expect(range.minCheckin).toBe('2026-09-02');
    expect(range.checkin).toBe('2026-09-06');
    expect(range.checkout).toBe('2026-09-13');
  });

  test('calculateCheckoutDate calculates valid stay offsets across month boundaries', () => {
    expect(calculateCheckoutDate('2026-09-04', 3)).toBe('2026-09-07');
    expect(calculateCheckoutDate('2026-09-29', 3)).toBe('2026-10-02');
  });
});

test.describe('Last-Minute Booking Rules', () => {
  test('LAST_MINUTE_LEAD_DAYS is the single source of the strict lead-time limit', () => {
    expect(LAST_MINUTE_LEAD_DAYS).toBe(5);
  });

  test('getCalendarDayDifference counts whole local calendar days', () => {
    expect(getCalendarDayDifference(new Date(2026, 11, 10), new Date(2026, 11, 15))).toBe(5);
    expect(getCalendarDayDifference(new Date(2026, 11, 10), new Date(2026, 11, 10))).toBe(0);
    // Month boundary
    expect(getCalendarDayDifference(new Date(2026, 4, 29), new Date(2026, 5, 2))).toBe(4);
    // Year boundary wrap
    expect(getCalendarDayDifference(new Date(2026, 11, 30), new Date(2027, 0, 2))).toBe(3);
    // Negative when "to" is before "from"
    expect(getCalendarDayDifference(new Date(2026, 11, 12), new Date(2026, 11, 10))).toBe(-2);
  });

  test('isLastMinuteSeason covers both windows with inclusive year-boundary wrap', () => {
    // High season window: Sep 15 -> Dec 31 (inclusive)
    expect(isLastMinuteSeason(9, 14)).toBe(false); // day before the window opens
    expect(isLastMinuteSeason(9, 15)).toBe(true);
    expect(isLastMinuteSeason(12, 31)).toBe(true);

    // Low season window: Jan 1 -> Jun 1 (inclusive)
    expect(isLastMinuteSeason(1, 1)).toBe(true);
    expect(isLastMinuteSeason(6, 1)).toBe(true);

    // Free window: Jun 2 -> Sep 14
    expect(isLastMinuteSeason(6, 2)).toBe(false);
    expect(isLastMinuteSeason(7, 20)).toBe(false);
    expect(isLastMinuteSeason(9, 1)).toBe(false);
  });

  test('isLastMinuteCheckin enforces strict lead time (< LAST_MINUTE_LEAD_DAYS)', () => {
    const today = new Date(2026, 11, 10); // Dec 10, 2026 (restricted season)

    expect(isLastMinuteCheckin('2026-12-11', today)).toBe(true); // lead 1
    expect(isLastMinuteCheckin('2026-12-14', today)).toBe(true); // lead 4 (last qualifying day)
    expect(isLastMinuteCheckin('2026-12-15', today)).toBe(false); // lead 5 (strict boundary)
    expect(isLastMinuteCheckin('2027-01-10', today)).toBe(false); // far future, restricted season
  });

  test('isLastMinuteCheckin requires the restricted season window', () => {
    const today = new Date(2026, 8, 11); // Sept 11, 2026 (free season)

    expect(isLastMinuteCheckin('2026-09-12', today)).toBe(false); // lead 1 but free season
    expect(isLastMinuteCheckin('2026-09-15', today)).toBe(true); // lead 4, season opens Sep 15
  });

  test('isLastMinuteCheckin wraps across the year boundary', () => {
    const today = new Date(2026, 11, 30); // Dec 30, 2026 (restricted season)

    expect(isLastMinuteCheckin('2027-01-02', today)).toBe(true); // lead 3, Jan 2 is restricted
    expect(isLastMinuteCheckin('2027-01-05', today)).toBe(false); // lead 6 exceeds the limit
  });

  test('isLastMinuteCheckin handles invalid, empty and past dates', () => {
    const today = new Date(2026, 11, 10);

    expect(isLastMinuteCheckin('', today)).toBe(false);
    expect(isLastMinuteCheckin('not-a-date', today)).toBe(false);
    expect(isLastMinuteCheckin('2026-12-08', today)).toBe(false); // past check-in
  });

  test('isLastMinuteCheckin accepts an explicit lead-time limit', () => {
    const today = new Date(2026, 11, 10);

    // With a limit of 3, lead 3 no longer qualifies (strict <)
    expect(isLastMinuteCheckin('2026-12-13', today, 3)).toBe(false);
    expect(isLastMinuteCheckin('2026-12-12', today, 3)).toBe(true);
  });
});