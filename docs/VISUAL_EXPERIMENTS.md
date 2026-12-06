# Visual Laboratory — Phase 02B

Date: 2026-12-06. Five bounded browser experiments, offered for author review.
These are alternatives, not an approved identity, curriculum, chapter system,
publication language, or public-facing title. Phase 03 requires author feedback
and a separate instruction.

[Public laboratory](https://triim.github.io/sudoku_explorables/) ·
[Verification and evidence](reviews/PHASE_02B.md) ·
[Mathematical certificates](examples/PHASE_02B_SPECIMENS.md)

## Review index

Every link is a directly loadable Pages entry. Query parameters preserve the
chosen alternative and language; normal links allow side-by-side browser tabs.
Changing a variant reloads that experiment's initial state. The original smoke
grid stays available. No review variant has been removed.

| Experiment | Public alternatives |
| --- | --- |
| A — Editorial composition | Measure: [English](https://triim.github.io/sudoku_explorables/experiments/editorial/?variant=measure&lang=en), [Russian](https://triim.github.io/sudoku_explorables/experiments/editorial/?variant=measure&lang=ru). Margin: [English](https://triim.github.io/sudoku_explorables/experiments/editorial/?variant=margin&lang=en), [Russian](https://triim.github.io/sudoku_explorables/experiments/editorial/?variant=margin&lang=ru). Field: [English](https://triim.github.io/sudoku_explorables/experiments/editorial/?variant=field&lang=en), [Russian](https://triim.github.io/sudoku_explorables/experiments/editorial/?variant=field&lang=ru). |
| B — Candidate/constraint grammar | Naked single: [atlas](https://triim.github.io/sudoku_explorables/experiments/visual-grammar/?variant=pencil&scene=single), [ledger](https://triim.github.io/sudoku_explorables/experiments/visual-grammar/?variant=ledger&scene=single). Hidden single: [atlas](https://triim.github.io/sudoku_explorables/experiments/visual-grammar/?variant=pencil&scene=hidden), [ledger](https://triim.github.io/sudoku_explorables/experiments/visual-grammar/?variant=ledger&scene=hidden). Hidden Geometry schema: [positions](https://triim.github.io/sudoku_explorables/experiments/visual-grammar/?variant=pencil&scene=geometry), [unit obligations](https://triim.github.io/sudoku_explorables/experiments/visual-grammar/?variant=ledger&scene=geometry). |
| C — Motion and continuity | [Aperture](https://triim.github.io/sudoku_explorables/experiments/motion/?variant=aperture), [Subtraction](https://triim.github.io/sudoku_explorables/experiments/motion/?variant=subtraction), [Grid to relation](https://triim.github.io/sudoku_explorables/experiments/motion/?variant=geometry). |
| D — Narrative and space | [Inline](https://triim.github.io/sudoku_explorables/experiments/narrative/?variant=inline), [Pinned](https://triim.github.io/sudoku_explorables/experiments/narrative/?variant=pinned), [Expanded passage](https://triim.github.io/sudoku_explorables/experiments/narrative/?variant=passage). |
| E — A moment of discovery | [Eight small impossibilities](https://triim.github.io/sudoku_explorables/experiments/discovery/). |

## A — What can composition change without changing the argument?

**Implemented alternatives.** Measure uses a two-column proof-like composition,
serif prose and numerals, a modest Japanese title, warm paper grain, and a large
aligned grid. Margin uses a quiet off-white field, a large independently placed
間, longer intervals, and a small offset diagram. Field reverses the tonal
relationship: deep green, cream sans-serif headline, amber title, a left-hand
grid and lower right-hand prose. These change typography, geometry, reading
rhythm, scale and surface, not only color.

The same English/Russian body specimens and EX-N01-LAB initial state appear in
all three. A reveal/restore control derives the centre 4; it does not pretend
to be a complete chapter. 間 / Negative Space remains a provisional editorial
pairing from the project documentation, not a certified literal translation.
Language controls compare text specimens; the surrounding lab remains English.
System serif/sans/CJK stacks avoid a new font service or licensing commitment.

**Observed.** Both scripts reflow without horizontal overflow at 390px. Russian
requires more title lines. On desktop, Measure gives the diagram comparable
weight to the opening; Margin places it below the headline; Field separates
headline and body across a larger tonal field. The initial local visual pass
caught and fixed inherited dark text on Field's dark surface. Paper texture is
procedural SVG noise beneath the content, not a photograph or gradient.

**Judgment.** Measure is the strongest provisional base for explaining a proof;
Margin has the clearest contemplative rhythm but risks delaying the mathematical
encounter. Field supplies the strongest tonal contrast and could earn a short
chapter opening or conceptual turn. Using it everywhere would flatten that
contrast. None is rejected or approved.

**Limits / complexity.** CSS grid and local responsive rules are low complexity.
The large CJK title can dominate rather than complement the Latin/Cyrillic text.
System font metrics vary by OS; no final typography decision or cross-platform
font audit is implied. Mobile collapses the desktop asymmetry, although scale
and tonal differences remain. No animation is necessary for this comparison.

**Open decisions.** Which tone feels authorial? How much texture earns its place?
Should Japanese title scale vary by chapter? Which publication language should
shape the next typography pass? Do not infer the answers from implementation.

## B — Can an absent mark retain a visible reason?

**Implemented alternatives.** The candidate atlas puts all peer-legal digits in
a spatial 3×3 pencil matrix. The exclusion ledger moves the selected cell's
nine possibilities into a readable list: struck digits name actual peer
witnesses, surviving digits retain an explicit status. Both use the same
concrete state and allow selection of every cell, digit inspection, filtering,
and an undoable justified placement. A separate hidden-single specimen retains
multiple candidates in its target while 1 has one location in row 4.

Hidden Geometry compares cell positions in an explicitly conditional 7-support
schema with a typographic account of the two row obligations and two cover
columns. Both let the reader expose the consequence or add r2c7 to challenge
the premise. This comparison shares its schema with C, not with the real grids.

**Provenance.** EX-N01-LAB, EX-N02-LAB, EX-F01-SCHEMA; see certificates. There are
no unrecorded placements or deductions. Filters preserve candidate arrays and
cell labels. Given digits are bold; derived digits are italic and underlined;
selected cells have an inset outline; peer witnesses have rings and named
coordinates. Strikes/“excluded” encode elimination independently of color.

**Observed.** Atlas keeps global patterns visible. Ledger provides readable
individual reasons but requires more vertical travel. On mobile, full candidate
matrices are small, while the separate selected-cell list and reason remain
readable. The two-column geometry argument survives removal of color because
row/column labels, counts, strikes and full text carry its content. All 81 cell
buttons can be reached by keyboard; there is no invented ARIA grid interaction.

**Judgment.** Keep the atlas for context and pair it selectively with a focused
reason readout. Use the unit ledger when coverage, rather than individual cell
contents, is the subject. Ledger alone is weaker for discovering a global
pattern. The visual filter needs its explicit “not eliminated” explanation.

**Limits / complexity.** Medium: maintaining two truthful encodings, selection,
filtering and post-placement propagation requires care. The prototype's shared
board is local to these studies, not a complete production renderer. The mobile
pencil marks are a density limitation, not evidence of failure of the deduction.
The fish schema is mathematically verified conditionally; a real-puzzle fish
would need its own full-state certificate before later practice use.

**Open decisions.** Keep both encodings as complementary views? Should the
selected-cell readout always be present on mobile? Which non-color witness mark
best separates evidence from a derived value?

## C — Can a transition carry a mathematical thought?

**Implemented alternatives.** Aperture opens r5c5 from a question into nine
spatial alternatives, then crosses eight with witness coordinates. A disclosure
retains the complete grid and prose proof. Subtraction keeps the target and its
20 peers while unrelated givens recede: no candidate is eliminated by the fade.
Grid to relation moves the four labeled 7-candidates out of their grid context
into an explicit rectangle of row/column obligations; outside targets receive
crosses. The r2c7 challenge removes the basis for those crosses.

Each study includes its own question, provenance, explanation, replay/pause,
scrubber, and initial/intermediate/final buttons. There is no autoplay. A
4.2-second requestAnimationFrame interpolation is disposable laboratory code,
not a universal timeline system. Interruption cancels the frame callback.
Reduced-motion preferences replace playback with an immediate final state;
the same three static stages and full argument remain accessible.

**Provenance.** Aperture/Subtraction: EX-N01-LAB. Geometry: EX-F01-SCHEMA. Candidate
identities remain labeled; moving a representation never moves a Sudoku value
to a different cell. The two possible diagonals are not treated as chosen facts.

**Observed.** Scrubbing and stage jumps make transitions inspectable in reverse.
Playback, pause, replay, reduced motion and the broken-premise challenge work
at both widths. Coordinates remain attached to the four moving nodes. Mobile
SVG labels are small; the surrounding HTML explanation and full-grid disclosure
are the readable route through the proof. Initial aperture overlap was removed
in the visual pass so the study starts with a clear question mark.

**Judgment.** Subtraction is the most economical explanation of attention versus
knowledge. Aperture is useful for a brief introduction to exclusion. Geometry
has the most expressive transformation, but its label density requires a more
careful mobile treatment before production. Motion should be optional support
for this argument, not the only way to receive it.

**Limits / complexity.** Medium, highest for coordinate interpolation and the
near-miss. The rectangle remains a demonstration of the conditional coverage
proof; it is not evidence that a reader independently discovered X-Wing. No
rock-garden metaphor was necessary to answer these questions; it remains open.

**Open decisions.** Which transformations earn recurrence? Should geometry be
introduced through row obligations before the spatial morph? Is the 4.2-second
pace useful or too deliberate? Reader testing, not animation completion, should
answer the educational questions.

## D — How should the page follow changes in attention?

**Implemented alternatives.** All three use the same three paragraphs and
EX-N01-LAB argument. Inline embeds progressively changed illustrations in prose.
Pinned holds a single stage alongside native scrolling; IntersectionObserver
selects the paragraph's state, while explicit step buttons and Hold/Follow give
control back to the reader. Expanded passage changes the diagram's size and
position across three sections: beside prose, enlarged centrally, then smaller
and offset. Candidate visibility is reader-controlled in all three.

**Observed.** Each can be read top-to-bottom without interacting. Reverse scroll
restores earlier pinned states. Explicit step selection suspends scroll control
until Follow is chosen. On 390px, pinned becomes a compact sticky illustration
with controls; it occupies part of the viewport. Inline and expanded passages
retain the full available diagram width. Scrolled pinned evidence is captured
as a viewport image with the state held, because a full-page screenshot itself
can change IntersectionObserver geometry and produce misleading evidence.

**Judgment.** Inline is the safest reading rhythm. Selective pinning is useful
when several paragraphs genuinely refer to the same object; it should not be
the universal layout. Expanded passages create a meaningful pause in the prose
and let mathematical emphasis change scale. A hybrid is more promising than
forcing the whole longread into one mechanism.

**Limits / complexity.** Inline: low. Expanded: low–medium. Pinned: medium,
including mobile stage size, scroll observation and manual override. Dense
pencil notation is especially small in the mobile pinned miniature; use its
expanded view or prefer inline for detailed candidate reading. Native scroll
is preserved; no scroll hijack, navigation gate, or universal scene system.

**Open decisions.** Where should pinning earn its screen space? Should mobile
use full-size inline illustrations exclusively? Does the expanded middle beat
help contemplation or merely lengthen the page? The author has not approved
any whole-longread layout.

## E — Can necessity be felt as a discovery?

**Implemented interaction.** The reader can inspect digits in any order. Each
rejection names actual peer witnesses and crosses the corresponding symbol.
Trying 4 says only that it survives: the other eight exclusions must establish
necessity. The complete proof and “Place 4 and see why” are always available.
Placement is undoable, with a quiet large-number conclusion and a reset. There
are no scores, required clicks, locked explanations or progress gates.

**Provenance.** EX-N01-LAB, serving NS-B01/B02. The full grid remains present.
The interface distinguishes peer legality, a forced placement, and uniqueness.

**Observed.** Individual inspection, complete explanation, derived placement,
revisiting and reset work in desktop/mobile browser checks. Mobile stacks the
board before the possibility space; it adds vertical travel. The passage names
the technique after presenting the exclusions. A witness ring differs from the
underlined derived digit.

**Judgment.** This is the best bounded candidate for a future vertical slice:
the reader has a small but meaningful choice and the final visual event follows
from inspectable causes. Pair Measure-like explanation with a quieter Margin-
like conclusion; consider Field only for a purposeful tonal transition.

**Limits / complexity.** Low–medium local state, with no arbitrary puzzle input.
This is guided discovery. It does not establish independent application,
transfer, learner comprehension, or the final order of the curriculum. The
constructed example is deliberately transparent, not a difficulty claim.

**Open decisions.** Is the centre-cell premise too obvious? Should a hidden
single be the next contrast? What fresh example would test transfer after this
passage, if Phase 03 is authorized?

## Comparative assessment

Observations above are browser/implementation findings. The assessments below
are **design judgments**, not measured learner results or author approvals.

| Study | Artistic distinctiveness / composition | Mathematical legibility / educational potential | Continuity / agency | Mobile / accessibility | Complexity |
| --- | --- | --- | --- | --- | --- |
| A | Three visibly different weights, scales and tonal rhythms. Measure is balanced; Margin is spacious; Field is assertive. | Same verified argument isolates the effects of composition. | Reveal/restore, direct alternatives; motion is not the subject. | Both scripts wrap; native controls; font portability still open. | Low. |
| B | Dense atlas versus explicit typographic evidence; geometry adds a unit-based abstraction. | Atlas preserves context; ledger makes justification legible; all filtering is declared. | Selection/filter/undo; representation never silently edits a candidate. | Small matrices need the readable detail panel; labels/strikes/rings avoid color-only proof. | Medium. |
| C | Three different transformations: expansion, attention, abstraction. | Every transition has a mathematical invariant and a static account. | Replay/pause/scrub/step; no autoplay; near-miss is reversible. | Reduced-motion alternative; SVG micro-labels remain a limitation. | Medium. |
| D | Three rhythms, including a changing diagram scale rather than repeated cards. | Comparable prose and state allow layout to be judged directly. | Native scrolling, revisiting, hold/follow, optional candidates. | Inline is strongest; pinned miniature is weaker for candidate detail. | Low to medium. |
| E | Restrained accumulation followed by a large, earned conclusion. | Eight named causes establish one value; guided learning potential, untested with readers. | Free inspection, immediate explanation, reversible placement, reset. | Large digit controls and prose proof; more vertical travel on mobile. | Low–medium. |

## Recommendation for author review

Carry Measure, the paired atlas/detail readout, Subtraction, and the short
exclusion-to-single passage into discussion of a vertical slice. Keep Margin
as an alternative for slower passages and Field as an alternative for a
purposeful tonal change. Combine inline reading with selected expansive
illustrations; decide pinning passage by passage and revisit it for mobile.
These are recommendations only. All alternatives remain publicly accessible.

Outstanding author decisions: preferred editorial tone; publication language;
Japanese title scale/linguistic review; candidate density and witness marks;
where motion and pinning earn attention; which bounded passage to test next.
Phase 02B does not begin Phase 03, select a production architecture, finish all
chapters, or finalize the public title.
