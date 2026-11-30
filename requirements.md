# Spider-Man Math Quest — Product Requirements

**Status:** Phases 1 and 2 are implemented. Hero names are optional. Cloud sync
is configured in the deployed build; custom SMTP and two-device verification
remain.
**Audience:** Parent, designer, and implementation team
**Learner:** Grade 3; the profile starts without a name and accepts an optional
hero name.
**Target:** A tablet-first, browser-based math adventure hosted as a static site on
GitHub Pages.

## 1. Product vision

Build a playful Grade 3 math world where the learner travels through
**Spider-Man City**, chooses a district, solves short untimed missions, picks
their own strategy, and explains their thinking. Progress should reward
persistence, strategy, and understanding — not speed or streaks.

Each district states its standards and learning focus. Every mission records
attempts, strategies tried, explanations, and mistakes fixed so a parent can see
where the learner practiced and where another explanation may help. An entered
hero nickname appears in greetings and story problems; blank profiles use neutral
“hero” wording.

## 2. Goals and non-goals

### Goals

- Cover the 2026 North Carolina Grade 3 standards: `3.ANR`, `3.SGMR`, and `3.RD`.
- Teach through concrete → pictorial → abstract representations.
- Let the learner choose a strategy and explain the thinking behind the answer.
- Make multiplication and division especially engaging, then expand to fractions,
  place value, measurement, geometry, and data.
- Work well on a tablet, with phone and desktop as graceful fallbacks.
- Keep content and visuals data-driven so new missions can be added without
  rewriting the game shell.
- Reward effort only: new strategies, explanations, fixed mistakes, and completion.
- Let one parent/guardian account manage separate learner profiles so each child
  has an independent progress history and skill record. Children do not need
  their own email or password.

### Non-goals

- Grades 4–5, enrichment, or a full standards browser in Phase 1.
- Timers, countdowns, speed bonuses, lives, or public rankings.
- Social features, chat, or advertising.
- A replacement for classroom instruction or a formal assessment product.
- Collecting personally identifying information or sending answers to a server.

## 3. Learners and usage

**Primary learner:** A Grade 3 student who benefits from short instructions,
immediate feedback, readable visuals, and low-pressure repetition.

**Parent/guardian:** Reviews practice history and can reset local progress.

**Typical session:** 5–15 minutes. The learner opens the city, picks a district,
completes one or two missions, earns web points, and can stop without losing
progress.

## 4. Curriculum scope

### Phase 1 — Web Warehouse (built)

| Mission | Focus | Standards |
|---|---|---|
| Crate Packing | Multiplication as equal groups | 3.ANR.3 |
| Web Cartridge Arrays | Rows and columns | 3.ANR.3 |
| Split the Supplies | Decompose a factor | 3.ANR.3, 3.ANR.5 |
| Supply Truck Tens | One-digit × multiple of 10 | 3.ANR.3 |
| Rescue Team Share | Division as fair share | 3.ANR.4 |
| Crate Teams | Division as equal groups | 3.ANR.4 |
| Fact Family Web | Multiplication/division connections | 3.ANR.5 |
| Web Fluency | Facts to know by heart | 3.ANR.5 |

### Districts not yet built

| District | Focus | Standards | Phase |
|---|---|---|---|
| Builder's Block | Area and perimeter | 3.SGMR.3 | 3 |
| Clock Tower | Time and measurement | 3.SGMR.2 | 3 |
| Shape Hideout | Geometry | 3.SGMR.1 | 3 |
| Daily Bugle Data Desk | Reasoning with data | 3.RD.1 | 3 |

## 5. Learning loop and interaction requirements

Each mission follows a repeatable loop:

1. **Meet:** Show the objective, standards, available strategies, and the no-timer
   reminder.
2. **Choose:** The learner picks a strategy that makes sense to them.
3. **See:** A visual model adapts to the chosen strategy.
4. **Try:** The learner enters an answer using a numeric keypad-friendly input.
5. **Understand:** Correct answers show a worked example; wrong answers give a calm
   hint and suggest a different strategy.
6. **Explain:** The learner chooses the sentence that matches their thinking.
7. **Celebrate:** Web points are awarded for effort, followed by a summary and a
   related next mission.

### Feedback and help

- Show correctness promptly with calm language.
- Provide a free hint that points to the model and guides the next step.
- Let the learner retry without losing earned progress.
- Clear the strategy choice after a wrong answer so a different strategy can be tried.
- Never use countdowns or speed pressure.

### Rewards and suits

- Award web points only for effort: a new strategy, an explanation, a fixed
  mistake, and mission completion. Replays do not re-award the same points.
- Unlock suits by finishing districts (or a future Saturday challenge), never by
  speed.
- Show locked suits as dark silhouettes with the requirement and a progress bar.
- Let the learner choose any unlocked suit from the hero page.
- Keep the suit art in one slot so flat art can be replaced by a glTF/Three.js
  model without changing unlock logic or layout.
- Respect the character license: models are for private use only unless licensed
  for publication.

## 6. Functional requirements

### P0 — Phase 1 (implemented)

- Spider-Man City map with all seven districts and *Coming soon* states.
- Eight playable Web Warehouse missions.
- Strategy picker with kid-friendly strategy cards.
- Adaptive visual models for groups, arrays, ten-rods, sharing, grouping, and fact
  families.
- Free hints, retry, explanation step, and mission summary.
- Effort-based web points and gadgets.
- Hero page with seven suits that unlock by finishing districts, plus locked
  silhouettes with their requirement and progress. Flat art in Phase 1; a 3D
  viewer follows Phase 3.
- Player-scoped local progress with resume and parent reset.
- Tablet-first responsive layout, keyboard-operable controls, and reduced motion.
- GitHub Pages-compatible static build and documented deployment.

### P1 — Implemented in the current build

- Pizza Plaza has four `3.ANR.7` fraction missions; Number Skyline has four
  missions for place value, addition, subtraction, and estimation.
- Easy, Medium, and Hard tiers keep the same challenge count while increasing
  reasoning complexity, including linked multi-step fraction challenges.
- Parent-controlled progress sync is configured in the deployed build. Custom
  SMTP and a two-device end-to-end check remain.
- Mission activity code loads on demand to reduce the initial JavaScript bundle.

### P1 — Upcoming

- Separate learner profiles under the parent account, each with isolated local
  and cloud progress, mission history, rewards, and skill-level signals.
- Skill-adaptive challenges and review based on the selected child's own practice
  history, without hiding grade-level content or rewarding speed.
- Optional parent view with standards mapping and practice summaries.
- Sound toggle and additional accessibility polish.

### P2 — Later

- Remaining districts: area/perimeter, time/measurement, geometry, and data.
- 3D suit viewer: one glTF model per suit, loaded with Three.js, with drag to spin
  and pinch/scroll to zoom. Locked suits stay dark silhouettes.
- Classroom/team views and family administration beyond individual child profiles.
- A privacy and COPPA-aware review before adding child accounts, classroom
  features, or cloud data beyond the parent-controlled progress sync.
- Weekly Saturday challenge that celebrates effort, not rank.
- Installable PWA and progress export/import as a file.

## 7. Quality, accessibility, and privacy requirements

- **Accessibility:** Target WCAG 2.2 AA. Use semantic headings and buttons, visible
  focus, sufficient contrast, text labels in addition to color, reduced-motion
  support, and screen-reader-friendly status messages.
- **Reading load:** Short sentences, one main instruction per screen, consistent
  vocabulary.
- **Motion:** Animations reinforce the math model, stay brief, and respect
  reduced-motion preferences.
- **Privacy:** Local play requires no email, collects no analytics, and sends no
  answers to a server. Optional cross-device sync uses a parent/guardian account;
  the child does not enter an email or password. Explain which progress data is
  synced and provide a parent reset.
- **Reliability:** The app works without a network connection after static assets load.
- **Performance:** Keep first load light; avoid large third-party runtimes or
  tracking scripts.
- **Content quality:** Every mission identifies its objective and standards, has a
  defined answer rule, and includes tested examples, hints, and a worked example.

## 8. Acceptance criteria

Phase 1 is acceptable when:

- The learner can open the hosted site, see the city map, and launch a Web Warehouse
  mission without creating an account.
- A mission shows a visual model, lets the learner choose a strategy, gives feedback and
  hints, supports retry, and ends with an explanation step and summary.
- Web points are awarded for strategies, explanations, fixed mistakes, and
  completion — never for speed.
- Finishing all Web Warehouse missions unlocks the Black Suit, and the hero page
  lets the learner wear it.
- Refreshing or reopening the site preserves progress, and the parent can reset it.
- On first parent sign-in in the browser that already contains local progress,
  the app preserves and merges that progress into the cloud account; after
  refresh, the saved session restores and sync runs again. The initial sign-in
  must happen in the same browser profile and at the same website origin as the
  existing progress.
- After signing in with the same parent email on another device, both devices
  show the same mission history, points, and suit state, including after refresh.
- The site works at tablet width, supports keyboard use for primary interactions,
  and respects reduced motion.
- A parent can follow the repository instructions to publish the static site on
  GitHub Pages.

### Upcoming family profiles and adaptive challenges

- One parent login can create and select a separate learner profile for each
  child; children do not need separate email addresses or passwords.
- Each child's progress, mission history, rewards, and skill signals stay isolated
  across browsers and devices. Resetting one child's profile does not reset the
  others.
- Migration from the current single-profile model preserves its saved progress
  and assigns it to one selected child profile.
- Challenge recommendations use only the selected child's own practice results
  and skill signals, stay within supported grade-level content, and never use
  timers or speed scoring.

## 9. References

- [North Carolina Department of Public Instruction — Standard Course of Study,
  Mathematics](https://www.dpi.nc.gov/districts-schools/classroom-resources/office-teaching-and-learning/standard-course-study/mathematics)
- 2026 North Carolina K-12 Mathematics Standard Course of Study (Grade 3:
  `3.ANR`, `3.SGMR`, `3.RD`). Confirm exact wording against the adopted crosswalk
  before content is locked.
