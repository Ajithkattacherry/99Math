# Spider-Man Math Quest — Development Plan

**Purpose:** Turn the Grade 3 development plan into a staged, reviewable
GitHub-hosted application.
**Approach:** Build one complete, polished district first, then expand the city
using the same mission engine and content model.

## Current feature status

Status labels are **Complete**, **Configured**, **Upcoming**, **In progress**,
and **Setup pending**. Complete means the implementation is in the repository
and build/lint checks pass. Configured means the app and public project settings
are in place but an external service or device check remains. Upcoming means the
work has not started; setup pending means code is implemented but external
service setup remains.

| Feature | Status | Current state |
|---|---|---|
| Phase 1: Web Warehouse missions and local progress | **Complete** | Eight missions; progress is saved in this browser. |
| District-based hero suits | **Complete** | Implemented and committed as `d704275`. |
| Generic title and learner-name personalization | **Complete** | The product and browser titles are “Spider-Man Math Quest”; an entered hero name personalizes greetings, district copy, and generated stories. A name-free profile is the default. |
| Hero name defaults and legacy migration | **Complete** | New profiles start without a preset name; the untouched legacy Eythen default migrates to blank while names explicitly saved in the Hero screen are preserved. Blank names use neutral “hero” wording. |
| Beginner, Champion, Legend mission tiers | **Complete** | All 24 playable missions now have six challenges at every level. Beginner is always open; Champion unlocks after Beginner is 6/6, and Legend unlocks after Champion is 6/6. Beginner uses direct one-step work, Champion connects facts or follows a short plan, and Legend combines multiple calculations. Progress is tracked separately by tier; older challenge records stay visible as an earlier set. Future districts receive the same structure as their missions are built. |
| Pizza Plaza tier reasoning progression | **Complete** | Beginner reads a fraction; Champion finds a complement or unshaded amount; Legend combines fraction and multi-step reasoning. Six challenges remain at each tier. Revised challenge IDs keep old changed-prompt completions visible as earlier history instead of marking changed prompts solved. Build and lint pass. |
| First-load mission bundle size | **Complete** | The mission workflow is loaded when a mission opens. Production build has a 488.39 KB initial JavaScript chunk and an 81.92 KB mission chunk, below Vite's 500 KB warning threshold; build and lint pass. |
| Cross-device progress sync | **Configured** | The deployed build includes the Supabase project URL and publishable key; parent email sign-in is available. App integration and first-device local-progress import are implemented for one learner. A two-device verification and multi-kid rollout (separate child profiles) remain. |
| Free sign-in email delivery | **Setup pending** | The app now explains the Supabase email-rate-limit error and the dashboard setting to fix it. Resend SMTP is documented as the free provider option; project setup still requires a verified sending domain and API key in Supabase. Provider credentials stay out of the repository. |
| Separate child profiles | **Upcoming** | Next before multi-kid cloud rollout: one parent sign-in should manage distinct learner profiles with isolated local and cloud progress; the current app supports one learner only. |
| Skill-adaptive challenges | **Upcoming** | After child profiles, use each child's own practice history and skill signals to tailor challenge selection and review. |
| Phase 2: Pizza Plaza and Number Skyline | **Complete** | Pizza Plaza has four `3.ANR.7` missions and Number Skyline has four `3.ANR.1`, `3.ANR.2`, and `3.ANR.6` missions, each with six Beginner, Champion, and Legend challenges. |
| Phase 3 districts and 3D suit viewer | **In progress** | Builder's Block added with 4 missions for `3.SGMR.3`, and Clock Tower added with 4 missions for `3.SGMR.2`. |

See [PROJECT_STATUS.md](./PROJECT_STATUS.md) for a concise model handoff and the
latest verification state.

## 1. Product decisions

- **Product title:** Spider-Man Math Quest; learner-facing text uses the saved
  hero nickname when one is entered and neutral hero wording when it is blank.
- **Learner:** Grade 3. The hero nickname is optional and personalizes greetings
  and story problems without changing the parent account email.
- **Curriculum:** 2026 North Carolina Grade 3 mathematics standards —
  `3.ANR` (Algebraic and Numerical Reasoning), `3.SGMR` (Spatial, Geometric, and
  Measurement Reasoning), and `3.RD` (Reasoning with Data).
- **Scope:** Grade 3 only. Grades 4–5 and enrichment are hidden until a later
  decision; they are not shown as unfinished menus.
- **Device:** Tablet-first. Layouts target roughly 768–1024 px, with phone and
  desktop as graceful fallbacks.
- **Hosting:** GitHub Pages, static client-side application.
- **Progress:** Versioned browser `localStorage` (`eythen-spider-quest:progress:v3`)
  with v2 migration. Local-only play remains available; optional parent sign-in
  syncs the current single learner profile across devices. Separate child
  profiles are upcoming and require a data-model migration.
- **Motivation:** Effort-based web points only. **No timers, countdowns, speed
  bonuses, lives, or public rankings.**
- **Theme:** Spider-Man City is a swappable skin over a generic city-district
  structure, so the licensed character can be replaced without rewriting content.
- **Teaching loop:** concrete → pictorial → abstract, with a strategy choice and a
  short explanation on every challenge.

## 2. Learning loop

Each mission follows the same repeatable loop:

1. **Meet the mission** — objective, standards, strategies available, and the
   reminder that there is no timer.
2. **Choose a strategy** — the learner picks a way of thinking (equal groups,
   arrays, skip-counting, fact family, and so on).
3. **See the model** — the visual model adapts to the chosen strategy.
4. **Solve** — enter an answer with a numeric keypad-friendly input.
5. **Explain** — choose the sentence that matches the thinking used.
6. **Earn** — web points for new strategies, explanations, fixed mistakes, and
   mission completion.
7. **Reflect** — a summary shows challenges solved, strategies tried,
   explanations, mistakes fixed, and points earned.

Wrong answers are information. A hint is always free, and a wrong answer clears
the strategy choice so the learner can try a different approach.

## 3. Technical shape

- **Static stack:** TypeScript + React + Vite, deployed to GitHub Pages.
- **Data-driven content:** Standards, districts, and missions live in typed data
  modules. A mission declares its district, standards, objective, skill, challenge
  count, and available strategies.
- **Seeded challenge generation:** `src/lib/webWarehouse.ts` generates bounded,
  deterministic challenges from a per-round seed. Difficulty tiers keep each
  mission's challenge count constant and change the reasoning required, from
  direct one-step work to multi-step application, within Grade 3 expectations.
- **Strategy cards:** `src/lib/strategies.ts` defines kid-friendly strategy names,
  icons, and short descriptions.
- **Progress service:** `src/lib/progress.ts` owns the versioned v3 schema, v2
  migration, idempotent reward ledger, mission counters, merge behavior, and reset state.
- **Rewards:** `src/lib/rewards.ts` defines web-point values, the suit catalog,
  gadget thresholds, and the flat-art suit slot. `src/lib/suits.ts` owns the
  district-completion unlock rules. Nothing depends on time.
- **Suit art:** `src/components/SuitModel.tsx` renders flat art now and is the
  single place a glTF/Three.js viewer will replace later.
- **Visual layer:** DOM/CSS models (groups, arrays, ten-rods, share piles, fact
  families) with text labels, semantic controls, and reduced-motion support.

Content shape (simplified):

```ts
type Mission = {
  id: string;
  districtId: DistrictId;
  title: string;
  subtitle: string;
  standards: StandardCode[];
  objective: string;
  intro: string;
  skill: SkillId;
  challengeCount: number;
  status: "built" | "coming-soon";
  strategies: StrategyId[];
  icon: string;
};
```

## 4. City districts

| District | Focus | Standards | Phase |
|---|---|---|---|
| Web Warehouse | Multiplication and division | 3.ANR.3–3.ANR.5 | 1 (built) |
| Pizza Plaza | Fractions | 3.ANR.7 | 2 |
| Number Skyline | Place value, addition, subtraction, estimation | 3.ANR.1, 3.ANR.2, 3.ANR.6 | 2 |
| Builder's Block | Area and perimeter | 3.SGMR.3 | 3 (built) |
| Clock Tower | Time and measurement | 3.SGMR.2 | 3 (built) |
| Shape Hideout | Geometry | 3.SGMR.1 | 3 |
| Daily Bugle Data Desk | Reasoning with data | 3.RD.1 | 3 |

## 5. Hero suits

Suits unlock by finishing districts (or a future Saturday challenge), never by
speed or a timer. Locked suits show as dark silhouettes with the requirement and a
progress bar, so there is always a next goal.

| Suit | Unlocked by | Math tie-in |
|---|---|---|
| Classic Red and Blue | Starting suit | Welcome mission |
| Black Suit | Finish Web Warehouse | Multiplication and division |
| Iron Spider | Finish Pizza Plaza | Fractions |
| Miles-Style Stealth Suit | Finish Builder's Block | Area and perimeter |
| Future Foundation White Suit | Finish Number Skyline | Place value |
| Golden Hero Suit | Finish every district | Whole map lit up |
| Weekly Challenge Suit | Complete a Saturday challenge | Rotates each week |

Phase 1 ships the suit page, unlock system, and flat art in a fixed suit slot.
After Phase 3, that slot loads a single **glTF** model per suit with **Three.js**:
drag to spin, pinch or scroll to zoom, and locked suits stay dark silhouettes. The
unlock logic and card layout do not change.

**Licensing:** Spider-Man and related characters are licensed. Models are fine for
Eythen's private use but cannot be shared publicly or sold without a license.
Check the license on every downloaded model.

## 6. Work phases and deliverables

### Phase 1 — Spider-Man City + Web Warehouse

**Deliverables**

- City map with all seven districts and clear *Coming soon* states.
- Eight Web Warehouse missions: equal groups, arrays, decomposing a factor,
  multiples of ten, fair share, grouping, fact families, and fluency.
- Beginner, Champion, and Legend choices for each playable mission. Each tier has the
  same number of challenges; the reasoning progresses from direct one-step work
  to linked facts and multi-step application. Future districts receive the same
  tier structure as their missions are added.
- Strategy picker, adaptive visual models, free hints, retry, and an
  explain-your-thinking step.
- Effort-based web points and gadgets.
- Hero page with seven suits that unlock by finishing districts, shown as locked
  silhouettes with their requirement and progress. Flat art first; the 3D viewer
  arrives after Phase 3.
- Player-scoped progress with resume and parent reset.
- Tablet-first layout, visible focus, and reduced motion.

**Exit condition:** The learner can open the city, complete a full Web Warehouse
mission, explain their thinking, see web points, unlock the Black Suit, and find
the same progress after a reload.

### Cross-device progress sync — Configured; verification pending

**Purpose:** Let the learner continue the same player profile and let a parent review
the same progress from a phone, tablet, or computer.

**Implemented approach:** Supabase Auth email-link sign-in for the parent, with
private per-device progress snapshots under the signed-in family account. The app
keeps a local cache for play and recovery, then syncs the profile, mission
history, points, and suit selection. The existing Progress screen is the
progress view on every device.

**Current limitation and next family step:** The present data model has one
learner profile per parent account. The planned multi-child design keeps one
parent login and gives each child a separate selectable learner profile with
isolated progress. Children will not need separate login credentials. A schema
and local-storage migration must preserve the current profile by assigning it to
one child profile. For a household with multiple children, implement and verify
these profiles before enabling live cloud sync; the current setup is single
learner only.

**Existing progress and refresh behavior:** On the original browser, the first
parent sign-in saves the currently loaded local progress (including legacy v2
progress) to that account and merges it with cloud progress. The session is
restored after refresh and the app syncs again automatically. The first sign-in
must happen in the same browser profile and at the same website origin where the
existing progress is stored; local development and hosted site addresses have
separate browser storage. No manual progress export is needed for this flow.

**Privacy and reliability requirements**

- The parent signs in; the child does not need to enter an email or password.
- Only the signed-in account can read or change its progress record, enforced by
  database row-level security.
- Keep local progress available while offline and restore synced progress after
  sign-in on another device.
- Merge progress from separate devices without losing completed missions or
  awarding the same effort reward twice.
- Preserve progress already saved in the current browser when its parent first
  signs in, then restore the session and sync again after refresh.
- Keep local progress recoverable until its first successful cloud sync; explain
  that browser storage is scoped to the browser profile and website origin.
- Do not put service secrets in the repository. Keep public client configuration
  separate from server-only keys.

**External setup status:** the deployed build now includes the Supabase project
URL and publishable key, so parent email sign-in is available. Still confirm the
allowed redirect URLs, apply the database migration, finish custom SMTP delivery
(to avoid the built-in two-per-hour limit), and check the flow on two devices.
See the [step-by-step setup guide](./docs/cross-device-sync-setup.md).

**Free email sender:** The app does not send authentication email directly;
Supabase Auth sends the link. A free SMTP provider must be configured in the
Supabase dashboard. The current guide uses Resend's free tier, which currently
includes 3,000 emails per month with a 100-per-day limit. Sending to family
addresses requires a verified domain; registering a domain may cost extra. Keep
the Resend API key only in Supabase SMTP settings, never in app code, GitHub, or
a `VITE_` variable. Deploying the app alone does not change the sender.

**Exit condition:** A parent can import the original browser's existing progress
on first sign-in, then sign in on a second device to see the same profile and
mission history. Progress made on either device is recovered after refresh or
offline play without duplicate point awards.

### Phase 2 — Fractions and number sense

**Deliverables**

- Pizza Plaza (`3.ANR.7`): equal parts, unit fractions, number-line placement,
  equivalent fractions, and comparisons. **Complete:** four missions with
  fraction bars, circles, number lines, and a two-box fraction answer.
- Number Skyline (`3.ANR.1`, `3.ANR.2`, `3.ANR.6`): place value to 10,000,
  expanded form, addition/subtraction within 1,000, and estimation. **Complete:**
  four missions with place-value charts, base-ten blocks, expanded-form cards,
  split calculations, rounding lines, and estimate tables.
- Reuse the mission engine and strategy cards; add visual models for fraction
  strips, place-value charts, base-ten blocks, and rounding lines.

**Exit condition:** Both districts have launchable missions that use the same
strategy → model → solve → explain loop.

### Phase 3 — Measurement, geometry, and data

**Deliverables**

- Builder's Block (`3.SGMR.3`): area by tiling, splitting rectangles, perimeter,
  and unknown sides.
- Clock Tower (`3.SGMR.2`): time intervals and customary measurement.
- Shape Hideout (`3.SGMR.1`): lines, angles, and quadrilateral classification.
- Daily Bugle Data Desk (`3.RD.1`): survey, frequency table or scaled graph,
  conclusions, and predictions.

**Exit condition:** Every Grade 3 standard strand has at least one launchable
district, with Web Warehouse remaining the deepest.

### Phase 4 — 3D suit viewer

**Deliverables**

- Add a glTF model per suit and load it in `SuitModel.tsx` with Three.js.
- Drag to spin; pinch or scroll to zoom; keyboard alternatives for both.
- Locked suits render as dark silhouettes using the same model.
- Lazy-load models and show the flat art while a model downloads.

**Exit condition:** The learner can open a suit, spin and zoom the model on a tablet,
and the unlock logic behaves exactly as in Phase 1.

### Later — Family and classroom features

**Deliverables**

- Classroom/team views and additional family administration beyond the planned
  parent-managed child profiles.
- A privacy and COPPA-aware review before adding child accounts, classroom
  features, or cloud data beyond the parent-controlled progress sync.
- A weekly Saturday challenge that celebrates effort, not rank, and unlocks the
  Weekly Challenge Suit.
- Optional read-aloud, sound settings, and progress export/import.

**Exit condition:** Family features remain optional, privacy-reviewed, and do not
change the core no-timer learning loop.

## 7. Content production workflow

For each mission:

1. Anchor it to an exact 2026 NC standard code.
2. State one measurable objective in child-friendly language.
3. Choose the concrete representation that best expresses the concept.
4. Write a worked example, misconception-aware hints, and feedback for likely errors.
5. Define number bounds and a clear answer validator.
6. Review language, number range, accessibility, and whether a child can act
   without adult explanation.
7. Play the mission manually on a tablet-sized viewport before release.

Keep "practice fluency" distinct from a timed speed test. Use accuracy, strategy,
explanation, and persistence as the progress signals.

## 8. Design and interaction guidelines

- Use a consistent layout: goal, model/work area, answer/action area, hint/help,
  and progress indicator.
- Put the math model at the center of the screen; avoid decorative animation that
  competes with it.
- Reveal concepts in steps: equal groups first, then arrays, then a related fact.
- Keep reward animation brief and provide a reduced-motion alternative.
- Avoid failure states, lives, and public rankings. Celebrate a useful strategy and
  recovery after a mistake.
- Use touch-sized targets and keyboard alternatives for all essential actions.
- Let the learner leave a mission and return to the district without losing saved
  progress.

## 9. GitHub Pages deployment plan

1. Ensure all routes/assets work under a repository subpath, not only at `/`.
2. Build with `npm run build` (`tsc -b && vite build`).
3. Configure GitHub Actions to build on pushes to `main` and publish `dist`.
4. Set the Pages source to GitHub Actions in repository settings.
5. Verify the deployed URL, asset paths, tablet layout, and local progress.
6. Document how to change the repository name/base path and how to roll back.

When cloud sync is configured, the static build receives only the Supabase URL
and publishable key. Never ship a Supabase secret/service-role key to the browser.
No analytics are used.

## 10. Risks and mitigations

| Risk | Mitigation |
|---|---|
| Curriculum scope grows before anything is playable | Ship one complete district; mark the rest *Coming soon* |
| Rewards turn into speed pressure | Award only effort signals; never add timers to mastery |
| Abstract or incorrect content progression | Map every mission to a standard; use visual models and review each objective |
| Local progress disappears across browsers/devices | Keep the local cache, merge per-device snapshots after parent sign-in, and verify on two devices |
| Touch or keyboard users cannot complete interactions | Provide tap/keyboard paths, visible focus, semantic controls, and manual review |
| Standards wording changes before adoption | Confirm exact 2026 NC wording against the adopted crosswalk before locking content |
| Licensed character becomes a constraint | Keep the city/theme layer swappable from the content layer |

## 11. Definition of done for a mission

A mission is ready to publish when it has:

- A standard code, district, and a clear learning objective.
- A short introduction and an accurate visual model.
- A meaningful sequence of varied challenges with working validation.
- At least two useful strategy paths and a free hint.
- An explanation step and feedback for common errors.
- Retry and exit behavior, a completion summary, and local progress updates.
- Keyboard and touch paths for every core interaction.
- Reduced-motion behavior and a manual pass at tablet width.

## 12. Immediate next steps

1. Verify Phase 1 on a tablet-sized viewport and fix any layout issues.
2. Confirm the exact 2026 NC standard wording against the adopted crosswalk.
3. Follow [the sync setup guide](./docs/cross-device-sync-setup.md), then verify
   progress on a phone and tablet after the Supabase project is configured.
4. Phase 3 underway — Builder's Block (`3.SGMR.3`) and Clock Tower (`3.SGMR.2`) are built and deployed with 4 missions each. Continue with Shape Hideout (`3.SGMR.1`) and the Daily Bugle Data Desk (`3.RD.1`).
5. Add a small content test harness for generated challenges (bounds and answers).
