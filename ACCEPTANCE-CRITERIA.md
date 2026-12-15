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
