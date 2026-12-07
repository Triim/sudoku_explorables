# Technical foundation

Phase 02A, 2026-12-06. This is a technical review laboratory. Phase 01 remains
a learning/narrative proposal; the bootstrap does not approve its curriculum,
publication language, or artistic treatments.

## Selected tools and boundaries

- React 19 + TypeScript with strict checking and checked indexed access.
  React owns local interaction state; there is no shared state framework.
- Vite 8 builds a static site. Node 24 is the CI baseline (`.nvmrc`); local
  verification also ran with Node 26. Exact package versions are locked.
- ESLint, Vitest, and Playwright check source quality, small mathematical
  invariants, and actual browser behavior respectively.
- Plain responsive CSS, system fonts, semantic HTML controls, and inline SVG.
  The grid uses HTML buttons for keyboard input with SVG box boundaries.
  Its neutral appearance is disposable, not the final design system.
- No router dependency: normal links navigate generated static entry pages.
  `src/experiment-catalog.json` supplies both the index and build-time paths.
  The Vite build emits an index for each experiment and a custom 404 page.
  This supports direct navigation on GitHub Pages without server rewrites.

The runtime dependencies are only React and React DOM. There is no backend,
authentication, database, solver, candidate engine, or generic scene system.
The checked EX-P04 clues are reused exactly; their provenance and independent
solution-count verification remain in [the fixture record](examples/EX-P04_VERIFICATION.md).
The demonstrator reports duplicate digits in shared units, not whether an entry
extends to a solution. Arbitrary user edits are not certified puzzle states.

## Local commands

Run from the Sudoku checkout, independently of Yahtzee:

```sh
nvm use
npm ci
npm run dev
```

Open `http://127.0.0.1:5173/sudoku_explorables/` (use Vite's printed port).
`npm run typecheck`, `npm run lint`, `npm test`, and `npm run build` can run
individually; `npm run check` runs all four. `npm run test:watch` watches units.
After building, `npm run preview` serves `http://127.0.0.1:4173/sudoku_explorables/`.

```sh
npx playwright install chromium
npm run test:browser
PREVIEW_URL=https://triim.github.io/sudoku_explorables/ npm run test:browser
```

`PREVIEW_URL` must include its trailing slash. `ARTIFACT_DIR` optionally selects
the screenshot directory; default is ignored `artifacts/phase02a/`. Local and
live evidence should use separate directories. Browser tests use fresh,
unauthenticated Chromium contexts at 1440×900 and 390×844, collect console/page/
asset failures, check keyboard and button interaction, and capture real PNGs.
They also check that the deployed site does not serve internal source files.
Mobile is viewport/touch emulation, not a physical-device or Safari audit.

## Adding or removing experiments

1. Add `src/experiments/<slug>.tsx`, exporting one default React component.
2. Add its lowercase hyphenated `slug`, `title`, and `description` to
   `src/experiment-catalog.json`. The index, component registry, and static
   direct link `/sudoku_explorables/experiments/<slug>/` follow automatically.
3. Keep experiment-specific state and styles local where possible. Add a
   verified mathematical fixture only when the experiment requires it.
4. Run checks, deploy, inspect the actual desktop/mobile render, and record
   the review evidence below. Remove the catalog entry and component to retire
   an experiment; removed URLs become 404s after the next build.

The eager component import is sufficient for this tiny lab; reconsider lazy
loading when experiments actually make the bundle large. Do not invent a
chapter framework to accommodate hypothetical experiments.

## Deferred choices

CSS transitions and browser animation APIs are sufficient candidates for a
small transition. Motion for React could simplify component transitions;
GSAP could support coordinated timelines. Neither is installed: no current
interaction needs an animation timeline. Choose based on a real experiment,
with interruption, reduced motion, and state continuity evaluated first.

Plain TSX currently keeps a tiny specimen explicit. Markdown suits prose;
MDX would mix prose and components but adds compilation and coupling. Structured
scene data could help repeated editorial patterns but would prematurely freeze
a schema today. None is selected for the eventual longread. Internal Markdown
documents are never imported into the public app.

## Required review evidence from Phase 02 onward

Every substantial visual change needs a working deployed URL, exact Git commit,
desktop and mobile browser screenshots, a short description of what is ready
to review, and known limitations. Test the live URL, not only localhost. Open
the screenshots and inspect legibility, clipping, focus, and content flow;
passing compilation or a screenshot file's existence is not visual review.
GitHub Actions retains screenshots associated with its run/commit. See
[deployment](DEPLOYMENT.md) for privacy, publication, and branch previews.

## Phase 02B additions

Five independent catalog components add bounded editorial, candidate, motion,
spatial and discovery studies. `src/lab/` contains their disposable shared board,
verified specimens, query-choice helper, SVG figures and scoped styles. It is
not a general renderer, solver or scene framework. Candidate calculation only
subtracts placed peers; the bounded MRV audit lives in a test file and is absent
from the browser bundle. No runtime dependency was added.

`e2e/visual-laboratory.spec.ts` exercises every major variant, English/Russian
specimens, filtering invariance, derived values, premise challenges, scrolling,
manual override, mobile expansion, replay/pause/reduced motion and direct URLs.
It captures initial/intermediate/final motion PNGs and a short WebM per viewport.
Set `VISUAL_ARTIFACT_DIR` for these captures (default `artifacts/phase02b`). The
original smoke checks retain `ARTIFACT_DIR`. Use distinct local/live directories.
The workflow already archives all of `artifacts/`; no hosting change is needed.

Permanent live evidence and its source/viewport metadata are under
`docs/reviews/phase02b/`. These repository files are not included in Pages output.
The normal `dist/` publication and source-map restrictions remain unchanged.

## Phase 03 reader slice

The Pages root now loads the integrated longread. The Phase 02B experiment
catalog and direct experiment-page generation are no longer part of the reader
path. Existing experiment components and their checked fixture code remain
development history, not a production solver or scene framework. The longread
uses the local DM Sans and Japanese title-font subset, native scrolling, and
small directly scoped interaction logic. It calculates peer candidates and
single deductions for the examples only.

`e2e/reader.spec.ts` reviews the entire journey at 1440×900 and 390×844,
including the introductory placement, clue removal, candidate witness,
single placements, practice feedback, fonts, and horizontal overflow. It saves
viewport screenshots and 32 frames during a continuous scroll at each size.
See [the Phase 03 review](reviews/PHASE_03.md) for the collected evidence and
its limitations. Phase 04 remains responsible for broader technical foundations.
