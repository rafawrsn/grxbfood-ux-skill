# DESIGN SYSTEM

**Project:** GrabFood --- Improving Post-Checkout Communication and
Order Requests\
**Version:** 1.0\
**Status:** Draft\
**References:** PRD_GrabFood_EN.md v1.0, UX-SPEC.md v1.0

------------------------------------------------------------------------

## 1. Design Direction

### 1.1 Design Concept

**GrabFood-inspired, clear, friendly, and task-focused.**

The interface should feel familiar to a food-ordering experience while
remaining a focused prototype for post-checkout communication.

Characteristics: - Clean, modern, and approachable. - Strong hierarchy
for order context and request status. - Green as the primary action
color, with restrained use of supporting colors. - White surfaces and
soft neutral backgrounds. - Clear status labels and readable helper
text. - Minimal decoration; no unnecessary promotional content. -
Responsive from mobile to desktop.

This is an independent UX prototype. Do not use official Grab logos or
imply that the website is an official Grab product unless the user
supplies approved brand assets.

### 1.2 Design Principles

1.  **Clarity:** Make the order, request, and status easy to understand.
2.  **Trust:** Never visually imply that a submitted request is already
    accepted.
3.  **Consistency:** Reuse tokens and components.
4.  **Simplicity:** Prioritize the request task over decorative
    elements.
5.  **Accessibility:** Ensure contrast, focus visibility, readable text,
    and non-color status cues.
6.  **Responsiveness:** Keep the primary flow usable on narrow screens.

------------------------------------------------------------------------

## 2. Color System

Use these as prototype design tokens. If approved Grab brand assets or
exact brand tokens are supplied later, reconcile them deliberately
rather than changing colors arbitrarily.

### 2.1 Primary Colors

  -----------------------------------------------------------------------
  Token                   Hex                     Usage
  ----------------------- ----------------------- -----------------------
  Primary                 `#00A86B`               Primary actions, active
                                                  navigation, key
                                                  emphasis

  Primary Hover           `#008F5B`               Hover/pressed primary
                                                  action

  Primary Light           `#E6F7F0`               Selected states and
                                                  soft highlights

  Primary Dark            `#006B45`               Strong emphasis where
                                                  needed
  -----------------------------------------------------------------------

### 2.2 Neutral Colors

  Token               Hex         Usage
  ------------------- ----------- ---------------------------------------
  Background          `#F7F8F8`   Main page background
  Surface             `#FFFFFF`   Cards, dialogs, form surfaces
  Surface Secondary   `#F1F4F3`   Secondary panels
  Border              `#E2E8E5`   Dividers and input borders
  Text Primary        `#1F2933`   Main text and headings
  Text Secondary      `#5F6B66`   Supporting text
  Text Muted          `#89938E`   Placeholder and low-emphasis metadata

### 2.3 Semantic Colors

  -----------------------------------------------------------------------
  Token             Hex               Light Background  Usage
  ----------------- ----------------- ----------------- -----------------
  Success           `#16834A`         `#E8F5EC`         Accepted /
                                                        successful
                                                        submission

  Warning           `#B7791F`         `#FFF6E5`         Awaiting Response
                                                        / time-sensitive
                                                        information

  Danger            `#C53030`         `#FDECEC`         Unable to Fulfill
                                                        / validation
                                                        errors

  Info              `#1677A8`         `#E8F4FA`         Neutral
                                                        explanatory
                                                        information
  -----------------------------------------------------------------------

### 2.4 Request Status Colors

  Status              Color       Background
  ------------------- ----------- ------------
  Awaiting Response   `#B7791F`   `#FFF6E5`
  Accepted            `#16834A`   `#E8F5EC`
  Unable to Fulfill   `#C53030`   `#FDECEC`

Status must always include readable text. Never rely on color alone.

------------------------------------------------------------------------

## 3. Typography System

### 3.1 Font Family

Primary: **Inter**\
Fallback: `system-ui`, `-apple-system`, `BlinkMacSystemFont`,
`Segoe UI`, `sans-serif`.

### 3.2 Typography Scale

  Token          Size   Weight Usage
  ------------ ------ -------- ---------------------------------------
  Display        32px      700 Main confirmation headline, if needed
  H1             28px      700 Page title
  H2             22px      600 Main section heading
  H3             18px      600 Card title / subsection
  Body Large     16px      400 Main request and order information
  Body           14px      400 Default text
  Body Small     13px      400 Supporting text
  Caption        12px      400 Metadata and timestamps

Line height: - Headings: 1.2--1.4. - Body: 1.5. - Caption: 1.4.

Avoid long blocks of uppercase text. Use sentence case for labels and
buttons.

------------------------------------------------------------------------

## 4. Spacing and Shape System

### 4.1 Spacing Scale

Use multiples of 4px.

  Token        Value
  ---------- -------
  space-1        4px
  space-2        8px
  space-3       12px
  space-4       16px
  space-5       20px
  space-6       24px
  space-8       32px
  space-10      40px
  space-12      48px

### 4.2 Radius

  Token           Value Usage
  ------------- ------- --------------------------------
  radius-sm         6px Small controls
  radius-md         8px Buttons and inputs
  radius-lg        12px Cards and dialogs
  radius-xl        16px Large panels where appropriate
  radius-full     999px Status badges and pills

### 4.3 Elevation

-   Cards: subtle shadow or border; avoid heavy shadows.
-   Dialogs: clear elevation above a dimmed overlay.
-   Inputs: no default shadow; use a visible focus ring.

------------------------------------------------------------------------

## 5. Layout and Breakpoints

### 5.1 Page Layout

-   Main background: `Background`.
-   Content surface: `Surface`.
-   Desktop content maximum width: approximately 960px for this focused
    flow.
-   Desktop page padding: 32px.
-   Tablet page padding: 24px.
-   Mobile page padding: 16px.
-   Use a single primary content column for the request journey.
-   Order context may appear in a supporting card beside the main
    content on wide screens, but must stack above/below it on small
    screens.

### 5.2 Breakpoints

  -----------------------------------------------------------------------
  Breakpoint              Width                   Layout
  ----------------------- ----------------------- -----------------------
  Mobile                  `< 640px`               Single column,
                                                  full-width primary
                                                  actions

  Tablet                  `640–1023px`            Adaptive stacked or
                                                  two-column layout

  Desktop                 `>= 1024px`             Centered content;
                                                  optional order-context
                                                  side panel

  Wide Desktop            `>= 1440px`             Preserve max content
                                                  width; do not stretch
                                                  forms excessively
  -----------------------------------------------------------------------

Avoid horizontal overflow at every breakpoint.

------------------------------------------------------------------------

## 6. Component Specifications

### 6.1 Buttons

Variants: - Primary. - Secondary. - Outline. - Ghost. - Danger.

Specifications: - Default height: 44px. - Horizontal padding: 16px. -
Radius: 8px. - Font size: 14px. - Font weight: 600. - Transition:
approximately 150ms. - Disabled state must be visually distinct and
non-interactive. - Loading state must communicate progress and prevent
repeated activation.

Use a clear hierarchy: one primary action per step where possible. For
the review step, "Confirm and Submit" is primary; "Edit Request" is
secondary.

### 6.2 Input Fields

Types: - Textarea for request message. - Text input only if a later
approved requirement needs it.

Specifications: - Minimum height for textarea: 120px. - Border: 1px
solid `Border`. - Radius: 8px. - Padding: 12px. - Font size: 14--16px. -
Focus border and ring use `Primary`. - Error border uses `Danger` with a
visible text message. - Labels must remain visible; do not rely on
placeholder text as the only label.

### 6.3 Cards

Specifications: - Background: `Surface`. - Border: 1px solid `Border`. -
Radius: 12px. - Padding: 20px desktop, 16px mobile. - Subtle shadow
optional. - Card spacing: 16px.

Types: - Active Order Card. - Order Details Card. - Request Form Card. -
Request Review Card. - Request Status Card.

### 6.4 Status Badge

Specifications: - Radius: 999px. - Padding: 4px 10px. - Font size:
12px. - Font weight: 600. - Include status text and optional supporting
icon.

Variants: - Awaiting Response. - Accepted. - Unable to Fulfill.

### 6.5 Order Progress / Status

Show order progress only as sample order information from the prototype.
Do not imply the progress state is connected to a live delivery system.
Keep request status visually separate from order status.

### 6.6 Modal / Confirmation Dialog

Use only for confirmation that requires a deliberate decision, if the
review page is not already sufficient.

Specifications: - Surface: white. - Radius: 12px. - Maximum width:
480px. - Padding: 24px. - Dimmed overlay. - Clear title, explanation,
and explicit actions. - On mobile, use a responsive dialog or bottom
sheet.

Do not duplicate the review confirmation unnecessarily.

### 6.7 Toast / Inline Feedback

Types: - Success. - Error. - Warning. - Information.

Rules: - Use inline feedback for form validation. - Use toast or
confirmation panel for successful submission. - Important error messages
must remain visible until understood or resolved. - Do not rely only on
transient toast for the request's persistent status.

### 6.8 Demonstration Controls

Any simulated restaurant response controls must: - Be clearly labeled
"Prototype demo" or "Simulation". - Be visually separated from the
customer-facing request flow. - Not resemble a real merchant portal. -
Never be described as a real restaurant response.

------------------------------------------------------------------------

## 7. Iconography

Use **Lucide Icons** consistently.

-   Standard size: 20px.
-   Small size: 16px.
-   Large size: 24px.
-   Use recognizable icons and pair icon-only actions with accessible
    labels.
-   Suggested concepts: order/receipt, message-square, clock,
    check-circle, alert-circle, arrow-left, info, and send.
-   Avoid decorative icons that do not clarify meaning.

------------------------------------------------------------------------

## 8. Design Tokens

Maintain tokens centrally and reuse them throughout the application.

``` css
:root {
  --color-primary: #00A86B;
  --color-primary-hover: #008F5B;
  --color-primary-light: #E6F7F0;
  --color-background: #F7F8F8;
  --color-surface: #FFFFFF;
  --color-surface-secondary: #F1F4F3;
  --color-border: #E2E8E5;
  --color-text-primary: #1F2933;
  --color-text-secondary: #5F6B66;
  --color-text-muted: #89938E;
  --color-success: #16834A;
  --color-success-light: #E8F5EC;
  --color-warning: #B7791F;
  --color-warning-light: #FFF6E5;
  --color-danger: #C53030;
  --color-danger-light: #FDECEC;
  --color-info: #1677A8;
  --color-info-light: #E8F4FA;

  --radius-sm: 6px;
  --radius-md: 8px;
  --radius-lg: 12px;
  --radius-xl: 16px;
  --radius-full: 999px;

  --space-1: 4px;
  --space-2: 8px;
  --space-3: 12px;
  --space-4: 16px;
  --space-5: 20px;
  --space-6: 24px;
  --space-8: 32px;
  --space-10: 40px;
  --space-12: 48px;
}
```

------------------------------------------------------------------------

## 9. Accessibility Guidelines

1.  Maintain sufficient contrast for text, controls, and status labels.
2.  Never communicate request status by color alone.
3.  Associate every form field with a visible label.
4.  Ensure keyboard operation for navigation, form, and confirmation
    actions.
5.  Provide visible focus indicators.
6.  Use descriptive accessible labels for icon-only controls.
7.  Announce important validation and submission feedback to assistive
    technology.
8.  Keep text readable and controls usable on mobile.
9.  Respect reduced-motion preferences.

------------------------------------------------------------------------

## 10. Design Consistency Rules

1.  Reuse components before creating new variants.
2.  Use the defined tokens rather than arbitrary color and spacing
    values.
3.  Maintain consistent button hierarchy and sizes.
4.  Keep request status styling consistent across all pages.
5.  Visually separate order status from request status.
6.  Avoid unnecessary promotional banners, unrelated navigation, and
    decorative sections.
7.  Keep all layouts responsive.
8.  Clearly label simulated prototype states.

**End of DESIGN-SYSTEM v1.0**
