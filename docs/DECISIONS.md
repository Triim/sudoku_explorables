# Decisions and unresolved choices

Purpose: be the authoritative record of decision status. Recorded 2026-12-05
for Phase 00B. “Confirmed” below means explicitly established in the author's
Phase 00A or 00B brief, not that every elaboration in these documents has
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
| D05 | Japanese-character chapter titles accompanied by meaningful English subtitles. Phase 00B. | Establish the requested chapter-title convention; exact words remain provisional. |
| D06 | Mathematical correctness and artistic quality have equal high priority. Phase 00A/00B. | The work should be intellectually satisfying and visually distinctive. |
| D07 | Exploration, delayed terminology, explained deductions, and independent application; all mathematical examples verifiable. Phase 00B. | Interactions should develop understanding rather than merely advance animation. |
| D08 | Work in explicit phases; Phase 00B produces documentation only. Phase 00A/00B. | Direction should precede implementation without prematurely narrowing the work. |

## Working assumptions introduced in this documentation

| ID | Assumption, not an author preference | Reason and review point |
| --- | --- | --- |
| A01 | Internal planning documents remain in English. | Continues the existing repository documentation and the supplied brief; does not decide publication language. Revisit when editorial workflow is chosen. |
| A02 | Standard 9×9 Sudoku with 3×3 boxes is the baseline for the proposed minimum-clue discussion. | Makes the scope of the cited theorem explicit. Phase 01 decides whether smaller teaching grids or variants help; they are not excluded. |
| A03 | Phase 03 may use narrowly scoped, verified example logic before the full infrastructure phase. | A vertical slice must be testable, but should not force a general solver or final architecture. Confirm its boundaries before Phase 03 begins. |
| A04 | Inclusive interaction and legibility criteria are worth evaluating early. | Proposed in DESIGN_PRINCIPLES.md to protect access to the reasoning; specific mechanisms and targets await requirements and review. |

## Provisional narrative and curriculum proposals

The sole working outline is in [PROJECT_VISION.md](PROJECT_VISION.md).
Its sequence, chapter names and subtitles, exact technique selection, depth,
prologue scope, and mathematical extensions remain revisable in Phase 01.
X-Wing, Swordfish, XY-Wing, and chains express an intended direction of travel,
not a frozen syllabus. The public-facing title and publication language have
no selected candidates; both remain open rather than silently defaulted.

## Creative ideas

[CREATIVE_IDEAS.md](CREATIVE_IDEAS.md) owns I01–I05. None is mandatory.
In particular, I01 does not establish a rock-garden opening, ending, transition,
or recurring motif. Selecting an experiment is separate from selecting a
permanent feature.

## Open questions

| Question | Appropriate point to resolve or narrow it |
| --- | --- |
| Which reader prerequisites and learning outcomes anchor the journey? | Phase 01. |
| Which techniques are essential, optional, or beyond scope? How much history and formal mathematics belongs in the main narrative? | Phase 01. |
| How will exploration, guided reasoning, assistance, and independent application coexist? | Phase 01, tested in Phase 03. |
| What language or languages will the work publish in? What title fits it? | Editorial decision; language should inform typography experiments, while the final title can wait for narrative evidence. |
| Which Japanese title/subtitle pairs are meaningful and linguistically appropriate? | Phase 01 draft review, revisited during the editorial pass. |
| Which layouts, visual encodings, textures, and transitions serve the learning? | Phase 02 comparisons, then Phase 03 evidence. |
| Which devices, access needs, and motion alternatives must the experience support? | Requirements in Phases 01–02, evaluated in Phase 03. |
| Which optional creative ideas earn inclusion? | Experiments in Phases 02–03 and subsequent chapter work. |
| Where will the work be hosted and with what repository/publication visibility? | Prepare in later phases; explicit publication decision in Phase 07. |

## Deferred implementation decisions

React, TypeScript, Vite, SVG, animation libraries, and content authoring formats
are candidates partly informed by Yahtzee, not selected dependencies. Rendering
technology, state management, solver design, validation tooling, content schema,
narrative architecture, deployment, and persistence remain undecided.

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
