# Booking Last-Minute Notice Specification

## Purpose

Defines the pure rules and the accessible dialog that surface the last-minute booking notice on the `/booking` page when the selected check-in date requires contacting the host directly.

## Requirements

### Requirement: Last-Minute Lead-Time Rule

The last-minute rule module MUST classify a check-in as short-notice when its lead time (check-in minus today, in whole local calendar days) is strictly less than the named constant `LAST_MINUTE_LEAD_DAYS` (5). Lead time MUST be computed from local Y-M-D components, never UTC millisecond differences.

#### Scenario: Lead time within the limit
- GIVEN today is 2026-12-10 and the check-in is 2026-12-14 (lead 4 days)
- WHEN the rule is evaluated
- THEN the lead-time condition MUST hold.

#### Scenario: Lead time at the limit
- GIVEN today is 2026-12-10 and the check-in is 2026-12-15 (lead 5 days)
- WHEN the rule is evaluated
- THEN the lead-time condition MUST NOT hold (strict `<` comparison).

#### Scenario: Invalid or past check-in
- GIVEN an empty, malformed, or past `YYYY-MM-DD` check-in string
- WHEN the rule is evaluated
- THEN the rule MUST return false without throwing.

### Requirement: Restricted Season Window

The rule MUST treat a check-in month/day as inside the restricted season when it falls within 09-15 → 12-31 OR 01-01 → 06-01 (both ends inclusive, year-agnostic across the year boundary). The free window is 06-02 → 09-14.

#### Scenario: Window edges
- GIVEN the check-in month/day values 09-14, 09-15, 12-31, 01-01, 06-01, and 06-02
- WHEN the season check is evaluated
- THEN 09-14, 06-02 MUST be free and 09-15, 12-31, 01-01, 06-01 MUST be restricted.

### Requirement: Last-Minute Popup Trigger

The `/booking` page MUST open the last-minute dialog whenever the current check-in value changes to a date satisfying BOTH the lead-time and season conditions. Clicking the booking action button ("Iniciar reserva") MUST ALSO open the dialog when the CURRENT check-in satisfies both conditions, regardless of whether the value changed since the last evaluation — the click is an explicit user action and always re-arms the notice, while the change-only guard keeps guarding the automatic path. Dismissing the dialog, or re-rendering the page with an unchanged check-in value, MUST NOT re-open it until the check-in value changes again or the action button is clicked again.

#### Scenario: Opens on a qualifying check-in change
- GIVEN the /booking page is loaded with a check-in outside the last-minute rule
- WHEN the user changes the check-in input to a restricted date with lead < 5 days
- THEN the dialog MUST be visible with localized title, body copy, and contact actions.

#### Scenario: Opens on the booking action click for a qualifying check-in
- GIVEN the /booking page shows a check-in satisfying both the lead-time and season conditions, with the dialog dismissed
- WHEN the user clicks the booking action button ("Iniciar reserva")
- THEN the dialog MUST become visible again even though the check-in value did not change.

#### Scenario: Action click is inert for a non-qualifying check-in
- GIVEN the /booking page shows a check-in outside the last-minute rule
- WHEN the user clicks the booking action button
- THEN the dialog MUST remain closed (the click only refreshes the booking engine iframe).

#### Scenario: No re-show after dismissal
- GIVEN the dialog is visible and dismissed (Escape, close button, or dismiss action)
- WHEN the page re-renders without the check-in value changing and without the action button being clicked
- THEN the dialog MUST remain closed.

### Requirement: Last-Minute Contact Actions

The dialog MUST offer actionable contact paths promised by the copy: a WhatsApp deep link (`wa.me`) and a `tel:` link, both derived from the centralized `STATIC_TEXTS.phone` constant rather than duplicated literals.

#### Scenario: Contact links present
- GIVEN the dialog is visible
- WHEN the contact actions are inspected
- THEN a WhatsApp link pointing at `https://wa.me/34607952250` and a `tel:+34607952250` link MUST be present.