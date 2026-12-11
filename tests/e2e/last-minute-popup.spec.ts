import { test, expect, Page } from '@playwright/test';
import { seedCookieConsent } from '../helpers/consent';

/**
 * Last-minute booking popup on /booking.
 *
 * Rules under test (src/app/utils/lastMinute.ts):
 * - Lead time: checkin - today < LAST_MINUTE_LEAD_DAYS (5), strict.
 * - Season: check-in month/day inside 09-15 → 12-31 or 01-01 → 06-01
 *   (inclusive, year-agnostic wrap). Free window: 06-02 → 09-14.
 *
 * "Today" is pinned deterministically with the Playwright clock API. Local
 * noon avoids any timezone drift when the fake clock is installed.
 */

const RESTRICTED_TODAY = new Date(2026, 11, 10, 12, 0, 0); // Dec 10, 2026 — restricted season
const SEPTEMBER_TODAY = new Date(2026, 8, 11, 12, 0, 0); // Sep 11, 2026 — free season
const MAY_TODAY = new Date(2026, 4, 29, 12, 0, 0); // May 29, 2026 — free season, Jun 1 edge reachable

async function gotoBookingToday(page: Page, today: Date): Promise<void> {
  await seedCookieConsent(page, false);
  await page.clock.install({ time: today });
  await page.goto('/booking');
  await expect(page.locator('h1')).toBeVisible();
}

const bookingDialog = (page: Page) => page.locator('[role="dialog"]');

test.describe('Last-Minute Booking Popup on /booking', () => {
  test('does not open on load when the default check-in lead exceeds the limit', async ({ page }) => {
    await gotoBookingToday(page, RESTRICTED_TODAY);

    // Default check-in = today + 6 days = 2026-12-16: inside the restricted
    // season, but the lead time (6) is not strictly < 5, so the popup stays closed.
    await expect(page.locator('#booking-checkin')).toHaveValue('2026-12-16');
    await expect(bookingDialog(page)).toHaveCount(0);
  });

  test('opens when check-in changes to a restricted date with lead < 5', async ({ page }) => {
    await gotoBookingToday(page, RESTRICTED_TODAY);
    const checkin = page.locator('#booking-checkin');

    // Lead 6: outside the window (also the default check-in value now)
    await checkin.fill('2026-12-16');
    await expect(bookingDialog(page)).toHaveCount(0);

    // Lead exactly 5: strict "<" boundary, still closed
    await checkin.fill('2026-12-15');
    await expect(bookingDialog(page)).toHaveCount(0);

    // Lead 4: first qualifying day inside the restricted season
    await checkin.fill('2026-12-14');
    const dialog = bookingDialog(page);
    await expect(dialog).toBeVisible();
    await expect(dialog).toContainText(
      'Las reservas a través de nuestra web deben realizarse con más de cinco días de antelación.'
    );
  });

  test('does not open for a last-minute date outside the restricted season', async ({ page }) => {
    await gotoBookingToday(page, SEPTEMBER_TODAY);

    // Default check-in = today + 6 = 2026-09-17: lead 6 is past the limit
    await expect(page.locator('#booking-checkin')).toHaveValue('2026-09-17');
    await expect(bookingDialog(page)).toHaveCount(0);

    // Lead 1 but Sep 12 is outside the season windows: no popup
    await page.locator('#booking-checkin').fill('2026-09-12');
    await expect(bookingDialog(page)).toHaveCount(0);
  });

  test('September boundary: 09-14 free vs 09-15 restricted', async ({ page }) => {
    await gotoBookingToday(page, SEPTEMBER_TODAY);
    const checkin = page.locator('#booking-checkin');

    // Lead 3, day before the season window opens
    await checkin.fill('2026-09-14');
    await expect(bookingDialog(page)).toHaveCount(0);

    // Lead 4, season window opens on Sep 15
    await checkin.fill('2026-09-15');
    await expect(bookingDialog(page)).toBeVisible();
  });

  test('June boundary: 06-01 restricted vs 06-02 free', async ({ page }) => {
    await gotoBookingToday(page, MAY_TODAY);
    const checkin = page.locator('#booking-checkin');

    // Lead 4, last day of the spring season window
    await checkin.fill('2026-06-02');
    await expect(bookingDialog(page)).toHaveCount(0);

    // Lead 3, Jun 1 still inside the season window
    await checkin.fill('2026-06-01');
    await expect(bookingDialog(page)).toBeVisible();
  });

  test('dismisses via Escape and close button, re-arms only when the date changes', async ({ page }) => {
    await gotoBookingToday(page, RESTRICTED_TODAY);
    const checkin = page.locator('#booking-checkin');

    await checkin.fill('2026-12-13'); // lead 3, restricted
    await expect(bookingDialog(page)).toBeVisible();

    // Escape dismisses the dialog. Press on the dialog locator (instead of
    // the raw keyboard) so the key always targets the dialog layer: Radix
    // moves focus into the dialog asynchronously, and on WebKit a date input
    // still holding focus can swallow the Escape keydown.
    await bookingDialog(page).press('Escape');
    await expect(bookingDialog(page)).toHaveCount(0);

    // An unrelated re-render (iframe refresh with unchanged check-in) must
    // NOT re-open the popup
    await page.getByRole('button', { name: 'Iniciar reserva', exact: true }).click();
    await expect(bookingDialog(page)).toHaveCount(0);

    // Changing to another restricted date re-arms the popup
    await checkin.fill('2026-12-14');
    await expect(bookingDialog(page)).toBeVisible();

    // The close button dismisses it as well
    await bookingDialog(page).getByRole('button', { name: 'Close' }).click();
    await expect(bookingDialog(page)).toHaveCount(0);
  });

  test('offers WhatsApp and phone contacts inside the dialog', async ({ page }) => {
    await gotoBookingToday(page, RESTRICTED_TODAY);
    await page.locator('#booking-checkin').fill('2026-12-13'); // lead 3, restricted

    const dialog = bookingDialog(page);
    await expect(dialog).toBeVisible();

    const whatsappLink = dialog.locator('a[href^="https://wa.me/34607952250"]');
    await expect(whatsappLink).toBeVisible();
    await expect(whatsappLink).toHaveAttribute('target', '_blank');
    await expect(whatsappLink).toHaveAttribute('rel', /noopener/);

    const phoneLink = dialog.locator('a[href^="tel:"]');
    await expect(phoneLink).toBeVisible();
    await expect(phoneLink).toHaveAttribute('href', 'tel:+34607952250');
  });
});