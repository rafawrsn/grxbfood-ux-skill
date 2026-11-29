/*
# Create requests table for the GrabFood post-checkout request prototype

1. New Tables
- `requests`: stores customer requests submitted after checkout for the sample order.
  - `id` (uuid, primary key, auto-generated)
  - `order_id` (text, not null) — reference to the sample order in the prototype (not a FK; order data is sample data in the app)
  - `message` (text, not null) — the trimmed request text entered by the customer
  - `status` (text, not null, default 'awaiting_response') — one of: 'awaiting_response', 'accepted', 'unable_to_fulfill'
  - `created_at` (timestamptz, not null, default now()) — submission time
  - `updated_at` (timestamptz, not null, default now()) — last status change time

2. Security
- Enable RLS on `requests`.
- This prototype has no sign-in (single-tenant, no auth), so policies target `anon, authenticated`.
- SELECT: public read (the prototype shows one shared sample order's requests).
- INSERT: allowed (customer submits a request). Status is defaulted server-side to 'awaiting_response' via column default; the check constraint keeps values valid.
- UPDATE: allowed (prototype demo controls simulate the restaurant response by updating status).
- No DELETE policy: requests are never deleted through the app.

3. Grants
- Grant SELECT, INSERT, UPDATE on `requests` to `anon` and `authenticated` so the Data API can reach the table. RLS still applies.
*/

CREATE TABLE IF NOT EXISTS requests (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  order_id text NOT NULL,
  message text NOT NULL,
  status text NOT NULL DEFAULT 'awaiting_response' CHECK (status IN ('awaiting_response', 'accepted', 'unable_to_fulfill')),
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_requests_order_id ON requests (order_id);

ALTER TABLE requests ENABLE ROW LEVEL SECURITY;

GRANT SELECT, INSERT, UPDATE ON requests TO anon, authenticated;

DROP POLICY IF EXISTS "Prototype can view requests" ON requests;
CREATE POLICY "Prototype can view requests"
ON requests FOR SELECT
TO anon, authenticated
USING (true);

DROP POLICY IF EXISTS "Prototype can submit requests" ON requests;
CREATE POLICY "Prototype can submit requests"
ON requests FOR INSERT
TO anon, authenticated
WITH CHECK (true);

DROP POLICY IF EXISTS "Prototype can update request status" ON requests;
CREATE POLICY "Prototype can update request status"
ON requests FOR UPDATE
TO anon, authenticated
USING (true)
WITH CHECK (status IN ('awaiting_response', 'accepted', 'unable_to_fulfill'));
