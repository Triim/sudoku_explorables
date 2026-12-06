# Phase 02B review

Date: 2026-12-06. Scope: a visual laboratory, not complete chapters or a selected
production design. **Completed and browser-verified; awaiting author design review.**

[Public laboratory](https://triim.github.io/sudoku_explorables/) ·
[All direct alternatives and evaluations](../VISUAL_EXPERIMENTS.md) ·
[Desktop/mobile screenshot index](phase02b/README.md) ·
[Mathematical certificates](../examples/PHASE_02B_SPECIMENS.md)

## What is ready to review

- A: three materially different editorial compositions, each with comparable
  English and Russian specimens and a working reveal/restore illustration.
- B: candidate atlas and exclusion ledger on the same checked states; a second
  concrete state reverses attention to a hidden single. Hidden Geometry compares
  the same conditional pattern through cell positions and unit obligations.
- C: three replayable/scrubbable studies — Aperture, Subtraction, Grid to relation
  — with static reduced-motion stages and a reversible fish-premise challenge.
- D: three comparable working essays — inline, selectively pinned, and changing
  scale/position. Pinned uses real native-scroll observation and manual override;
  its mobile miniature can be expanded into the normal reading flow.
- E: a guided exclusion-to-single insight, with free digit inspection, actual
  peer reasons, immediate access to the full proof, undoable placement and reset.

Every major alternative has a direct query URL. Catalog registration generates
static Pages entry points; the original 02A smoke grid is retained. All variants
remain available until author review. No rock-garden motif was imposed.

## Source and deployment association

Implementation checkpoints:

| Commit | Scope |
| --- | --- |
| `663d68d` | Editorial comparisons, candidate grammars, verified fixtures and certificates. |
| `f6e6ced` | Motion, spatial essays, discovery and browser capture suite. |
| `f5b7a4c` | Mathematical labels, mobile review controls and comparative evaluation. |
| `58a8dbac0b8131fac9a5b73c583e9dc773f56cd6` | Final rendered source: selected-cell contrast in Subtraction. |

Permanent screenshot/recording evidence is tied to the final rendered source
above. Its [Actions run](https://github.com/Triim/sudoku_explorables/actions/runs/47662008211)
checks the build, publishes Pages and tests the actual public URL. The completion
checkpoint adds documentation, evidence and a screenshot-framing refinement;
it does not change the rendered experiments. Its own Actions run independently
checks the final repository commit. The live source hash is published at
[review.json](https://triim.github.io/sudoku_explorables/review.json).

Before starting, Phase 02A's successful run and live `d50a236` metadata were
verified. GitHub metadata returned `isPrivate: false`; source visibility remains
public by the author's explicit choice. No repository visibility, connector
access, hosting provider or external project was changed.

## Verification results

| Check | Result and boundary |
| --- | --- |
| TypeScript, ESLint, production build | Passed; no lint warnings. No new runtime dependency. |
| Unit/mathematical tests | 16 passed: seven existing tests plus nine specimen certificates. |
| Original EX-P04 | Unique completion rechecked by exhaustive MRV search; Phase 01 also supplies an independent exact-cover check. |
| Naked/hidden single | Complete independent candidate reconstruction, actual witnesses/row support, satisfiable pre-state, and zero completions when each claimed placement is forbidden. |
| Conditional X-Wing | Both assignments reserve c3/c8; extra r2c7 has countermodels leaving either cover column free. No full-grid embedding is claimed. |
| Live Chromium, 1440×900 / 390×844 | Eight passed against the final rendered source; includes two recording tests and two internal-file checks. Mobile is emulation. |
| Interaction coverage | Direct variants, both scripts, selection/keyboard focus, filter invariance, derived/undo states, broken premise, native/reverse scrolling, hold/follow, mobile expansion, replay/pause/scrub/static reduced motion, explanation/reset. |
| Console/assets/responsiveness | No collected page, console, request or HTTP asset errors; no body horizontal overflow at either target viewport. |
| Publication boundary | Only `dist/`; internal documentation, source, environment, package and Git paths return 404 on Pages. |
| Visual review | Actual live screenshots opened and inspected, plus sampled frames from both live WebM recordings. Composition, contrast, line wrapping, diagram scale and scrolled states were assessed beyond assertions. |

Reproduce the live suite with `PREVIEW_URL`, `EXPECTED_COMMIT`,
`VISUAL_ARTIFACT_DIR` and `ARTIFACT_DIR` as described in TECHNICAL_FOUNDATION.
Local screenshots live in ignored `artifacts/phase02b/`; they are not substituted
for archived deployed evidence.

## Evidence conventions and visual findings

The archive contains **65 PNGs and two WebM recordings** with source/viewport
metadata and a SHA-256 manifest. The [evidence index](phase02b/README.md) links every major desktop/mobile
alternative, all three motion stages, premise challenges, discovery states,
scrolled pinned views, source/viewport JSON records and the short recordings.
Full-page images use 1440×900 and 390×844 viewports but may be taller than those
viewports. Scrolled pinned captures use exact viewport images with the displayed
state held; expanding a full-page screenshot can itself trigger a different
IntersectionObserver state. The expanded mobile capture is framed around its
diagram. This capture behavior is not used as evidence of reader navigation.

Observed refinements made during actual visual review:

- Fixed dark text inherited by the dark Field composition.
- Distinguished derived values from givens in the candidate detail heading.
- Limited witness outlines to actual peers and separated them from derived
  underlines; no irrelevant same-digit cell is presented as a local witness.
- Replaced overlapping initial Aperture digits with one clear question mark.
- Separated the extra-candidate label from the neighbouring corner label.
- Added mobile diagram expansion for the pinned miniature.
- Fixed the selected question mark's contrast in Subtraction, where a general
  SVG text rule overrode its intended light fill.

**Observations:** English/Russian specimens wrap; major controls remain usable;
Ledger is longer than Atlas; mobile pinning occupies meaningful viewport space;
SVG micro-labels and pencil candidates are small. **Judgments:** Measure is the
most balanced explanatory composition; Margin is quieter; Field gives the
strongest tonal change; Subtraction most directly shows attention without a
logical mutation. These judgments are not measured educational outcomes.

## Recommendations and open author decisions

Discuss a bounded exclusion-to-single vertical slice using Measure-like
explanation, the atlas with readable detail, and selective Subtraction. Retain
Margin/Field as competing or complementary registers. Prefer inline reading
with occasional expansive illustrations; let individual passages justify
pinning. The recommendation is not approval and does not start Phase 03.

Author choices remain: preferred editorial register; publication language;
Japanese title/subtitle review and scale; texture strength and eventual fonts;
candidate density and witness marks; motion pace and recurrence; mobile pinning;
which passage and fresh transfer example would be appropriate next.

## Known limits and stop boundary

- Chromium on desktop and a mobile viewport, not a physical-device, Safari,
  Firefox, screen-reader, zoom/reflow or formal accessibility audit.
- A direct Chrome attachment through the desktop computer-use tool was unavailable
  because that tool reported a client network-policy requirement. Real browser
  verification used the repository's Playwright Chromium workflow, with actual
  live screenshots and video frames visually inspected. No headed Chrome review
  is claimed.
- System fonts differ across platforms. CJK pairings and Russian specimen prose
  still need editorial review; this phase does not implement localization.
- Mobile pencil matrices and SVG labels are dense. Readable HTML candidates,
  named causes, full-grid disclosure, static stages and mobile expansion supply
  alternative access; detailed production typography remains open.
- No learner study, independent-transfer result, complete chapter, universal
  scene architecture or full Sudoku engine. The one-digit fish model is an
  explicitly conditional schema, not a real practice puzzle.
- GitHub Pages URLs track main; archived metadata/images identify the reviewed
  rendered source. Evidence is stored in the repository, not published as part
  of the Pages site.
- Yahtzee was not modified; its existing dirty files were preserved. No other
  hosting provider was used. Stop after Phase 02B; await author review and
  explicit authorization before Phase 03.
