# Spider-Man Math Quest

A tablet-first, browser-based Grade 3 math adventure set in **Spider-Man City**.
The learner travels to city districts, solves short untimed missions, chooses
their own strategy, explains their thinking, and earns **web points for effort —
never for speed**.

The curriculum is aligned to the **2026 North Carolina Grade 3 mathematics
standards** (`3.ANR`, `3.SGMR`, `3.RD`).

The optional hero name personalizes greetings and story problems. No name is
pre-filled; enter one from the **Hero** screen whenever you are ready.

## Current status

**Phases 1 and 2 — three districts are playable:**

- [x] Spider-Man City map with all seven districts; Web Warehouse, Pizza Plaza,
  and Number Skyline are open, and four Phase 3 districts are marked *Coming soon*.
- [x] Web Warehouse district with **8 playable missions** covering `3.ANR.3`–`3.ANR.5`:
  equal groups, arrays, decomposing a factor, multiples of ten, fair share,
  grouping, fact families, and fluency.
- [x] Pizza Plaza with four fraction missions and Number Skyline with four
  place-value, addition, subtraction, and estimation missions.
- [x] Easy, Medium, and Hard tiers keep six challenges per mission while
  increasing the reasoning required. Pizza Plaza uses direct reading in Easy,
  complements or unshaded amounts in Medium, and linked multi-step reasoning in
  Hard.
- [x] Strategy picker, visual models, free hints, retry, and an explain-your-thinking step.
- [x] Effort-based web points and gadgets. **No timers or speed races.**
- [x] Hero page with 7 suits that unlock by finishing districts.
- [x] Player-scoped progress saved in `localStorage`, with a parent reset.
- [x] Tablet-first responsive layout with reduced-motion support.

**Cross-device progress sync — configured in the deployed build; verification
pending:** the app has parent-controlled sign-in and account-scoped cloud
progress. Custom SMTP email delivery and a two-device sync check remain. See
[PROJECT_STATUS.md](./PROJECT_STATUS.md) for the handoff status and
[cross-device setup](./docs/cross-device-sync-setup.md) for configuration and
verification steps.
The first sign-in on the original browser imports its saved progress; use the
same browser profile and app address for that initial sync.
Current sync supports one learner profile per parent account. Separate profiles
for multiple children and skill-adaptive challenges are upcoming; each child's
progress and challenge history will remain independent under the parent's login.

Phase 3 adds the remaining districts: area/perimeter, time/measurement, geometry,
and data.

## How a mission works

1. **Choose a strategy** — equal groups, arrays, skip-counting, fact families, and more.
2. **See the model** — the visual changes to match the learner's chosen strategy.
3. **Solve and explain** — enter an answer, then choose the sentence that matches their thinking.
4. **Earn for effort** — new strategies, explanations, fixed mistakes, and mission
   completion all add web points.

Wrong answers are information, not failure. A hint is always free, and a wrong
answer suggests trying a different strategy.

## Hero suits and 3D models

Suits unlock by finishing districts, not by speed or points:

| Suit | Unlocked by |
|---|---|
| Classic Red and Blue | Starting suit |
| Black Suit | Finish Web Warehouse |
| Iron Spider | Finish Pizza Plaza |
| Miles-Style Stealth Suit | Finish Builder's Block |
| Future Foundation White Suit | Finish Number Skyline |
| Golden Hero Suit | Finish every district |
| Weekly Challenge Suit | Complete a Saturday challenge (later phase) |

Locked suits appear as dark silhouettes with their unlock condition and progress.
Phase 1 uses flat art in the same slot a 3D model will occupy. After Phase 3, each
suit can load a **glTF** model with **Three.js** for drag-to-spin and pinch/scroll
zoom, without changing the unlock logic or card layout.

**Licensing:** Spider-Man and related characters are licensed. This project is
for private family use only. Do not publish or sell it unless you have a license
that allows that. Check the license on every model you download.

## Why this exists

- Learning should reward persistence, strategy, and understanding — not speed.
- Concrete → pictorial → abstract: every mission starts with a visual model.
- Practice should be short (5–15 minutes), low-pressure, and repeatable.

## Tech stack

- **TypeScript + React + Vite** (static client-side app).
- Local-first. Without cloud configuration, there are no accounts or network
  calls. Progress lives in browser `localStorage` under
  `eythen-spider-quest:progress:v3` (existing v2 data migrates on load).
- Optional cross-device sync uses Supabase Auth and a private database row per
  browser installation. Only the parent's sign-in email is used for account
  access; the child does not need an email or password. See
  [cross-device sync setup](./docs/cross-device-sync-setup.md).
- Deployed as a static site on GitHub Pages (see [Deployment](#deployment)).

## Getting started

```bash
npm install
npm run dev
```

Open the local URL shown by Vite (default <http://localhost:5173>). For the
intended experience, use a tablet-sized viewport (roughly 768–1024 px wide).

## Build and preview

```bash
npm run build
npm run preview
```

## Quality checks

```bash
npm run lint
npm run build
```

## Project layout

```
plan.md             Development plan (phases and exit criteria)
requirements.md     Product requirements (vision, goals, acceptance)
src/
  activities/       Mission engine (WebWarehouseActivity)
  components/       Visual models, strategy picker, explanation step, answer input
  data/             Standards, districts, and mission catalog
  lib/              Progress storage, challenge generation, strategies, suit unlocks, rewards, navigation
  screens/          City map, district, activity, progress, and profile screens
docs/               Source development plan and design notes
```

## Roadmap

See [plan.md](./plan.md) for the staged plan and [requirements.md](./requirements.md)
for the product requirements.

### Phase summary

1. **Phase 1 — complete** — Spider-Man City + Web Warehouse (multiplication and division).
2. **Phase 2 — complete** — Pizza Plaza (fractions) and Number Skyline (place value, addition/subtraction).
3. **Phase 3 — upcoming** — Builder's Block (area/perimeter), Clock Tower (time/measurement),
   Shape Hideout (geometry), and the Daily Bugle Data Desk.
4. **Later** — Teams, parent approval, COPPA-aware account handling, and a
   Saturday challenge.

Grades 4–5 and the enrichment area are intentionally out of scope for the Grade 3
quest and are hidden until (or unless) they are added later.

## Deployment (GitHub Pages)

The repository includes a GitHub Actions workflow that builds on every push to
`main` and publishes `dist` to GitHub Pages.

1. Ensure all routes/assets work under a repository subpath, not only at `/`.
2. Configure GitHub Actions to build the static site on pushes to the chosen
   deployment branch and publish the build artifact to GitHub Pages.
3. Set the Pages source to GitHub Actions in repository settings.
4. Verify the deployed URL, asset paths, tablet layout, and local progress behavior.
5. Document how to change the repository name/base path and how to roll back.

The static build may include the Supabase project URL and publishable key when
cloud sync is configured. Never add a Supabase secret key or service-role key to
the client build. No analytics are used.

## Privacy

Local play requires no email and sends no answers to a server. If a parent enables
cross-device sync, the parent's sign-in email is handled by Supabase Auth and the
progress snapshot is stored in that parent's account. The app does not send the
learner's answer text. No analytics are collected. Progress can be reset from the
Progress screen; a signed-in reset is synced to the family's other devices.

## License

TBD.
