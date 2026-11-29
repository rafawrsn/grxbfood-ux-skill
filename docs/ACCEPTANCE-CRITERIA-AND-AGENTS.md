# GRABFOOD — ACCEPTANCE CRITERIA & AI AGENT INSTRUCTIONS

**Project:** GrabFood — Improving Post-Checkout Communication and Order Requests  
**Version:** 1.0  
**Status:** Draft

This combined document replaces the separate `ACCEPTANCE-CRITERIA.md` and `AGENTS.md` files to fit the five-file upload limit. It preserves both the testable acceptance criteria and the implementation instructions for the AI coding agent. The acceptance criteria are in Part I; agent instructions are in Part II.

---

# PART I — ACCEPTANCE CRITERIA

# ACCEPTANCE CRITERIA

**Project:** GrabFood --- Improving Post-Checkout Communication and
Order Requests\
**Version:** 1.0\
**Status:** Draft\
**References:** PRD_GrabFood_EN.md v1.0, UX-SPEC.md v1.0,
DESIGN-SYSTEM.md v1.0, INTERACTION-SPEC.md v1.0

------------------------------------------------------------------------

## 1. Purpose

Define testable acceptance criteria for the post-checkout request
prototype.

The prototype is accepted when it: 1. Meets the product requirements in
the PRD. 2. Implements the user journey in UX-SPEC. 3. Follows the
visual rules in DESIGN-SYSTEM. 4. Behaves according to INTERACTION-SPEC.
5. Provides honest, consistent feedback and can be tested.

------------------------------------------------------------------------

## 2. Acceptance Criteria Convention

Each criterion contains: - **ID:** unique identifier. - **Requirement:**
expected behavior. - **Priority:** Must Have, Should Have, or Could
Have. - **Verification:** Manual Test, Automated Test, Visual
Inspection, or Integration Test.

### Priority

  Priority      Meaning
  ------------- -------------------------------------------------------
  Must Have     Required for MVP acceptance
  Should Have   Important improvement, but not blocking the core flow
  Could Have    Optional if time permits

### Verification Methods

-   **Manual Test:** execute the scenario through the UI.
-   **Automated Test:** verify behavior through automated test code.
-   **Visual Inspection:** inspect layout, typography, and responsive
    behavior.
-   **Integration Test:** verify persistence and consistency across
    application areas.

------------------------------------------------------------------------

## 3. Order Overview and Details

### AC-001 --- Display Active Order

**Priority:** Must Have\
**Verification:** Manual Test, Visual Inspection

Given the customer opens the prototype and sample active order data is
available,\
When the active order overview is displayed,\
Then the system must: - Display an active order summary. - Show
restaurant and order context. - Show a sample order status. - Provide an
action to open order details.

### AC-002 --- Open Order Details

**Priority:** Must Have\
**Verification:** Manual Test

Given an active order is displayed,\
When the customer selects the order,\
Then the system displays: - Restaurant and order reference. - Order
status. - Ordered items. - Relevant order information. - Request
eligibility state.

### AC-003 --- Find Submit a Request

**Priority:** Must Have\
**Verification:** Manual Test, Visual Inspection

Given the order is eligible for an additional request,\
When the customer opens order details,\
Then a clearly labeled **Submit a Request** action is visible and easy
to find.

### AC-004 --- Ineligible Order

**Priority:** Must Have\
**Verification:** Manual Test

Given the order is no longer eligible,\
When the customer opens order details or attempts to open the request
form,\
Then: - The request action is disabled or unavailable. - The system
explains why the request cannot be submitted. - The customer cannot
bypass eligibility by opening a stale form or route.

------------------------------------------------------------------------

## 4. Request Form and Validation

### AC-005 --- Open Request Form

**Priority:** Must Have\
**Verification:** Manual Test

Given the order is eligible,\
When the customer selects Submit a Request,\
Then the system opens a request form associated with the correct order
and restaurant.

### AC-006 --- Enter Request

**Priority:** Must Have\
**Verification:** Manual Test

Given the request form is open,\
When the customer enters a request such as "Please make the iced coffee
with less ice,"\
Then the entered text is retained and can be reviewed before submission.

### AC-007 --- Empty Request Validation

**Priority:** Must Have\
**Verification:** Manual Test, Automated Test

Given the request form is empty,\
When the customer selects Continue / Review Request,\
Then: - The system does not proceed to submission. - An understandable
required-field message is displayed. - The user remains on the form.

### AC-008 --- Whitespace-Only Validation

**Priority:** Must Have\
**Verification:** Automated Test

Given the request field contains only spaces or line breaks,\
When the customer attempts to continue,\
Then the system treats the input as empty and displays a validation
message.

### AC-009 --- Preserve Input After Error

**Priority:** Must Have\
**Verification:** Manual Test

Given the customer has entered a valid request,\
When a validation or submission error occurs,\
Then the entered request text remains available for correction or retry.

### AC-010 --- Review Request

**Priority:** Must Have\
**Verification:** Manual Test

Given the customer has entered valid request text,\
When the customer selects Continue,\
Then the system displays a review step containing: - The exact request
text. - The relevant order and restaurant context. - A clear notice that
fulfillment depends on restaurant confirmation. - Actions to edit,
cancel, or confirm and submit.

### AC-011 --- Edit Before Submission

**Priority:** Must Have\
**Verification:** Manual Test

Given the review step is displayed,\
When the customer selects Edit Request,\
Then the request form reopens with the previously entered text
preserved.

### AC-012 --- Cancel Before Submission

**Priority:** Must Have\
**Verification:** Manual Test

Given the review step is displayed,\
When the customer selects Cancel or returns to order details,\
Then no request record is created.

------------------------------------------------------------------------

## 5. Submission

### AC-013 --- Explicit Confirmation Required

**Priority:** Must Have\
**Verification:** Manual Test

Given the customer is on the review step,\
When the customer has not selected Confirm and Submit,\
Then no request is created.

### AC-014 --- Successful Submission

**Priority:** Must Have\
**Verification:** Manual Test, Automated Test

Given the customer confirms a valid request for an eligible order,\
When the submission succeeds,\
Then the system: - Creates one request associated with the order. - Sets
the initial status to **Awaiting Response**. - Displays a success
confirmation. - Shows the submitted request text. - Provides a route to
view request status or return to order details.

### AC-015 --- Prevent Duplicate Submission

**Priority:** Must Have\
**Verification:** Automated Test

Given the customer confirms a request,\
When the customer clicks the submit action repeatedly while processing,\
Then only one request record is created.

### AC-016 --- Submission Failure

**Priority:** Must Have\
**Verification:** Manual Test, Automated Test

Given a submission attempt fails,\
When the system receives or simulates an error,\
Then: - No false success message is displayed. - The request text is
preserved. - A clear error message is shown. - The customer can retry
safely. - Retrying does not create duplicate request records.

### AC-017 --- Submission State Persists

**Priority:** Must Have\
**Verification:** Integration Test

Given a request has been submitted successfully,\
When the customer refreshes the prototype or returns to order details,\
Then the submitted request and its latest status remain available using
the supported prototype persistence mechanism.

------------------------------------------------------------------------

## 6. Request Status

### AC-018 --- Initial Awaiting Response Status

**Priority:** Must Have\
**Verification:** Manual Test, Automated Test

Given a request has been submitted successfully,\
When the submission result or request details are displayed,\
Then the status is **Awaiting Response**, not Accepted.

### AC-019 --- Display Awaiting Response

**Priority:** Must Have\
**Verification:** Manual Test, Visual Inspection

Given the request status is Awaiting Response,\
When the customer views request details,\
Then the system explains that the request has been submitted but no
decision has been recorded.

### AC-020 --- Display Accepted

**Priority:** Must Have\
**Verification:** Manual Test

Given the prototype simulates an Accepted response,\
When the customer views request details,\
Then the system displays **Accepted** and explains that the restaurant
approved the request in this prototype scenario.

### AC-021 --- Display Unable to Fulfill

**Priority:** Must Have\
**Verification:** Manual Test

Given the prototype simulates an Unable to Fulfill response,\
When the customer views request details,\
Then the system: - Displays **Unable to Fulfill**. - Explains that the
restaurant cannot carry out the request. - Shows supported next-step
guidance. - Does not promise a refund, cancellation, or order
modification.

### AC-022 --- Status Consistency

**Priority:** Must Have\
**Verification:** Integration Test

Given a request status changes,\
When the customer views order details, request details, and optional
history,\
Then every view displays the same latest status.

### AC-023 --- Simulated Restaurant Response

**Priority:** Must Have\
**Verification:** Manual Test

Given the prototype is in demonstration mode and the request is Awaiting
Response,\
When the demo operator selects Accepted or Unable to Fulfill,\
Then the request status updates consistently and the UI clearly
identifies this as a simulated response.

------------------------------------------------------------------------

## 7. Time Limit and Business Rules

### AC-024 --- Display Eligibility Information

**Priority:** Should Have\
**Verification:** Manual Test, Visual Inspection

Given the order is eligible,\
When the customer opens order details,\
Then the system displays understandable information that the request is
available only during the eligible processing window.

### AC-025 --- Explain Expired Eligibility

**Priority:** Must Have\
**Verification:** Manual Test

Given the order has passed the prototype's configured eligibility
window,\
When the customer opens order details,\
Then the system disables or hides the request action and explains the
reason.

### AC-026 --- Recheck Eligibility at Submission

**Priority:** Must Have\
**Verification:** Automated Test

Given the request form was opened while eligible but eligibility expires
before final confirmation,\
When the customer selects Confirm and Submit,\
Then the system blocks submission and explains that the order is no
longer eligible.

------------------------------------------------------------------------

## 8. User Experience and Visual Acceptance

### AC-027 --- Consistent Navigation

**Priority:** Must Have\
**Verification:** Manual Test, Visual Inspection

Given the customer is on any prototype page,\
When the customer uses navigation or back actions,\
Then the expected page opens and the customer does not lose saved
request data.

### AC-028 --- Action Feedback

**Priority:** Must Have\
**Verification:** Manual Test

Given the customer performs an important action,\
When the action succeeds or fails,\
Then the system provides clear feedback.

### AC-029 --- Empty State

**Priority:** Should Have\
**Verification:** Manual Test, Visual Inspection

Given there is no active order or no request yet,\
When the relevant page is displayed,\
Then the system shows an informative empty or initial state and does not
show misleading controls.

### AC-030 --- Responsive Layout

**Priority:** Must Have\
**Verification:** Visual Inspection, Manual Test

Given the prototype is opened on desktop, tablet, or mobile,\
When the customer completes the main flow,\
Then: - Content adapts to the viewport. - No disruptive horizontal
overflow occurs. - Buttons and form fields remain usable. - Order and
request information remain readable.

### AC-031 --- Form Error Recovery

**Priority:** Must Have\
**Verification:** Manual Test

Given the customer enters invalid information,\
When an error is displayed,\
Then the customer can correct the request without losing unrelated
input.

### AC-032 --- Status Comprehension

**Priority:** Must Have\
**Verification:** Manual Usability Test

Given the customer views any request status,\
When asked to explain the status,\
Then the customer can distinguish Awaiting Response, Accepted, and
Unable to Fulfill from their text labels and explanations.

------------------------------------------------------------------------

## 9. Design System Acceptance

### AC-033 --- Color Consistency

**Priority:** Must Have\
**Verification:** Visual Inspection

All pages and components use the color tokens defined in
DESIGN-SYSTEM.md.

### AC-034 --- Typography Consistency

**Priority:** Should Have\
**Verification:** Visual Inspection

All pages use consistent typography and heading hierarchy.

### AC-035 --- Component Consistency

**Priority:** Must Have\
**Verification:** Visual Inspection

Buttons, inputs, cards, status badges, dialogs, and feedback components
follow the design system.

### AC-036 --- Status Indicator Accessibility

**Priority:** Must Have\
**Verification:** Visual Inspection, Accessibility Test

Each request status has a readable text label and is not communicated by
color alone.

------------------------------------------------------------------------

## 10. Non-Functional Acceptance

### AC-037 --- Performance

**Priority:** Should Have\
**Verification:** Performance Test

-   Main prototype pages should render within a reasonable time under
    normal test conditions.
-   Main interactions should respond without disruptive delay.
-   Submission must show a loading state while processing.

### AC-038 --- Data Persistence

**Priority:** Must Have\
**Verification:** Integration Test

Given a request has been submitted,\
When the page is refreshed or the customer returns to the order
details,\
Then the request remains available according to the prototype's
configured persistence approach.

### AC-039 --- Accessibility

**Priority:** Should Have\
**Verification:** Accessibility Test, Manual Test

-   Form fields have visible labels.
-   Keyboard focus is visible.
-   Main actions are keyboard accessible.
-   Error messages are understandable.
-   Status is not conveyed through color alone.

### AC-040 --- Privacy

**Priority:** Must Have\
**Verification:** Manual Test, Code Inspection

The prototype does not request or store unnecessary personal, account,
or payment information.

------------------------------------------------------------------------

## 11. Edge Case Acceptance

### AC-041 --- Whitespace Request

**Priority:** Must Have\
**Verification:** Automated Test

Whitespace-only request text is rejected.

### AC-042 --- Rapid Repeated Confirmation

**Priority:** Must Have\
**Verification:** Automated Test

Rapid repeated activation of Confirm and Submit creates no more than one
request.

### AC-043 --- Eligibility Expires During Flow

**Priority:** Must Have\
**Verification:** Automated Test

Eligibility is checked again at final submission and an expired request
is blocked.

### AC-044 --- Refresh After Submission

**Priority:** Must Have\
**Verification:** Integration Test

Refreshing after a successful submission does not reset the request to
an unsubmitted state or create a duplicate.

### AC-045 --- Conflicting Status Update

**Priority:** Should Have\
**Verification:** Automated Test

A simulated response cannot be applied repeatedly in a way that creates
inconsistent request state. Only the defined transitions are allowed.

------------------------------------------------------------------------

## 12. Release Acceptance

The MVP may be considered accepted when: 1. All Must Have criteria have
passed. 2. The complete request flow can be performed from active order
to status view. 3. The initial request status is Awaiting Response. 4.
Accepted and Unable to Fulfill outcomes can be demonstrated through
clearly labeled simulation. 5. Eligibility restrictions are enforced and
explained. 6. No critical bug blocks the main flow. 7. Responsive layout
and design consistency are verified. 8. No unsupported real-world
integration is claimed. 9. Test results are reported honestly.

Should Have and Could Have items that are not implemented must be listed
as outstanding work. Do not claim them as complete.

------------------------------------------------------------------------

## 13. Test Execution Report

Record each criterion using:

  Field           Description
  --------------- ----------------------------------
  Criteria ID     Acceptance criterion identifier
  Test Status     Pass, Fail, Blocked, Not Tested
  Test Evidence   Screenshot, log, or test result
  Bug             Related issue identifier, if any
  Notes           Tester notes

Test status: - **Pass:** verified and meets the criterion. - **Fail:**
tested and does not meet the criterion. - **Blocked:** cannot be tested
due to a dependency. - **Not Tested:** no verification has been
performed.

Never mark a criterion Pass without evidence.

**End of ACCEPTANCE-CRITERIA v1.0**


---

# PART II — AI CODING AGENT INSTRUCTIONS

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
