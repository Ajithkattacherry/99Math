# Eythen's Math Quest — Product Requirements

**Status:** Draft for project kickoff  
**Audience:** Parent, designer, and implementation team  
**Initial learner:** Eythen, currently in Grade 3  
**Target:** A browser-based, child-friendly math practice game that can be hosted as a static site on GitHub Pages.

## 1. Product vision

Build a playful math world where Eythen chooses a curriculum topic, explores a visual model, solves meaningful challenges, and sees progress over time. The experience should reward persistence, strategy, and understanding—not just speed or streaks.

The curriculum menu is the product's backbone: each entry states its grade and topic, launches a focused interactive activity, and records mastery separately. A parent should be able to see what Eythen has practiced and where he may need another explanation.

## 2. Goals and non-goals

### Goals

- Cover California Common Core math expectations for Grades 3, 4, and 5.
- Start at Eythen's current level while allowing him to explore easier review or later-grade material.
- Teach through concrete visuals, guided hints, practice, and short game loops.
- Make multiplication and division especially engaging, with geometry and all other grade domains represented.
- Work well on a laptop, tablet, or phone with no account or server required for the first version.
- Keep the curriculum and problem content structured so new lessons can be added without rewriting the game shell.
- Offer a limited optional enrichment area for algebraic patterns and later mathematics, clearly labeled as beyond Grades 3–5.

### Non-goals for the first release

- A replacement for classroom instruction, a complete textbook, or a formal assessment product.
- Accounts, cloud sync, social features, public leaderboards, chat, or advertising.
- Formal algebra, polynomial theorems, or proofs as Grade 3–5 curriculum objectives.
- A large open world before the core curriculum activities are usable.

## 3. Learners and usage

**Primary learner:** An elementary student who benefits from short, clear instructions, immediate feedback, readable visuals, and low-pressure repetition.

**Parent/guardian:** Selects or recommends a grade/topic, checks practice history, and can reset local progress.

**Typical session:** 5–15 minutes. Eythen chooses a topic, completes a short activity set, gets a concept explanation when needed, and earns a small cosmetic or map reward. A session can stop without losing locally saved progress.

## 4. Curriculum menu and scope

The curriculum follows California's adopted Mathematics standards (CA CCSSM) and uses the 2023 California Mathematics Framework for instructional emphasis. Standard identifiers below are representative anchors, not an exhaustive standards crosswalk. Lessons should support the Standards for Mathematical Practice: explain reasoning, use models, look for structure, and persevere.

### Grade 3 — Build multiplication, division, and fraction sense

| Menu section | Content | Interactive activity ideas |
|---|---|---|
| Multiplication & division (3.OA) | Equal groups, arrays, multiplication/division meanings, fact fluency within 100, unknown factors, two-step problems | Build an array of tiles; share objects among creatures; use fact-family portals; solve a two-step delivery route |
| Place value & operations (3.NBT) | Round; add and subtract within 1,000; multiply one-digit numbers by multiples of 10 | Bundle base-ten blocks; estimate then operate; repair a number machine |
| Fractions (3.NF) | Unit fractions, fraction size, number-line placement, equivalent fractions in simple cases | Split a pizza or path; place fraction flags on a number line; compare visual strips |
| Measurement & data (3.MD) | Time to the nearest minute, elapsed time, mass/volume, scaled graphs, area, perimeter | Plan a timed trip; measure potion ingredients; uncover area using tiles; design a fenced garden |
| Geometry (3.G) | Classify shapes by attributes; partition shapes into equal areas and name unit fractions | Sort shape cards; rotate and classify polygons; partition a shape into equal regions |

### Grade 4 — Extend operations, fractions, and geometric reasoning

| Menu section | Content | Interactive activity ideas |
|---|---|---|
| Multiplication & division (4.OA) | Multi-step word problems; factors and multiples; patterns; multiplicative comparisons | Tune a factory using factor pairs; follow a pattern map; compare quantities in a story |
| Place value & operations (4.NBT) | Multi-digit whole-number operations; place-value reasoning; rounding | Assemble place-value blocks; estimate before computing; choose and explain a strategy |
| Fractions & decimals (4.NF) | Equivalent fractions; compare; add/subtract like denominators; fraction-by-whole-number; decimal notation for tenths/hundredths | Combine measuring cups; compare fraction trails; run a decimal market |
| Measurement & data (4.MD) | Unit conversions in context; measurement word problems; line plots with fractions; area/perimeter | Convert a travel route; investigate a data plot; design rooms with a fixed perimeter |
| Geometry (4.G) | Lines, rays, angles; angle measurement; classify figures by lines and angles | Build with virtual protractor; rotate a robot arm to target an angle; sort quadrilaterals by properties |

### Grade 5 — Connect operations, fractions, volume, and the coordinate plane

| Menu section | Content | Interactive activity ideas |
|---|---|---|
| Operations & patterns (5.OA) | Parentheses and order in expressions; numerical patterns and coordinate pairs generated from rules | Program a pattern creature; compare expression machines; plot rule-generated points |
| Place value & decimals (5.NBT) | Powers of ten; decimals to thousandths; multi-digit whole-number and decimal operations | Navigate a base-ten zoom lens; estimate then calculate in a shop or workshop |
| Fractions (5.NF) | Add/subtract unlike denominators; multiply/divide fractions in grade-appropriate contexts; interpret fraction division | Merge fraction recipes; scale a design; model how many groups fit using pictures and number lines |
| Measurement & data (5.MD) | Unit conversion; volume concepts and formulas; line plots with fractional measures | Fill and compare virtual containers; design a tank; analyze measurement data |
| Geometry (5.G) | Coordinate plane in first quadrant; classify two-dimensional figures by properties | Navigate a grid map; plot treasure points; build a shape family tree |

### Optional enrichment — Beyond Grades 3–5

A clearly separated “Curiosity Lab” can preview variables, growing patterns, and simple expressions (for example, `3 × n` as three equal groups of an unknown size). It must be labeled **enrichment**, use visual models, and avoid implying that polynomial theorems are part of California Grade 3–5 standards. Formal polynomial identities and theorems belong to later mathematics and should only be added as an age-appropriate extension after the core experience is established.

## 5. Learning loop and interaction requirements

Each topic should support a repeatable loop:

1. **Choose:** Curriculum menu shows grade, topic, a one-sentence goal, and progress state.
2. **See:** A short visual introduction models the idea with manipulable objects or a diagram.
3. **Try:** Eythen solves a problem by clicking, dragging, drawing, selecting, or entering a number as appropriate.
4. **Understand:** Feedback says what worked or gives a useful next hint; wrong answers are treated as information, not failure.
5. **Practice:** A brief set varies numbers, representations, and context while staying within the topic's intended difficulty.
6. **Celebrate:** Award stars, map progress, or cosmetic items for completion, persistence, and explanation—not speed alone.
7. **Reflect:** Show a simple completion summary and suggest a related next topic or a replay.

### Feedback and help

- Show correctness promptly, with calm language and an explanation or visual correction.
- Provide staged hints: point to a model, ask a guiding question, then show a worked example.
- Let a learner retry without losing earned progress.
- Accept equivalent valid solution paths where feasible; do not require a single written algorithm when the objective is conceptual.
- Avoid countdowns by default. If a timed challenge is added, make it optional and separate from mastery.

## 6. Functional requirements

### P0 — Required for first usable release

- Landing screen with **Continue**, **Curriculum**, and **Progress** entry points.
- Curriculum browser organized by Grade 3, Grade 4, Grade 5, and optional Enrichment; domains/topics can expand to individual activities.
- At least one complete interactive activity in each of these launch topics: multiplication, division, fractions, geometry, measurement, and place value/operations.
- Activity format supports instructions, visual model, generated or curated questions, answer checking, hints, retry, and end-of-round summary.
- Local progress persistence: completed topics, best/current mastery estimate, attempts, hints used, and last played timestamp.
- Parent-accessible reset of local progress, with confirmation.
- Responsive layout and keyboard-operable controls.
- GitHub Pages-compatible static build and documented deployment steps.

### P1 — Next release

- Complete the Grade 3 topic set and initial Grade 4/5 topic coverage.
- Adaptive review that recommends a small set of previously missed concepts without hiding the curriculum menu.
- More activity templates: arrays, number lines, shape sorting, angle construction, coordinate plotting, and area/volume models.
- Optional parent view with standards/topic mapping and practice summaries.
- Reduced-motion option, sound toggle, and additional accessibility polish.

### P2 — Later

- Curiosity Lab algebra previews.
- Installable progressive web app and offline asset caching.
- Export/import progress for moving devices, with a simple file rather than an account service.
- More narrative, map areas, avatars, and cosmetic unlocks.

## 7. Quality, accessibility, and privacy requirements

- **Accessibility:** Meet WCAG 2.2 AA as a target; use semantic headings and buttons, visible focus, sufficient contrast, text labels in addition to color, reduced-motion support, and screen-reader-friendly status messages. Drag interactions need a keyboard or tap alternative.
- **Reading load:** Short sentences, one main instruction per screen, consistent vocabulary, optional read-aloud support as a later enhancement.
- **Motion:** Animations should reinforce the math model, be brief, and respect reduced-motion preferences.
- **Privacy:** No personally identifying information is required. Do not collect analytics or send student answers to a server in the initial version. Explain that progress is stored in that browser/device and can be reset.
- **Reliability:** The core game must work without a network connection after the static assets load, except for initial hosting access.
- **Performance:** Keep first load light and avoid large third-party runtimes or tracking scripts.
- **Content quality:** Every activity identifies its objective and grade/domain, has a defined correct-answer rule, and includes tested examples and at least one hint/explanation.

## 8. Acceptance criteria

The first usable release is acceptable when:

- Eythen can open the hosted site, choose a grade/topic, and launch each P0 topic activity without creating an account.
- Each P0 activity demonstrates the math with a visual or manipulable model, gives feedback and hints, supports retry, and ends with a summary.
- Refreshing or reopening the site preserves local progress, and the parent can reset it.
- Curriculum entries clearly distinguish Grade 3–5 standards-aligned topics from enrichment.
- The site works at phone and desktop widths, supports keyboard use for primary interactions, and respects reduced motion.
- A parent can follow the repository instructions to publish the static site on GitHub Pages.

## 9. Curriculum references

- [California Common Core State Standards: Mathematics (CA CCSSM)](https://www.cde.ca.gov/be/st/ss/documents/ccssmathstandardaug2013.pdf) — adopted by California and organized by grade and domain.
- [2023 California Mathematics Framework, Chapter 3: Number Sense](https://www.cde.ca.gov/CI/ma/cf/documents/mathframeworkch3.pdf) — adopted November 2023; discusses learning progressions, games, number sense, and flexible/accurate fluency.
- [California Mathematics Framework portal and FAQs](https://www.cde.ca.gov/ci/ma/cf/mathfwfaqs.asp).
