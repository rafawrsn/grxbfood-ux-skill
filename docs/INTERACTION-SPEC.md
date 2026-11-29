# INTERACTION SPECIFICATION

**Project:** GrabFood --- Improving Post-Checkout Communication and
Order Requests\
**Version:** 1.0\
**Status:** Draft\
**References:** PRD_GrabFood_EN.md v1.0, UX-SPEC.md v1.0,
DESIGN-SYSTEM.md v1.0

------------------------------------------------------------------------

## 1. Interaction Overview

### 1.1 Objective

Define consistent, predictable, and testable behavior for the
post-checkout request flow.

### 1.2 Interaction Principles

1.  **Immediate Feedback:** Every important action receives a visible
    response.
2.  **Predictability:** Controls behave consistently.
3.  **Error Prevention:** Invalid or duplicate submissions are
    prevented.
4.  **User Control:** The customer can edit or cancel before final
    submission.
5.  **State Consistency:** The request status shown across pages must
    match the stored prototype state.
6.  **Persistence:** A successfully submitted request remains available
    when the page is refreshed within the supported prototype storage
    model.
7.  **Honest Communication:** Submitted does not mean accepted.

------------------------------------------------------------------------

## 2. Global Interaction Behavior

### 2.1 Navigation

  -----------------------------------------------------------------------
  Action                              Expected Behavior
  ----------------------------------- -----------------------------------
  Select active order                 Open the order details page

  Select Submit a Request             Open the request form if eligible

  Select Back                         Return to the previous logical step
                                      without submitting

  Select Edit Request                 Return to the form with the
                                      previously entered text

  Select View Request Status          Open request status details

  Select Orders / Home                Return to the active order overview
  -----------------------------------------------------------------------

Rules: - Provide a visible active/current step where useful. -
Navigation must not lead to blank or broken pages. - Preserve entered
request text when navigating back from review. - Do not submit a request
merely because the user navigates away or presses Enter in an unrelated
context.

### 2.2 Loading Behavior

When loading or submitting: - Show a loading indicator where
appropriate. - Disable the action that would start the same operation
again. - Do not show an unconfirmed success state. - If an operation
fails, show a clear error and allow a safe retry. - Preserve the request
text after failure.

### 2.3 Global Error Handling

Use understandable messages, for example: - Empty request: "Please enter
a request before continuing." - Request unavailable: "This order is no
longer eligible for additional requests." - Submission failed: "Your
request could not be submitted. Please try again." - Data loading
failed: "Order details could not be loaded. Please try again."

Do not expose technical stack traces to the customer.

------------------------------------------------------------------------

## 3. Order Eligibility Interaction

### 3.1 Eligible Order

When the active order is eligible: - Display the **Submit a Request**
action. - Display concise information that restaurant confirmation is
required. - Allow the customer to open the request form.

### 3.2 Ineligible Order

When the order is no longer eligible: - Disable or hide the request
action. - Display a clear explanation near the action location. - Do not
allow direct navigation to bypass the eligibility check. - If the user
opens a stale request form after eligibility changes, prevent submission
and explain why.

### 3.3 Eligibility Rule

The PRD states that requests are allowed only while the order remains in
an eligible processing stage, but does not define the exact production
cutoff or mapping of order statuses. Therefore: - Use explicit sample
eligibility data for the prototype. - Keep eligibility logic centralized
and configurable. - Do not claim that the prototype's sample time limit
is an actual GrabFood policy. - Document the chosen demo assumption in
the implementation.

------------------------------------------------------------------------

## 4. Request Form Interaction

### 4.1 Trigger

The customer selects **Submit a Request** from eligible order details.

### 4.2 Flow

1.  Open the request form.
2.  Display the order and restaurant context.
3.  Customer enters the request message.
4.  Customer selects Continue / Review Request.
5.  System validates the input.
6.  If valid, open the review step.
7.  If invalid, show an inline error and retain the entered text.

### 4.3 Field Rules

**Request message** - Required. - Must not be empty or
whitespace-only. - Trim leading and trailing whitespace before saving. -
Support multiline text. - Example: "Please make the iced coffee with
less ice." - The PRD does not define a character limit. Do not silently
invent a restrictive limit; if a technical safety limit is required,
document it as an implementation assumption and provide a clear
counter/validation message.

### 4.4 Form States

  State        Expected Behavior
  ------------ ------------------------------------------------
  Default      Empty text area, visible label and helper text
  Focus        Visible focus indicator
  Invalid      Inline validation message
  Ready        Continue action enabled
  Submitting   Primary action disabled with loading feedback
  Error        Error message shown; input retained
  Success      Review page opens after valid Continue

### 4.5 Duplicate Prevention

-   Continue must not create a request; it only opens the review step.
-   Prevent accidental repeated transitions if the button is clicked
    rapidly.
-   Final submission is handled only by the explicit confirmation
    action.

------------------------------------------------------------------------

## 5. Review and Confirmation Interaction

### 5.1 Review Screen

Display: - Order reference and restaurant. - Exact request message. -
Notice: "Your request is subject to restaurant confirmation and may not
be fulfilled."

### 5.2 Actions

**Edit Request** - Return to the form. - Preserve the message exactly as
entered (except harmless normalization such as trimming only when
saving).

**Cancel** - Return to order details. - Do not create a request.

**Confirm and Submit** - Submit the request once. - Disable the button
while processing. - On success, create one request record with initial
status **Awaiting Response**. - On failure, show an error and allow
retry without creating duplicates.

### 5.3 Confirmation Rule

No request may be created before the customer explicitly confirms on the
review step.

------------------------------------------------------------------------

## 6. Submission Result Interaction

After successful submission: - Show a clear success confirmation. - Show
the submitted request text. - Set status to **Awaiting Response**. -
Explain that no restaurant decision has been recorded yet. - Provide an
action to view request status or return to order details.

Do not show Accepted as the initial status. Do not state that the
restaurant has received/read the request unless the prototype explicitly
models that event; the PRD's submission success means the prototype
accepted the submission.

------------------------------------------------------------------------

## 7. Request Status Interaction

### 7.1 Available Statuses

1.  **Awaiting Response**
2.  **Accepted**
3.  **Unable to Fulfill**

### 7.2 Status Definitions

  -----------------------------------------------------------------------
  Status                  Meaning                 Customer-facing
                                                  explanation
  ----------------------- ----------------------- -----------------------
  Awaiting Response       Request submitted; no   "Your request is
                          decision recorded       awaiting the
                                                  restaurant's response."

  Accepted                Restaurant approved the "The restaurant has
                          request in the          accepted your request."
                          prototype scenario      

  Unable to Fulfill       Restaurant cannot carry "The restaurant is
                          out the request         unable to fulfill this
                                                  request."
  -----------------------------------------------------------------------

### 7.3 Allowed Transitions

-   New submission → Awaiting Response.
-   Awaiting Response → Accepted (simulated restaurant response).
-   Awaiting Response → Unable to Fulfill (simulated restaurant
    response).

The PRD does not define transitions after a final decision. Do not add
arbitrary transitions such as Accepted → Declined or customer editing
after submission.

### 7.4 Prototype Simulation Controls

-   Place demo controls in a clearly marked prototype/demo area.
-   Allow test operator to simulate Accepted or Unable to Fulfill while
    status is Awaiting Response.
-   Update all customer-facing status views immediately.
-   Do not present the controls as real restaurant tools or actual
    merchant integration.
-   If the prototype is not in demo mode, do not expose these controls
    to ordinary customers.

### 7.5 Unable to Fulfill Guidance

Show: - The status and plain-language explanation. - A reminder that the
original order remains subject to its existing order flow. - A supported
next step such as reviewing the order details or contacting the
platform's existing support channel if available in the real product
context.

Do not promise refunds, cancellation, replacement, or automatic order
changes because those are outside PRD scope.

------------------------------------------------------------------------

## 8. Request History Interaction

If the optional history feature is implemented: - Display requests in
chronological order. - Each entry shows request text, submission time,
and status. - History is read-only for the MVP. - Do not add edit/delete
actions unless separately approved.

------------------------------------------------------------------------

## 9. Request Time Limit Interaction

-   Show eligibility information on order details.
-   If eligible, explain that requests are available only during the
    order's eligible processing window.
-   If ineligible, disable/hide submission and show the reason.
-   The exact time window is a prototype assumption and must be clearly
    distinguished from actual GrabFood policy.
-   A time-based eligibility change must be rechecked at final
    submission, not only when the form first opens.

------------------------------------------------------------------------

## 10. Feedback and Edge Cases

### 10.1 Feedback

  Event                         Feedback
  ----------------------------- ---------------------------------------------
  Request text invalid          Inline error near textarea
  Continue succeeds             Review screen displayed
  Customer edits                Form restored with entered text
  Customer cancels              Return to order details; no request created
  Submission succeeds           Success confirmation and Awaiting Response
  Submission fails              Error message; preserve text; allow retry
  Request becomes unavailable   Explain limitation; block submission
  Status changes in demo        Update status label and explanation

### 10.2 Edge Cases

-   Empty string.
-   Whitespace-only message.
-   Double-click on Confirm and Submit.
-   Refresh after successful submission.
-   Back navigation from review.
-   Submission failure.
-   Request action opened from a stale page after eligibility has
    expired.
-   Existing request already submitted for the sample order.
-   Simulated response applied more than once.
-   Status display differs between order details and request details.

### 10.3 Data Consistency

The same request record and status must be reflected in: - Order
details. - Submission result. - Request status details. - Optional
request history.

A single source of truth should drive the displayed request state.

------------------------------------------------------------------------

## 11. Responsive Interaction

### Desktop

-   Keep primary action clearly visible.
-   Review content and order context may be displayed side by side.
-   Confirmation dialog, if used, remains centered.

### Tablet

-   Stack columns when the available width is insufficient.
-   Keep form controls and buttons comfortably usable.

### Mobile

-   Use a single-column form.
-   Use full-width primary action where appropriate.
-   Ensure the textarea is easy to edit.
-   Use responsive dialog/bottom sheet if confirmation dialog is
    necessary.
-   Avoid horizontal overflow.

------------------------------------------------------------------------

## 12. Interaction Completion Rules

An interaction is complete only when: 1. The action has been processed.
2. Data has been updated when required. 3. The visible state reflects
the latest data. 4. The customer receives understandable feedback. 5.
Duplicate actions have been prevented. 6. Errors can be understood and
recovered from. 7. No simulated state is represented as a real external
event.

**End of INTERACTION-SPEC v1.0**
