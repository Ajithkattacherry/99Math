# Eythen&apos;s Math Quest

A playful, browser-based math practice adventure for young learners, aligned to the
**California Common Core Mathematics** Grades 3–5 and guided by the
**2023 California Mathematics Framework**.

The learner picks a curriculum topic, explores a visual model, solves short
challenges, gets calm feedback and hints, and watches progress persist locally.

## Current status

**Phase 1 — Playable vertical slice (in progress):**

- [x] App shell: Home, Curriculum, Progress, Activity views.
- [x] Versioned local progress persistence (localStorage) with reset.
- [x] Curriculum catalog with Grade 3 topics and explicit "Coming soon" states.

Next: the Grade 3 multiplication activity (arrays & equal groups) is the first
playable challenge loop.

## Why this exists

- Learning should reward persistence, strategy, and understanding — not speed.
- Wrong answers are information, not failure states.
- Practice should be short (5–15 minutes), low-pressure, and repeatable.

## Tech stack

- **TypeScript + React + Vite** (static client-side app).
- No backend, no accounts, no analytics. Progress lives in browser localStorage.
- Deployed as a static site on GitHub Pages (see [Deployment](#deployment)).

## Getting started

```bash
npm install
npm run dev
```

Open the local URL shown by Vite (default <http://localhost:5173>).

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
plan.md            Development plan (phases and exit criteria)
requirements.md   Product requirements (vision, goals, acceptance)
src/
  activities/      Concrete activity implementations (e.g. multiplication)
  data/            Curriculum catalog and topic metadata
  lib/             Progress storage, navigation types, challenge logic
  screens/         Home, Curriculum, Progress, Activity screens
docs/              (planned) Screen sketches and design direction
```

## Roadmap

See [plan.md](./plan.md) for the staged plan and [requirements.md](./requirements.md)
for the product requirements.

### Phase summary

1. **Phase 0** — Repository and design foundation.
2. **Phase 1** — Playable vertical slice: Grade 3 multiplication as arrays/equal groups.
3. **Phase 2** — Shared activity foundation (schema, templates, generators, progress model).
4. **Phase 3** — Core Grade 3 curriculum coverage.
5. **Phase 4** — Grade 4 and Grade 5 expansion.
6. **Phase 5** — Curiosity Lab and polish.

## Deployment (GitHub Pages)

The first release will be a static build published to GitHub Pages.

1. Ensure all routes/assets work under a repository subpath, not only at `/`.
2. Add a production build command and repository documentation for local preview.
3. Configure GitHub Actions to build the static site on pushes to the chosen
   deployment branch and publish the build artifact to GitHub Pages.
4. Set the Pages source to GitHub Actions in repository settings.
5. Verify the deployed URL, asset paths, mobile layout, and local progress behavior.
6. Document how to change the repository name/base path and how to roll back.

Deployment should contain no API keys, analytics IDs, or secrets because the first
release uses no backend service.

## Privacy

No personally identifying information is required. Do not collect analytics or send
student answers to a server in the initial version. Progress is stored in the
browser/device and can be reset from the Progress screen.

## License

TBD — to be chosen at kickoff.
