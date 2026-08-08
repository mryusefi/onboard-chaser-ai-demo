# Onboard Chaser AI — Interactive Prototype

A high-fidelity, frontend-only prototype for **Onboard Chaser AI** — a tool that
stops HR teams from having to chase new hires for onboarding documents.

This is a demo prototype for customer-discovery calls. There is no backend:
everything runs on mock data held in React state for the length of the
browser session.

## Running it

```bash
npm install
npm run dev
```

Then open the URL Vite prints (usually `http://localhost:5173`).

## What's inside

- **HR app** — `/dashboard`, `/onboardings`, `/onboardings/:id`,
  `/create-onboarding`, `/reminders`
- **Candidate portal** — `/candidate/:candidateId` (try `/candidate/sara`)

Both experiences share the same in-memory data store
(`src/context/OnboardingContext.jsx`), so an upload in the candidate portal is
reflected immediately back on the HR dashboard.

## Running the demo script

The prototype is built around one scenario, using the candidate **Sara
Ahmadi**, who starts at 75% (missing her Employment Contract):

1. Open `/dashboard` — Sara shows 75%, "Needs attention."
2. Click into Sara's row.
3. Her Employment Contract is missing — click **Send reminder** → confirm.
4. Click **Open portal** (top right) to switch into her candidate view.
5. Upload the Employment Contract (click the upload box, or drag a file
   onto it) — watch the upload progress and success state.
6. Progress jumps to 100% and the page shows "You're all set!"
7. Click **HR view** (top right of the candidate portal) to return.
8. Sara now shows 100% / Complete everywhere.

### Resetting between takes

Every HR page has a **Reset demo** button at the bottom of the left sidebar
(inside the dashed "Demo mode" box). It snaps all candidates back to their
starting state so you can re-record the flow as many times as you like.

## Project structure

```
src/
  components/     Reusable UI: Sidebar, Topbar, CandidateTable, DocumentRow,
                   ChaseTrail, and a ui/ folder with Button, Card, Badge,
                   ProgressBar, Modal, FileUpload
  context/         OnboardingContext (shared mock data + actions), ToastContext
  data/            mockData.js — the single source of truth for candidates
  layouts/         HRLayout (with sidebar), CandidateLayout (no sidebar)
  pages/           Dashboard, Onboardings, CandidateDetail, CreateOnboarding,
                   Reminders, CandidatePortal
  utils/           formatting helpers
```

## Notes for the founder

- Nothing here talks to a real server — uploads, emails, and reminders are
  all simulated in the UI.
- The candidate IDs are simple slugs (`sara`, `ali`, `reza`, `nika`) so you
  can jump straight to any candidate's portal by URL.
- Add more mock candidates in `src/data/mockData.js` if you want a fuller
  pipeline for a specific customer conversation.

---
Git push verification - Sat, Aug  8, 2026  4:31:05 PM
