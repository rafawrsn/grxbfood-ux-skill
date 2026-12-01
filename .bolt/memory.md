# Project memory

## Product intent & audience

- GrabFood UX prototype simulating key food-ordering flows
- End-to-end interactive flow: order → submit request → review → order status → simulated restaurant response
- Primary user: a student who needs to demo the prototype to a lecturer/dosen; must run in browser preview and on Vercel deployment

## Brand personality & voice

- Based on GrabFood design system specifications (provided externally)
- Communication with user is in Indonesian (Bahasa Indonesia)

## Visual design & UX direction

- React + TypeScript + Vite + Tailwind CSS stack
- Icons via `lucide-react` only; no extra UI/icon packages
- Import alias `@/` maps to `src/`
- Graceful degradation: when Supabase env vars are missing, show a clear setup-explanation screen instead of a blank page

## Decisions, constraints & rationale

- Supabase used as backend; requires two env vars: `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY`
- `.env` exists locally with Supabase credentials; Vercel deployment requires manual entry of both vars in Project Settings → Environment Variables, then Redeploy
- Rationale for fallback screen: ensures non-blank display on Vercel when env vars absent; keeps Bolt preview fully functional without deployment
- Bolt preview (top-right) is sufficient for live demo to lecturer without Vercel deploy

## Open questions & assumptions

- Supabase schema/tables used by the app not yet documented — needs confirmation
- Whether the user has successfully added env vars to Vercel is unconfirmed
- Full scope of GrabFood screens beyond the core order flow (e.g., restaurant listing, menu detail, payment, rider tracking) not yet clarified