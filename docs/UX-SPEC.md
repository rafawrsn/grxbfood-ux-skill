# USER EXPERIENCE SPECIFICATION (UX-SPEC)

**Project:** GrabFood --- Improving Post-Checkout Communication and
Order Requests\
**Version:** 1.0\
**Status:** Draft for MVP / Website Prototype\
**Reference:** PRD_GrabFood_EN.md v1.0

------------------------------------------------------------------------

## 1. UX Overview

### 1.1 UX Objective

Help customers communicate an additional or clarifying instruction to a
restaurant after checkout, while making the submission process,
restaurant response, eligibility window, and next steps understandable.

The prototype must make it easy for a customer to: - Find the request
feature from an active order. - Understand whether the order is still
eligible for a request. - Write an order-related instruction, optionally
referring to a specific item. - Review and confirm the request before
submission. - Know that the request was submitted. - Understand whether
the request is awaiting a response, accepted, or unable to be
fulfilled. - Understand what to do when the restaurant cannot fulfill
the request.

The example scenario throughout this document is: the customer ordered
an iced drink and remembers after checkout to ask for **less ice**.

### 1.2 UX Principles

1.  **Clarity:** Use plain language and make the request action easy to
    find.
2.  **Transparency:** Clearly distinguish request submission from
    restaurant acceptance.
3.  **Context:** Keep the request visibly associated with the active
    order and restaurant.
4.  **Timeliness:** Explain eligibility and why a request is
    unavailable.
5.  **User control:** Let customers review, confirm, or cancel before
    submission.
6.  **Feedback:** Provide visible feedback after every important action.
7.  **Error prevention:** Validate empty input and prevent accidental
    duplicate submissions.
8.  **Accessibility:** Do not communicate status by color alone; provide
    labels and keyboard support.

### 1.3 UX Boundaries

This is a responsive website prototype, not an official GrabFood product
and not connected to Grab systems. Order data and restaurant decisions
are sample/simulated data. Do not imply real restaurant communication,
real-time chat, payment changes, or actual push notifications.

------------------------------------------------------------------------

## 2. User Context

### 2.1 Primary Persona

**Name:** Raka\
**Type:** Composite persona based on the previous Interaction Design
worksheets\
**Role:** GrabFood customer

**Behaviors** - Selects a restaurant and menu items, then completes
checkout and payment. - Waits for the restaurant to prepare the order. -
Sometimes remembers an extra instruction only after checkout.

**Goals** - Have food and drinks prepared according to preferences. -
Communicate an instruction clearly. - Know whether the restaurant has
received and accepted the request. - Understand the next step if the
request cannot be fulfilled.

**Frustrations** - Cannot easily find a way to communicate an additional
request after checkout. - Does not know whether a request has been
received or understood. - May incorrectly assume that submitting a
request guarantees it will be followed.

### 2.2 Stakeholders

-   **Customer:** submits an instruction and checks its status.
-   **Restaurant / Merchant:** reviews and responds to the request;
    represented by simulated outcomes in the prototype.
-   **Delivery Partner:** continues the delivery process based on the
    order; no operational controls are included.
-   **Grab Customer Support:** potential support route when an issue
    remains unresolved; no support dashboard is included.
-   **Product and UX Team:** ensures the flow is clear and consistent.

### 2.3 Main User Scenario

Raka has completed checkout for an order containing an iced coffee.
After payment, Raka remembers that the drink should have less ice. Raka
opens the active order, selects **Submit a Request**, enters "Please
make the iced coffee with less ice," reviews the request, and confirms
submission. The prototype displays **Awaiting Response**. A
demonstration control may simulate the restaurant accepting the request
or being unable to fulfill it.

------------------------------------------------------------------------

## 3. Information Architecture

### 3.1 Sitemap

``` text
GrabFood Post-Checkout Request Prototype
|
+-- Active Orders / Home
|   +-- Active Order Summary
|   +-- Order Details
|       +-- Submit a Request
|           +-- Request Form
|           +-- Review Request
|           +-- Submission Result
|       +-- Request Status / Request Details
|       +-- Request History (optional, Could Have)
|
+-- Demonstration State Controls (prototype only)
    +-- Simulate Accepted
    +-- Simulate Unable to Fulfill
```

### 3.2 Primary Navigation

The MVP is a focused order journey. Keep navigation minimal: - **Orders
/ Active Order:** returns to the active order overview. - **Order
Details:** accessible from the active order summary. - **Back:** returns
to the previous step without silently submitting a request.

Do not add unrelated food discovery, cart, checkout, account, payment,
or merchant dashboard flows.

------------------------------------------------------------------------

## 4. Page Specifications

### PAGE-01: Active Order Overview

**Purpose:** Give the customer a clear entry point to the order that can
receive an additional request.

**Information components** - Page title and concise context. - One
sample active order card. - Restaurant name and order reference (sample
value). - Order status, such as "Preparing". - Short item summary and
order date/time (sample data). - "View Order Details" action.

**User actions** - Open the active order details.

**Expected outcome** - The customer can identify and open the relevant
active order.

**Empty state** - If no active order is available, show an informative
message and do not display a misleading request action. A sample active
order should be present in the default demo state.

### PAGE-02: Order Details

**Purpose:** Show the order context and make the request feature
discoverable.

**Information components** - Restaurant name and sample order
reference. - Order progress/status. - Ordered items, quantities, and
relevant item names. - Order summary using non-sensitive sample
information. - Request eligibility message or time-window information. -
Existing request summary/status, if a request has been submitted. -
Primary **Submit a Request** action when eligible.

**User actions** - Open the request form. - Review an existing
request. - Return to active orders.

**Expected outcome** - Customer understands which order the request
belongs to and whether the feature is available.

**Unavailable state** - When the order is no longer eligible, disable or
hide the request action and explain why in clear language. Do not invent
a real GrabFood cutoff rule; use an explicitly labeled prototype rule or
sample order state.

### PAGE-03: Request Form

**Purpose:** Allow the customer to write an additional order-related
instruction.

**Form fields** - Request message: required multiline text. - Optional
item context: allow the customer to mention an item in the text. Do not
require a separate item selector unless it is needed by the existing PRD
implementation.

**Helper content** - Explain that the request is sent for restaurant
review and is not guaranteed. - Optional example: "Please make the iced
coffee with less ice."

**User actions** - Enter or edit request text. - Continue to review. -
Cancel / go back.

**Expected outcome** - Valid request text is passed to the review step.

### PAGE-04: Review Request

**Purpose:** Prevent mistakes by allowing the customer to verify the
exact instruction before submission.

**Information components** - Order and restaurant context. - Request
text exactly as entered. - Reminder that fulfillment depends on
restaurant confirmation.

**User actions** - Confirm and submit. - Edit request. - Cancel and
return to order details.

**Expected outcome** - Only an explicit confirmation submits the
request.

### PAGE-05: Submission Result

**Purpose:** Confirm that the prototype accepted the submission action.

**Information components** - Clear success message: "Your request has
been submitted." - Request text. - Initial request status: **Awaiting
Response**. - Explanation that the restaurant has not yet recorded a
decision. - Link/action to return to order details or view request
status.

**Expected outcome** - Customer understands the request was submitted,
but not yet accepted.

### PAGE-06: Request Status / Request Details

**Purpose:** Explain the latest request outcome and the next step.

**Information components** - Order and restaurant context. - Submitted
request text. - Status label and explanatory text. - Request submission
time (sample/local display). - Next-step guidance appropriate to the
status.

**Status experiences** - **Awaiting Response:** request submitted; no
decision recorded yet. - **Accepted:** restaurant approved the request
in the prototype scenario. - **Unable to Fulfill:** restaurant cannot
carry out the request; explain this clearly and provide the available
next-step guidance without promising a refund, cancellation, or order
change.

**Prototype-only controls** - Provide clearly labeled demonstration
controls to simulate "Accepted" and "Unable to Fulfill". These controls
are for demonstration/testing and must not look like customer actions or
imply a real merchant system.

### PAGE-07: Request History (Could Have)

If implemented, show previous request entries associated with the
current sample order. This is optional and must not delay the core MVP
flow.

------------------------------------------------------------------------

## 5. User Flows

### 5.1 Submit a Request

``` text
Active Order Overview
        |
        v
Open Order Details
        |
        v
Is order eligible?
   |             |
  Yes            No
   |             |
   v             v
Submit a       Explain why
Request        request is unavailable
   |
   v
Enter request text
   |
   v
Validate input
   |             |
 Invalid        Valid
   |             |
Show error       v
and retain     Review Request
input             |
                  v
           Confirm submission?
             |          |
            Edit/Cancel Confirm
             |          |
             v          v
          Form/Details  Submit once
                         |
                         v
                  Success confirmation
                         |
                         v
                  Awaiting Response
                         |
             +-----------+-----------+
             |                       |
             v                       v
          Accepted             Unable to Fulfill
```

### 5.2 Review or Edit Before Submission

``` text
Review Request
   |          |
  Edit      Confirm
   |          |
   v          v
Request Form  Submit
```

### 5.3 View Request Outcome

``` text
Order Details
     |
     v
Request Status
     |
     +--> Awaiting Response
     |
     +--> Accepted
     |
     +--> Unable to Fulfill
              |
              v
       Explanation and next-step guidance
```

------------------------------------------------------------------------

## 6. Responsive Experience

### Desktop (1024px and above)

-   Use a centered content area with clear order and request hierarchy.
-   Keep order context visible near the request form/review.
-   Avoid excessive empty space or oversized marketing sections.

### Tablet (640--1023px)

-   Reduce horizontal padding and stack content when needed.
-   Keep primary and secondary actions clearly separated.
-   Ensure request text and status remain readable.

### Mobile (below 640px)

-   Use a single-column layout.
-   Make primary actions easy to reach and full-width where appropriate.
-   Stack order information and request content vertically.
-   Prevent horizontal scrolling.
-   Keep status explanations and helper text readable.

------------------------------------------------------------------------

## 7. Empty, Loading, and Error Experiences

-   **No active order:** explain that there is no active sample order to
    display.
-   **No request yet:** show a clear prompt to submit a request if
    eligible.
-   **Request form empty:** show an inline required-field message.
-   **Submission in progress:** disable the submit action and show a
    loading state.
-   **Submission failure:** show a clear error and preserve the entered
    text.
-   **Request unavailable:** explain the eligibility limitation and do
    not show an active submit control.
-   **Unable to Fulfill:** explain that the restaurant cannot fulfill
    the request and show only supported next steps.

------------------------------------------------------------------------

## 8. UX Error Prevention

1.  Validate that request text is not empty or whitespace-only.
2.  Keep the entered text if validation or submission fails.
3.  Require an explicit review/confirmation step.
4.  Prevent repeated submissions while a submission is in progress.
5.  Make the initial state **Awaiting Response**, not Accepted.
6.  Explain that restaurant fulfillment is not guaranteed.
7.  Explain why the request action is unavailable after the eligibility
    window.
8.  Do not imply that the prototype has contacted a real restaurant.

------------------------------------------------------------------------

## 9. UX Constraints

-   Follow PRD scope and terminology.
-   Do not add real login, payment, refunds, live chat, push
    notifications, merchant dashboards, or Grab API integration.
-   Use sample data and clearly identify simulated restaurant responses.
-   Keep the central task focused on a post-checkout order request.

**End of UX-SPEC v1.0**
