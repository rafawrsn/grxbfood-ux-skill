# Changelog

All notable changes to the GrabFood Post-Checkout Request UX Prototype
are documented in this file.

Format based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/).

---

## [1.0.0] - 2026-11-29

Initial implementation of the MVP prototype, built from the five project
documents (PRD, UX-SPEC, DESIGN-SYSTEM, INTERACTION-SPEC,
ACCEPTANCE-CRITERIA-AND-AGENTS).

### Added

- **Active Orders page** — sample active order card (restaurant,
  order reference, status, items, placement time) with an action to open
  order details, and an informative empty state.
- **Order Details page** — restaurant context, order reference, order
  status, items, cost summary, delivery address, request eligibility
  information, list of submitted requests with status, and a clearly
  labeled **Submit a Request** action when eligible.
- **Request Form page** — required multiline request message with a
  visible label, helper text, and an example request ("Please make the
  iced coffee with less ice"). Rejects empty and whitespace-only input
  with an inline error while preserving the entered text.
- **Review Request page** — shows the exact request text, order and
  restaurant context, and the notice that fulfillment depends on
  restaurant confirmation. Actions: Confirm and Submit, Edit Request,
  Cancel. No request is created without explicit confirmation.
- **Submission Result page** — success confirmation, submitted request
  text, initial status **Awaiting Response**, explanation that no
  restaurant decision has been recorded, and actions to view request
  status or return to order details.
- **Request Status page** — status badge with text label and icon,
  status-specific explanation, submission time, and next-step guidance
  for the **Unable to Fulfill** state (no refund, cancellation, or order
  changes promised).
- **Prototype demo panel** — clearly labeled simulation area in the
  footer: simulate restaurant **Accepted** / **Unable to Fulfill**
  responses (only while a request is Awaiting Response; single-shot
  transition enforced in the database), force eligibility
  eligible/expired/auto, and reset demo data. The demo panel is
  separated from the customer-facing flow.
- **Eligibility rule** — sample prototype rule (requests allowed up to
  15 minutes after placement while the order is Preparing), explicitly
  documented as not a real GrabFood policy. Re-checked at final
  submission and when the form or review step is open (stale-form
  protection).
- **Data persistence** — requests are stored in the browser's
  localStorage (demo persistence); submitted requests survive page
  refresh and status stays consistent across all pages.
- **Design system implementation** — Inter typography, the documented
  color tokens (primary green, neutrals, semantic and status colors),
  8px spacing, radius and component specs (buttons, cards, status
  badges, alerts, toasts), responsive layout for mobile, tablet, and
  desktop, visible focus states, and reduced-motion support.

### Verified

- Production build and type checking pass.
- End-to-end data flow tested: submit with initial Awaiting Response
  status, single-shot simulated status transition, and persistence
  after refresh.

### Known Limitations

- Visual/manual browser testing and usability testing (AC-030, AC-032)
  still require a human tester in a browser.
- Request History is implemented as a compact list on the order details
  page; a dedicated full history page (FR-10, Could Have) is not built.
- Restaurant responses and order data are simulated samples; no real
  GrabFood, merchant, or delivery integration exists.
- Persistence uses the browser's localStorage: data survives refresh on
  the same browser and device, but is not shared across devices and is
  cleared if the browser's site data is deleted.
