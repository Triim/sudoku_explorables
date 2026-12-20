# Decisions and unresolved choices

Purpose: be the authoritative record of decision status. Updated 2026-12-05
through Phase 02A (2026-12-06). “Confirmed” means explicitly established in the author’s
phase briefs, not that every elaboration in these documents has
received separate approval.

## Status rules

Keep these categories distinct: confirmed project-level decisions; working
assumptions; provisional narrative and curriculum proposals; creative ideas;
open questions; deferred implementation decisions. Repetition in a document
or successful experimentation does not promote an item into a requirement.
Record author approval and rationale before changing its status.

## Confirmed project-level decisions

| ID | Decision and authority | Rationale from the brief |
| --- | --- | --- |
| D01 | Independent Sudoku repository; Yahtzee is optional, read-only reference. Phase 00A. | Preserve project autonomy and learn from earlier work without inheriting its implementation. |
| D02 | An authorial educational interactive longread, centered on developing perception and welcoming readers without prior Sudoku enthusiasm. Phase 00B. | The subject is learning to see relationships in the same grid. |
| D03 | Progress from elementary deductions toward advanced patterns without becoming an encyclopedia or conventional tutorial. Phase 00B. | Depth and narrative purpose take precedence over exhaustive technique coverage. |
| D04 | Contemporary minimalist editorial direction, informed by Japanese compositional principles rather than decorative stereotypes. Phase 00B. | Artistic grammar should support attention and discovery. |
| D05 | Historical paired-title proposal from Phase 00B, superseded by the Phase 03 author requirements below. | Establish the requested chapter-title convention; exact words remain provisional. |
| D06 | Mathematical correctness and artistic quality have equal high priority. Phase 00A/00B. | The work should be intellectually satisfying and visually distinctive. |
| D07 | Exploration, delayed terminology, explained deductions, and independent application; all mathematical examples verifiable. Phase 00B. | Interactions should develop understanding rather than merely advance animation. |
| D08 | Work in explicit phases; 00B and 01 are documentation/research phases. Phase 00A/00B/01. | Direction and educational evidence precede implementation. |
| D09 | Use backward-design logic, independently verify included grids, create stable chapter/beat IDs, and keep author-level choices open. Phase 01 brief. | Make the proposed journey and its evidence reviewable without building an engine or fixing application architecture. |

## Working assumptions introduced in this documentation

| ID | Assumption, not an author preference | Reason and review point |
| --- | --- | --- |
| A01 | Internal planning documents remain in English. | Continues the existing repository documentation and the supplied brief; does not decide publication language. Revisit when editorial workflow is chosen. |
| A02 | Standard 9×9 Sudoku with 3×3 boxes is the baseline for the proposed minimum-clue discussion. | Makes the scope of the cited theorem explicit. Phase 01 decides whether smaller teaching grids or variants help; they are not excluded. |
| A03 | Phase 03 may use narrowly scoped, verified example logic before the full infrastructure phase. | A vertical slice must be testable, but should not force a general solver or final architecture. Confirm its boundaries before Phase 03 begins. |
| A04 | Inclusive interaction and legibility criteria are worth evaluating early. | Proposed in DESIGN_PRINCIPLES.md to protect access to the reasoning; specific mechanisms and targets await requirements and review. |

## Provisional narrative and curriculum proposals

The current recommendation is in [NARRATIVE_ARCHITECTURE.md](NARRATIVE_ARCHITECTURE.md),
with [chapter storyboards](chapters/README.md). PROJECT_VISION.md retains the
Phase 00B starting outline as context, not a competing current specification.
The following recommendations are **not author-approved requirements**:

| ID | Phase 01 recommendation | Rationale and remaining review |
| --- | --- | --- |
| P01 | Retain PR → NS → BS → GR → GE → PW → LC → WH with provisional existing titles. | Expands attention before formal implication composition; fish-before-wings is editorial, not a prerequisite. Author may reorder or merge chapters. |
| P02 | Use independent chosen examples, selective returns, and representation changes. | A single recurring puzzle risks contrived technique coverage. Example selection remains open. |
| P03 | Orient through symbols/rules and an optional small-grid scaffold; keep extended history, symmetry, and enumeration in optional detours. | Establish curiosity and action before exposition. Author should review prologue length and the role of EX-P04. |
| P04 | Core: singles, intersections, pairs with a triple generalization, X-Wing/Swordfish, XY-Wing, elementary links/coloring, and a short AIC. | Each adds a distinct way of seeing; exact scope is in TECHNIQUE_MAP.md. XYZ-Wing, wrap, and deeper chain practice remain optional. |
| P05 | Use recognition, application, explanation, and transfer as distinct evidence levels, with no compulsory gates. | Guided completion alone cannot show independent understanding. Task design is proposed; actual reader evidence is still to be collected. |
| P06 | Introduce the standard-grid uniqueness comparison with the checked EX-P04 specimen. | It supports a concrete contrast; it does not supply the universal proof or mandate the final scene. |

A05 (working audience assumption, specified in the Phase 01 brief): a curious
general reader with little or no solving experience, with additional value for
a reader who knows the basics. A06 (new working proposal): a clearly labeled
4×4 encounter may help initial orientation; its actual necessity and fixture
remain to be tested. Neither determines publication age range or reading time.
A01–A04 remain in force as assumptions, not confirmed implementation decisions.

The public-facing title and publication language have no selected candidates.
No final layout, motion specification, framework, or curriculum has been approved.

## Creative ideas

[CREATIVE_IDEAS.md](CREATIVE_IDEAS.md) owns I01–I05. None is mandatory.
In particular, I01 does not establish a rock-garden opening, ending, transition,
or recurring motif. Selecting an experiment is separate from selecting a
permanent feature.

## Open questions

| Question | Appropriate point to resolve or narrow it |
| --- | --- |
| Does the proposed novice profile and U01–U09 outcome set match the intended reader? | Phase 01 author review; later reader evidence. |
| Approve or revise P01/P03/P04: eight chapters, optional prologue detours, and bounded advanced coverage? | Phase 01 author review before treating this as production scope. |
| Does P05 offer the desired balance of agency, guidance, and independent application, especially for links/AIC? | Review the storyboards; test in Phase 03. |
| What language or languages will the work publish in? What title fits it? | Editorial decision; language should inform typography experiments, while the final title can wait for narrative evidence. |
| Which Japanese title/subtitle pairs are meaningful and linguistically appropriate? | Phase 01 draft review, revisited during the editorial pass. |
| Which layouts, visual encodings, textures, and transitions serve the learning? | Phase 02 comparisons, then Phase 03 evidence. |
| Which devices, access needs, and motion alternatives must the experience support? | Requirements in Phases 01–02, evaluated in Phase 03. |
| Which optional creative ideas earn inclusion? | Experiments in Phases 02–03 and subsequent chapter work. |
| When is the completed longread ready for public release? | GitHub Pages is selected for review; the repository is public by the author’s later correction. Final longread release remains Phase 07. |

## Deferred implementation decisions

React, strict TypeScript, Vite, plain CSS, and inline SVG are selected for the
Phase 02A laboratory. GitHub Pages through Actions is the sole deployment target.
Animation libraries, content authoring formats, solver design, content schema,
production narrative infrastructure, and persistence remain deferred. The initial
stack is a small working foundation, not a commitment to a final scene framework.

Choose only the tools needed for an authorized experiment when its requirements
are known. Record whether a choice is disposable, local to the slice, or a
proposed production commitment. Phase 04 establishes production infrastructure
from educational and artistic evidence; the phase number is not a requirement
to make every technical decision at once.

## Change record

2026-12-05 — Phase 00B: recorded the brief's confirmed direction, retained the
outline and creative ideas as provisional, and exposed A01–A04 as working
assumptions. No final title, publication language, visual system, curriculum,
or technology stack was selected. No post-00B phase is started by this record.

2026-12-05 — Phase 01: created the learning/outcome map, mathematical dependency
map, proposed narrative architecture, 41 editorial beats, and example-validation
requirements. Independently checked the supplied 17-clue puzzle and ambiguity
witnesses. Recorded P01–P06, the brief's A05 audience assumption, and proposed
A06 scaffold. Delivery is complete; author acceptance of those proposals and
future fixture selection remain open. No Phase 02 work has started.


## Phase 02A implementation decisions

| ID | Decision and authority | Rationale and limits |
| --- | --- | --- |
| D10 | React + strict TypeScript + Vite; ESLint, Vitest, and browser verification. Phase 02A brief. | Minimal static interactive lab; no backend or universal framework. Exact versions are locked. |
| D11 | GitHub Pages only; Actions deployment; public source repository and public review site. Author's explicit 02A hosting and later visibility corrections. | Supersedes the previous hosting proposal. No other provider, repository access grant, or paid upgrade is introduced. |
| D12 | Every substantial visual change needs a live URL, exact Git commit, actual desktop/mobile screenshots, review description, and limitations. Phase 02A brief. | Makes visual work reviewable and distinguishes browser evidence from compilation. |
| I02A-1 | Plain CSS, HTML cell buttons, SVG box lines, and local component state. Implementation choice under 02A. | Exercises responsive rendering and accessible input without selecting final visual identity. |
| I02A-2 | A small experiment catalog supplies index, components, and static direct-link pages. | GitHub Pages has no general server rewrite; emitted HTML entries avoid a router or fragile SPA fallback. |
| I02A-3 | Build main plus opt-in `preview/<name>` branches into one Pages artifact. | Pages has one site per repository. Branch subdirectories permit independent public comparisons; URLs track current branch heads, not immutable historical deployments. |
| I02A-4 | Defer animation dependencies and Markdown/MDX/scene schemas. | Current behavior needs neither choreography nor content compilation. Revisit after actual experiments; rationale in TECHNICAL_FOUNDATION.md. |

2026-12-06 — Phase 02A: preserved the 01 proposals; added the neutral laboratory,
checks, and Pages workflow. The author explicitly replaced the obsolete Vercel
proposal with GitHub Pages; project-local Vercel configuration was removed and
no external Vercel project was created or modified. Repository inspection found
it public; it was restored to private under the original privacy requirement.
The visibility change was verified before pushing frontend work.


2026-12-06 — Final visibility correction: the author explicitly requested a
public repository ("публичный репо"). This supersedes the initial private-source
requirement and the earlier restoration recorded above. `Triim/sudoku_explorables`
is public; GitHub Pages remains the sole host. AGENTS, deployment instructions,
README, roadmap, and review status now follow this corrected authority. No
ChatGPT connector access or additional hosting provider was introduced.

## Phase 02B experimental choices — not an approved visual system

2026-12-06. The Phase 02B brief explicitly authorizes visual experiments,
intermediate commits and GitHub Pages deployment. Before implementation,
`gh repo view Triim/sudoku_explorables --json isPrivate` returned `false`;
the Phase 02A completion workflow was successful and live `review.json` matched
`d50a2365d7cf79bd65912ec7fd6b225718728640`. No visibility change was made.
Historical private-repository events above are superseded history, not current
requirements; the roadmap's outdated deliverable wording has been corrected.

| ID | Choice / status | Rationale and limits |
| --- | --- | --- |
| I02B-1 | Three preserved editorial variants: Measure, Margin, Field. Experimental. | Compare type, title scale, surface, tonal weight and composition using the same EN/RU content. No identity or language chosen. |
| I02B-2 | Two bounded concrete specimens plus one conditional fish schema. Local verification choice. | NS-B01/B02/B03 and GE-B01/B02/B04 can be explored without inventing a full solver or asserting an unverified puzzle embedding. Certificates and test-only search stay outside the deployed bundle. |
| I02B-3 | Pencil matrix, exclusion ledger and unit-obligation comparison. Experimental. | Compare global context with explicit causes; preserve filtering/elimination semantics. A small shared lab board is disposable, not the production renderer. |
| I02B-4 | Native SVG interpolation, CSS, local React state, and IntersectionObserver. Local implementation choice. | These studies need no animation dependency or universal scene system. Replay/pause/scrub/static reduced-motion states and native scrolling retain agency. |
| I02B-5 | Inline, selectively pinned and expanded passages all remain accessible. Experimental. | Attention changes may justify different layouts. Mobile pinning includes a full-size diagram alternative. No single layout is imposed on the longread. |
| R02B-1 | Recommend Measure + atlas/detail + Subtraction + exclusion-to-single as a vertical-slice discussion candidate. Recommendation only. | Strong connection between causes and conclusion in the observed implementation. Margin/Field and other layouts remain alternatives; no learner study or author acceptance is claimed. |

[VISUAL_EXPERIMENTS](VISUAL_EXPERIMENTS.md) records observations separately from
judgments, limitations and open decisions. Publication language, final title,
Japanese pairings, fonts, palette, chapter scope, solver, universal scenes and
production architecture remain open. The integrated Phase 03 slice is now
authorized by its own brief; completing it does not approve any 02B variant.

## Author requirements for the reader experience

Use approximately 18–22 px for ordinary reading, with comfortable sizes for controls,
captions, navigation, annotations and mobile reading. Keep all text at full contrast.
Use space, alignment, proximity and scale for hierarchy. Enlarge or isolate a
candidate set when the grid becomes dense.

Keep only prose that advances the subject and labels needed to act. Remove
implementation notes, editorial commentary, status labels, slogans, apologies,
redundant prompts and repeated rhetorical contrasts. Put verification outside the work.

Use one primary typeface and at most two ordinary weights, with a compatible Japanese
face and coherent mathematical glyphs. Audit rendered fonts and fallbacks in the browser.

Give each chapter a full viewport containing only its Japanese title, beginning
with 間 and then 借景. Omit numbers, translations, subtitles, captions and eyebrows.
Introduce the underlying principle in the prose that follows.

These requirements are confirmed and govern Phase 03 implementation. No small,
faded, low-contrast, or visually diminished text is allowed, including captions,
controls, navigation, annotations, candidates, and secondary information.
Ordinary prose is approximately 18–22 px with comfortable mobile sizing; dense
candidate displays must be redesigned or enlarged. Remove unnecessary
reader-facing text, including meta-comments, technical/editorial notes,
experimental labels, apologies, redundant clarifications, promotional or
decorative copy, instructions that are not needed to act, and repeated ideas.
Use one primary typeface and at most two ordinary weights, plus a compatible
Japanese face when needed; audit rendered fonts and fallbacks. Chapter openings
are full-viewport compositions of the Japanese character group alone, beginning
with 間 and followed by 借景. Spacing, alignment, proximity, meaningful scale,
and composition establish hierarchy at full contrast.

## Phase 03 integrated-slice decisions

| ID | Decision and authority | Rationale and limits |
| --- | --- | --- |
| D13 | The Pages root is the reader-facing continuous longread: opening, prologue, 間, and the threshold of 借景. Phase 03 brief. | The visual laboratory is removed from the primary reader path; its source remains available in Git history and direct source files. Phase 04 awaits author review. |
| D14 | Use a directly manipulable 4×4 encounter, then the checked 17-clue specimen, checked single examples, and a fresh practice state. | Interaction follows the narrative: constraints first, then uniqueness, then local candidate reasoning. No full Sudoku engine is implied. |
| D15 | Provisional publication treatment is an English working longread titled “What a grid can tell us,” using local DM Sans and Noto Sans JP assets. | Reversible for the slice; not a final publication title or language decision. Two ordinary weights maximum; validate computed fonts in the browser. |
| D16 | The integrated composition uses native scroll, distinct inline, full-width, and typographic chapter scenes, and a quiet paper palette. | A slice-level art direction selected for this coherent passage; does not approve any 02B variant or prescribe a universal layout. |
| D17 | The author's mandatory legibility, text, typography, and chapter-opening requirements override all prior experimental decisions. | Confirmed in the Phase 03 brief; recorded here and in AGENTS, DESIGN_PRINCIPLES, and ART_DIRECTION. |

The Phase 02B refinement phase is canceled. Phase 02B remains completed as a
laboratory checkpoint, not an approved visual direction. The Phase 03 brief
authorizes direct application of the author's feedback to an integrated work.

## Phase 03R creative reset

| ID | Decision and authority | Rationale and limits |
| --- | --- | --- |
| D18 | Russian is the primary working language for reader content. Phase 03R brief. | English adaptation is deferred. This supersedes the English treatment in D15. |
| D19 | The reader moves from a single row to intersecting rules before seeing a full grid. Phase 03R brief. | Depth and pace take precedence over the coverage in D14. The longer curriculum stays in the chapter proposals. |
| D20 | 間 is the sole chapter separator in this opening. The intersection stays anchored through the expanding board. | Full-viewport Japanese-only separators and legibility requirements continue across the project. Later chapters are outside Phase 03R. |
