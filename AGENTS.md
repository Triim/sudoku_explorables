# Project rules

- Sudoku is an independent project with its own Git repository.
- The neighboring `../yahtzee_explorables/` repository is available only as a
  read-only reference. Never modify Yahtzee while working on Sudoku.
- Sudoku must not depend on the presence of the neighboring repository,
  including at runtime or during builds, tests, or development.
- Preserve the distinction between educational content, mathematical logic,
  interactive visualization, and narrative infrastructure.
- Do not prematurely generalize this project into a universal explorable
  explanation framework.
- Do not make major architectural, pedagogical, or artistic decisions without
  recording their rationale in project documentation.
- Treat mathematical correctness and visual quality as equally important.
- Work incrementally through explicitly defined project phases. Complete and
  verify the authorized phase before starting another.

## Current phase

Phases 00A–03 are historical checkpoints. Phase 03R authorizes a creative
reset of the first 3–5 minutes at the Pages root. Assume the reader has never
played Sudoku. Build each relationship through observation and interaction,
allowing time to explore it before introducing the next. Russian is the primary
language for reader content during development. English adaptation is deferred.
Stop for author review before any later phase.

`docs/NARRATIVE_ARCHITECTURE.md` and `docs/chapters/` own the current narrative
proposal; the 00B outline in PROJECT_VISION.md is retained as context. Preserve
chapter/beat/example IDs across revisions. Validate any concrete puzzle state
before use according to EXAMPLE_REQUIREMENTS.md; do not treat a schematic
candidate pattern as a verified real puzzle.

Use `docs/DECISIONS.md` to distinguish confirmed decisions, working assumptions,
provisional curriculum proposals, creative ideas, open questions, and deferred
implementation decisions. Do not promote proposals to requirements without
author approval and recorded rationale. In particular, the rock-garden idea,
chapter sequence, publication language, and final visual identity remain undecided.
The initial React/TypeScript/Vite stack is selected only as the laboratory foundation.

## Frontend and deployment rules

- GitHub Pages is the sole host, through GitHub Actions. The author's deployment
  correction supersedes the obsolete hosting paragraph in the original 02A brief.
- Keep `Triim/sudoku_explorables` public, as explicitly corrected by the author
  on 2026-12-06. This supersedes the original private-repository requirement.
  Do not grant ChatGPT repository access through an app or connector.
- Stable review URL: https://triim.github.io/sudoku_explorables/ . Keep Vite's
  production base `/sudoku_explorables/`; branch previews override it explicitly.
- Publish only built `dist/`. Never publish internal docs, source maps, credentials,
  or the repository checkout. Do not modify external hosting projects or Yahtzee.
- Read docs/TECHNICAL_FOUNDATION.md and docs/DEPLOYMENT.md before frontend work.
  Keep Phase 03R integrated into the reader at the Pages root.
- Run `npm run check`. For substantial visual changes, additionally verify the
  deployed URL with `npm run test:browser`, inspect real 1440×900 and 390×844
  screenshots, and report the exact source commit, review URL, ready-to-review
  behavior, and limitations. A build alone is not visual verification.
- No complete chapters, full solver, final design system, or generic narrative
  infrastructure belongs to 02A. Neutral lab labels do not decide publication language.

## Author requirements for the reader experience

Use approximately 18–22 px for ordinary reading. Small, faded, or low-contrast text is
prohibited everywhere, including controls, captions, navigation, candidates, and mobile.
Give necessary information a comfortable size and full contrast. Remove redundant text.
Use space, alignment, proximity and scale for hierarchy. Enlarge or isolate a
candidate set when the grid becomes dense.

Keep only prose that advances the subject and labels needed to act. Remove
implementation notes, editorial commentary, status labels, slogans, apologies,
redundant prompts and repeated rhetorical contrasts. Put verification outside the work.

Use one primary typeface and at most two ordinary weights, with a compatible Japanese
face and coherent mathematical glyphs. Audit rendered fonts and fallbacks in the browser.

Give each chapter a full viewport containing only its Japanese character or principle name.
Phase 03R opens with 間. Omit numbers, translations, subtitles, captions and eyebrows.
The prose that follows can express the principle through the subject.

Use ordinary language for cells and groups. Where the connection helps, link the
wording to the figure with hover, keyboard focus, and tap. Give related movement
a clear visual cause, preserve native scrolling, and support reduced motion.
