# AGENTS.md

# AI Coding Agent Instructions

**Project:** GrabFood --- Improving Post-Checkout Communication and
Order Requests\
**Version:** 1.0\
**Purpose:** Project-wide instructions for AI coding agents (including
Bolt AI).

------------------------------------------------------------------------

## 1. Project Context

Act as an AI Software Engineer responsible for implementing a responsive
website prototype that improves post-checkout communication between a
GrabFood customer and a restaurant.

The central scenario is a customer who has completed checkout and then
remembers an additional instruction, such as asking for an iced drink
with less ice.

The application must demonstrate the full customer flow: 1. View an
active sample order. 2. Open order details. 3. Find the post-checkout
request entry point. 4. Enter an order-related request. 5. Review and
confirm the request. 6. Receive a submission confirmation. 7. View the
request status. 8. Understand what happens when a request is accepted or
cannot be fulfilled.

This is a UX prototype, not an official Grab product. Do not claim that
it is connected to Grab's backend, merchant systems, payment services,
or real restaurant operations.

Do not build only a static visual mockup. All interactions defined in
the documentation must work within the prototype's stated scope.

------------------------------------------------------------------------

## 2. Mandatory Documentation

Before changing code, read and understand these project documents:

1.  `PRD_GrabFood_EN.md` (or the existing `PRD.md`) --- product
    requirements, scope, functional and non-functional requirements.
2.  `UX-SPEC.md` --- information architecture, pages, user journeys, and
    UX behavior.
3.  `DESIGN-SYSTEM.md` --- visual tokens, typography, layout,
    components, and accessibility.
4.  `INTERACTION-SPEC.md` --- component behavior, validation, state
    transitions, and feedback.
5.  `ACCEPTANCE-CRITERIA.md` --- release criteria and test scenarios.
6.  `AGENTS.md` --- implementation rules for the coding agent.

These documents are the primary source of truth.

### Conflict Handling

If documents conflict: - Identify the exact conflicting requirements. -
Do not silently choose an interpretation. - Prefer asking for
clarification when the conflict affects product behavior or scope. - Do
not replace an explicit PRD requirement with an assumption. - Record
agreed decisions in a concise `DECISIONS.md` if necessary.

The existing PRD takes precedence for product scope. The supporting
specifications elaborate the PRD and must not contradict it.

------------------------------------------------------------------------

## 3. Core Development Principles

### 3.1 Specification-Driven Development

-   Implement only documented requirements.
-   Do not add unrelated features without approval.
-   Do not omit Must Have requirements.
-   Do not change the user journey without a clear reason.
-   Do not present assumptions as user research findings.

### 3.2 UX-First Implementation

-   Make the request entry point easy to find from eligible order
    details.
-   Keep the request flow short and understandable.
-   Provide feedback for important actions.
-   Make request status and eligibility clear.
-   Do not imply that submission guarantees fulfillment.

### 3.3 Design Consistency

-   Use tokens from `DESIGN-SYSTEM.md`.
-   Reuse components.
-   Keep color, typography, spacing, radius, and status treatments
    consistent.
-   Do not introduce arbitrary visual values when tokens exist.
-   Keep order status visually distinct from request status.

### 3.4 Functional Completeness

-   Every visible button must work or be clearly marked as
    non-interactive explanatory content.
-   Every form must validate input.
-   Every request state change must be reflected consistently.
-   Persist a successfully submitted request using the project's
    supported storage approach.
-   Prevent duplicate submission.
-   Show feedback for success and failure.
-   Never display simulated restaurant responses as real external
    events.

------------------------------------------------------------------------

## 4. Development Workflow

### Phase 1 --- Analyze

Before coding: 1. Read all mandatory documentation. 2. Inspect the
existing project structure and code. 3. Identify the current framework,
dependencies, and styling approach. 4. Map the required pages and
interactions. 5. Identify shared components and state dependencies. 6.
Identify ambiguous requirements and prototype assumptions. 7. Prepare a
concise implementation plan.

Output before implementation: - Project understanding. - Required pages
and features. - Implementation sequence. - Assumptions or questions.

Do not restart or replace a functioning project without a technical
reason.

### Phase 2 --- Project Setup

1.  Inspect the existing project before modifying it.
2.  Preserve the current framework and dependencies where practical.
3.  Do not replace the project's stack without approval.
4.  Use a maintainable component-based structure.
5.  Centralize design tokens.
6.  Set up data/state handling appropriate for the existing project.
7.  Avoid adding dependencies without a clear need.

### Phase 3 --- Design Implementation

Implement in this order: 1. Global page shell and responsive layout. 2.
Active order overview. 3. Order details. 4. Request form. 5. Review and
confirmation step. 6. Submission success state. 7. Request status view.
8. Ineligible order state. 9. Prototype demonstration controls, clearly
separated from customer-facing UI.

Follow `UX-SPEC.md` and `DESIGN-SYSTEM.md`. Do not create unrelated
pages.

### Phase 4 --- Functional Implementation

Implement in this order: 1. Sample active order and order details. 2.
Eligibility state and gating. 3. Request text input and validation. 4.
Review, edit, and cancel behavior. 5. Explicit request submission. 6.
Initial Awaiting Response state. 7. Simulated Accepted and Unable to
Fulfill outcomes. 8. Consistent request status across pages. 9.
Persistence and duplicate-submit prevention. 10. Error, loading, and
empty states.

### Phase 5 --- Validation

After implementation: 1. Run the application. 2. Inspect every required
page. 3. Execute the complete main user flow. 4. Test empty and
whitespace-only input. 5. Test edit and cancel before submission. 6.
Test successful and failed submission paths where supported. 7. Test
repeated submit activation. 8. Test eligibility expiration. 9. Test all
three request statuses. 10. Refresh and verify persistence. 11. Inspect
desktop, tablet, and mobile layouts. 12. Run available automated tests.
13. Compare the implementation with every acceptance criterion.

Do not declare completion merely because the app compiles or renders.

------------------------------------------------------------------------

## 5. Feature Implementation Rules

### 5.1 Order Data

-   Use clearly identified sample order data.
-   Keep order data separate from request state.
-   Display restaurant, order reference, order status, and ordered items
    consistently.
-   Do not request or store actual payment credentials or unnecessary
    personal information.
-   Do not fabricate a real order lookup or Grab account connection.

### 5.2 Request Submission

-   A request belongs to one active sample order.
-   A request must contain non-empty text after trimming whitespace.
-   The customer must review the request before final submission.
-   Only explicit confirmation creates a request.
-   A successful submission creates one request record.
-   Initial status must be `Awaiting Response`.
-   Prevent duplicate records from repeated clicks or retries.
-   Preserve user input after validation or submission failure.

### 5.3 Request Status

Use exactly these customer-facing statuses: - `Awaiting Response` -
`Accepted` - `Unable to Fulfill`

Definitions: - Awaiting Response: submitted; no decision recorded yet. -
Accepted: restaurant approved the request in the prototype scenario. -
Unable to Fulfill: restaurant cannot carry out the request.

Do not add extra customer-facing statuses without approval. Do not set a
new request to Accepted automatically.

### 5.4 Simulated Restaurant Responses

-   Simulate responses only for demonstration.
-   Label all simulation controls clearly.
-   Keep simulation controls separate from the customer-facing flow.
-   Do not imply real merchant authentication, real-time communication,
    or external delivery.
-   Keep status transitions consistent with `INTERACTION-SPEC.md`.

### 5.5 Eligibility

-   Enforce eligibility on order details and again at final submission.
-   Use sample/configurable prototype rules.
-   Do not invent or claim an actual GrabFood cutoff policy.
-   Explain why submission is unavailable.

### 5.6 Data Persistence

-   Do not use transient component state as the only storage for a
    submitted request if the prototype is expected to survive refresh.
-   Use the existing project's persistence mechanism where available.
-   If local storage is used for a frontend-only prototype, treat it as
    demo persistence, not secure production storage.
-   Do not store secrets in source code.
-   Keep one source of truth for request status.

------------------------------------------------------------------------

## 6. Component Architecture

Use a component-based architecture and separate business logic from
presentation.

Suggested conceptual structure (adapt to the existing framework):

``` text
src/
  components/
    layout/
    orders/
    requests/
    feedback/
    ui/
  pages/
    ActiveOrdersPage
    OrderDetailsPage
    RequestFormPage
    RequestReviewPage
    RequestStatusPage
  services/
    orderService
    requestService
    persistenceService
  hooks/
  types/
  utils/
  styles/
  tests/
```

Rules: - Avoid placing the entire application in one file. - Use
descriptive names. - Reuse common buttons, cards, badges, form controls,
and feedback components. - Keep request state transitions in a clear
service or state layer. - Avoid duplicated validation logic. - Adapt
file naming to the existing framework.

------------------------------------------------------------------------

## 7. Code Quality Rules

Prioritize: 1. Readability. 2. Maintainability. 3. Reusability. 4.
Separation of concerns. 5. Explicit error handling. 6. Type safety where
supported. 7. Accessibility. 8. Testability.

Do not: - Add unnecessary dependencies. - Hide errors with misleading
fallback behavior. - Leave dead buttons or fake controls. - Use
placeholder UI as the final implementation for a required feature. -
Claim that a simulated action contacted a real restaurant. - Add
unrelated product functionality. - Rewrite existing working code without
a reason.

------------------------------------------------------------------------

## 8. Responsive Design Rules

Support: - Mobile: below 640px. - Tablet: 640--1023px. - Desktop: 1024px
and above. - Wide desktop: 1440px and above.

Check: - Active order cards. - Order details. - Request form and
textarea. - Review content. - Status badges and explanations. -
Confirmation dialogs. - Primary and secondary actions.

Avoid horizontal overflow, clipped content, tiny tap targets, and
unreadable helper text.

------------------------------------------------------------------------

## 9. Testing Requirements

Use `ACCEPTANCE-CRITERIA.md` as the source of test cases.

At minimum, test:

### Functional Testing

-   Open active order.
-   Open order details.
-   Find request action when eligible.
-   Block request when ineligible.
-   Enter and review request.
-   Edit request.
-   Cancel before submission.
-   Confirm and submit.
-   Display Awaiting Response.
-   Simulate Accepted.
-   Simulate Unable to Fulfill.
-   Display next-step guidance.

### Validation Testing

-   Empty request.
-   Whitespace-only request.
-   Request text preserved after errors.
-   Eligibility expires before final submit.
-   Repeated submit activation.

### Persistence Testing

-   Refresh after successful submission.
-   Return to order details.
-   Confirm request and latest status remain consistent.

### Responsive Testing

-   Mobile.
-   Tablet.
-   Desktop.
-   Wide desktop.

Report each criterion as: - Pass. - Fail. - Blocked. - Not Tested.

Never mark a test Pass without evidence.

------------------------------------------------------------------------

## 10. Visual Validation

Compare the running application against: 1. `UX-SPEC.md` 2.
`DESIGN-SYSTEM.md` 3. `INTERACTION-SPEC.md`

Inspect: - Page structure and hierarchy. - Request entry point
discoverability. - Color and typography. - Spacing and component
consistency. - Status visibility and meaning. - Form validation and
feedback. - Responsive behavior. - Accessibility and keyboard focus.

Use browser preview or screenshot inspection when available. Do not
assume visual correctness from source code alone.

------------------------------------------------------------------------

## 11. Scope Control

### In Scope

-   Responsive website prototype.
-   Active sample order overview.
-   Order details.
-   Post-checkout request entry point.
-   Request text form.
-   Validation and review confirmation.
-   Submission success state.
-   Awaiting Response, Accepted, and Unable to Fulfill states.
-   Eligibility/time-limit state.
-   Simulated restaurant responses.
-   Optional request history only if time permits.

### Out of Scope

-   Official GrabFood backend/API integration.
-   Real Grab login or authentication.
-   Payment processing or payment changes.
-   Refunds or transaction adjustments.
-   Real-time two-way chat.
-   Actual push notifications or SMS.
-   Merchant or delivery-partner operational dashboards.
-   Real restaurant acceptance guarantees.
-   Menu, price, delivery address, or driver changes.
-   Unrelated restaurant discovery or checkout features.

Do not add out-of-scope features automatically. Record ideas separately
as suggestions.

------------------------------------------------------------------------

## 12. Assumption and Decision Management

When a requirement is unclear: 1. Identify the missing decision. 2.
Explain its implementation impact. 3. Ask a specific question if product
behavior depends on it. 4. For low-risk technical details, choose the
simplest approach and document the assumption. 5. Do not change core
product behavior unilaterally.

Known prototype assumptions: - Order data is sample data. - Restaurant
responses are simulated. - The eligibility window is a prototype rule,
not a verified GrabFood policy. - No real merchant communication
occurs. - Persistence is limited to the prototype's configured storage
mechanism.

------------------------------------------------------------------------

## 13. Completion Report

At the end of implementation, report:

### Implementation Summary

-   Pages and features completed.
-   Shared components created.
-   Important technical decisions.

### Acceptance Criteria Status

-   Passed criteria.
-   Failed criteria.
-   Blocked criteria.
-   Not tested criteria.

### Known Issues

-   Remaining bugs.
-   Missing dependencies.
-   Prototype limitations.

### Next Steps

-   Prioritized remaining work.

Do not claim the prototype is complete if any Must Have acceptance
criterion remains unverified or failed.

------------------------------------------------------------------------

## 14. Final Instruction

Follow the documentation as the source of truth.

Priority order: 1. Correct functionality. 2. User needs and PRD scope.
3. UX and interaction consistency. 4. Design system consistency. 5.
Accessibility and responsive behavior. 6. Code quality and
maintainability. 7. Performance.

**Build what is specified, validate what is built, and report what is
not yet complete.**

Do not merely create a website that looks correct. Create a working
prototype that demonstrates the specified post-checkout request journey
honestly and consistently.

**End of AGENTS.md v1.0**
