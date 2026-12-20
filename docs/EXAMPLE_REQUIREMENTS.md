# Mathematical example requirements

Purpose: specify what later example selection must establish. Stable example IDs
identify educational intent, not a data schema or software API. Except EX-P04,
all entries are **requirements awaiting concrete fixture selection**. No invented
candidate pattern is asserted to be a reachable state of a real puzzle.

## Representation and verification conventions

A **schema** illustrates a conditional logical structure with explicit premises;
it is not a full playable puzzle. A **practice state** needs a complete puzzle,
provenance, state history, and independently checked candidate information.
A cropped view still needs the hidden context for its justification. When a
schema is later embedded in a real puzzle, validate the embedding separately.

Every selected example record must include: rules/size; source or construction;
initial clues; current placements; complete candidate sets or an explicit
filtered-view legend; each prior elimination and its reason; intended inference;
prerequisites; expected target/conclusion; solution-count status; verification
method and stopping rule; counterexample/near-miss if applicable; and the beats
that use it. A known solution alone is not a deduction certificate.

The contracts T00–T13 in [TECHNIQUE_MAP.md](TECHNIQUE_MAP.md) are normative
mathematical conditions for these proposed examples. They avoid duplicating
all technique definitions in this registry.

## Proposed example registry

“V” refers to the validation procedures below. Where a row names a family of
variants, each concrete variant will need its own suffix and record; none may
inherit verification merely from sharing an ID prefix.

| ID / use | Intended phenomenon and required conditions | Prerequisites | Appropriate form and expected conclusion | Verification |
| --- | --- | --- | --- | --- |
| EX-P01 / PR-B01,B03 | Symbol identity: a global bijection on a valid completed grid or puzzle, T00. | Comparing symbols; compact rules provided. | Full grid; a relabeled state retains rule/clue correspondence. | V1,V4; use EX-P04's checked completion as a possible source, not a mandated visual. |
| EX-P02 / PR-B02 | Low-load exploration with four symbols and 2×2 boxes; distinguish peer conflict from permitted moves. | PR-B01 orientation. | Explicitly labeled 4×4 practice grid; a justified move or conflict explanation. | V1,V2 at the stated size; uniqueness only if claimed. Never attach the 9×9 minimum to it. |
| EX-P03 / PR-D02 | Symmetry: clue-position composition versus rule-preserving transformation. | Units; givens versus placements. | Full grids or clue masks labeled as masks; distinguish visual symmetry from solution validity. | V1,V4; an arbitrary clue mask is not advertised as a unique puzzle. |
| EX-P04 / PR-B04,B05 | Unique supplied 17-clue puzzle versus a clue-deleted state. | Standard 9×9 rules; valid completion. | Full grid; existence/uniqueness before deletion and multiple completions after. | Verified in [separate record](examples/EX-P04_VERIFICATION.md); V1,V5. |
| EX-N01 / NS-B01,B02 | Peer exclusion, then a cell with one surviving candidate, T02–T04. | Rules and units. | Full practice state, optionally cropped; justify elimination and placement. | V1,V2,V3; each excluded digit has a recorded reason. |
| EX-N02 / NS-B03 | A digit has one location in a unit although the target lists several digits, T04. | Candidates; cell viewpoint. | Full state; a hidden-single placement with the complete unit visible/recoverable. | V1,V2,V3; confirm absence elsewhere, not just displayed marks. |
| EX-N03 / NS-B04,B05 | Fresh singles and an unsupported near-miss. | Both single viewpoints. | Unlabeled practice states; justify a move or say that the offered evidence is insufficient. | V1–V3,V6; changing one premise invalidates the named argument, not necessarily every other deduction. |
| EX-B01 / BS-B01 | Pointing confinement, T05, with a genuine external target. | Candidates and peer exclusion. | Schema then a separately validated full state; eliminate outside the source box. | V2,V3; nonempty complete source set. |
| EX-B02 / BS-B02 | Claiming, T05, in the reverse scope. | EX-B01 reasoning. | Schema/full state; eliminate in the box outside the source line. | V2,V3; verify direction and every source location. |
| EX-B03 / BS-B03 | Unlabeled rotated intersection and near-miss with an extra source location. | Both directions of T05. | New practice state; identify valid scope or reject the proposed confinement. | V1–V3,V6; do not make a puzzle invalid merely to draw a near-miss. |
| EX-G01 / GR-B01,B02,B05 | Naked pair reservation, T06, with an affected outsider. | Sound candidates and a shared unit. | Schema then full state; exclude pair digits without deciding their order. | V2,V3; exhaustive local assignments plus embedding check. |
| EX-G02 / GR-B03,B05 | Hidden pair, T07, with extra candidates inside reserved cells. | GR-B02 and digit-location viewpoint. | Full state; remove non-pair digits from reserved cells. | V2,V3; both missing digits confined to these locations. |
| EX-G03 / GR-B04,B05 | Non-identical triple lists and the corresponding hidden-subset perspective, T06/T07. | Pairs and capacity. | Schema for generalization, fresh full state for application; valid elimination with stated scope. | V2,V3,V6; show a union-size near-miss separately. |
| EX-F01 / GE-B01,B02 | Row- or column-based X-Wing, T08, with outside targets. | Units, candidates, reservation. | One-digit view of a full state plus coverage schema; eliminate only from cover units outside bases. | V1–V3; complete base candidate support, no extra candidate hidden by filtering. |
| EX-F02 / GE-B03 | Sparse Swordfish, T08, preferably with no contained simpler fish. | EX-F01 capacity argument. | Schema and/or checked full state; demonstrate three-unit coverage without nine occupied corners. | V2,V3; enumerate compatible one-digit placements; verify any claimed absence of simpler progress via V6. |
| EX-F03 / GE-B04 | Transposed fresh fish and a basic-fish near-miss. | Base/cover distinction. | Practice states; identify cover targets and explain an escaped base candidate. | V1–V3,V6; do not claim “no elimination by any method.” |
| EX-W01 / PW-B01,B02 | XY-Wing with exact bivalue sets and correct peer edges, T09. | Candidates, peers, and a binary alternative. | Labeled schema first; full state before practice. Conclude a target elimination from both cases. | V2,V3; cover both cases and all target contacts. |
| EX-W02 / PW-O01 | XYZ-Wing and a target seeing pincers but not pivot, T10. | XY-Wing argument. | Conditional schema for contrast; any real-state variant requires embedding. Correctly restrict targets. | V3 includes pivot=z case; V1,V2 if embedded. |
| EX-W03 / PW-B03 | Fresh XY-Wing and a broken-premise look-alike. | T09, not fish expertise. | Unlabeled full state; infer a consequence and account for both branches. | V1–V3,V6. |
| EX-L01 / LC-B01 | Weak versus strong implications, T11; distinguish a third possibility. | Conditional reasoning. | Explicit logical schema then supported candidate relations; identify what follows from false/true. | V3 truth-table checks; V2 for any claimed full-state link. |
| EX-L02 / LC-B02,O01 | One connected same-digit conjugate graph with a trap; optional wrap, T12. | T11 and parity labels. | Full state with graph view; justified candidate removal, not a guessed color class. | V2,V3; audit component membership and each exactly-one edge. |
| EX-L03 / LC-B03 | Short AIC with same-digit endpoints, T13, and an external target conflicting with both. | T11; XY-Wing as familiar bridge. | Explicit schema for reading, full state for application; endpoint consequence with every edge justified. | V2,V3; all-node truth-table enumeration and full-puzzle entailment. |
| EX-L04 / LC-B04 | A fresh short valid chain paired with a deliberately unsupported inference. | T11–T13. | Schema labeled as argument audit, then optional full practice state; locate invalid direction without inventing a replacement. | V3 countermodel for the unsupported logical inference; V1,V2 for full states. |
| EX-S01 / WH-B01 | Mixed familiar relationships without naming the next technique. | Chosen core outcomes. | New full state; one or several justified steps, allowing multiple valid paths. | V1–V3,V6; no hidden requirement to use the author's preferred technique. |
| EX-S02 / WH-B02,B04 | Return or representation transfer with traceable state continuity. | A previously explained relationship. | Full earlier/new state; explain what is invariant and what attention reveals. | V1,V4; record intervening placements; use a different fixture to test transfer rather than memory. |

PR-D01 and PR-D03 use historical sources and the sourced enumeration result,
not invented puzzle fixtures. Their factual assertions are owned by REFERENCES.
WH-B03 audits evidence from existing examples; it does not add an unchecked grid.

## Validation procedures for later production

**V1 — Structure and completion checks.** Check dimensions, symbol domain, clues,
and all units. Report “locally consistent,” “has a completion,” and “unique”
separately. Validate every concrete completion against the original clues.

**V2 — Candidate provenance.** Recompute initial peer-based candidates. Replay
all prior placements and eliminations with reasons; the current candidates must
be sound. A filter may hide candidates but cannot manufacture a pattern. At a
cropped boundary, keep the full supporting state inspectable.

**V3 — Inference validation.** Audit the named technique's premises, target,
and proof. For a schema, enumerate finite assignments consistent with its
premises and show the conclusion holds; provide a countermodel for a claimed
failure when possible. For a full state, also check that forcing the eliminated
candidate yields zero completions, or that forbidding a placed digit does so.
This global check complements the local proof: it cannot alone show that the
claimed technique explains the move. Confirm the pre-state is satisfiable to
avoid vacuous “proof” from inconsistent premises.

**V4 — Invariance and correspondence.** A relabeling is bijective. Transposition,
row swaps within a band, column swaps within a stack, and permutations of whole
bands/stacks preserve standard units when applied consistently to all state.
These facts follow by checking how each unit maps to a unit. Arbitrary individual
row/column swaps need not preserve boxes. Verify the proposed operation and its
inverse; distinguish changing representation from transforming the puzzle.

**V5 — Solution counting.** Record whether search exhausted or stopped at a
limit. Uniqueness needs exactly one solution after exhaustive search; two checked
witnesses disprove uniqueness. Independent formulations should cross-check
publication-critical specimens. Never use an ambiguous state as a unique
practice puzzle; clearly labeled comparison states are allowed.

**V6 — Pedagogical fitness.** Audit visibility, prerequisite load, target utility,
and unintended clues. For a claim that earlier methods are stalled, enumerate
the stated method set at the exact recorded state, including propagation to a
fixed point if that is the claim. “I cannot see a single” is not a certificate.
If a simpler valid move exists, permit it, reframe the exercise, or change the
fixture. Difficulty is not inferred from the number of clues.

## Phase 01 boundary and future handoff

The supplied EX-P04 was checked now using bounded research scripts outside the
repository. No general engine, fixture generator, rendering system, or test
framework was added. The other registry entries are explicit future selection
work, not hidden claims of completed validation. Before any Phase 02 experiment
uses an actual puzzle state, validate that state; an openly conditional schematic
can be used to explore an explanatory representation without claiming a real
puzzle embedding. Persist future verification results alongside their examples.


Phase 01 also checked the abstract XY/XYZ case consequences and a short
S-W-S-W-S endpoint argument by finite assignment enumeration, including the
XYZ countercase when a target does not see the pivot. These checks support the
logical contracts only; they do not certify any unselected full-grid embedding.
The persisted EX-P04 record remains the only concrete puzzle fixture verified
in this phase.

## Phase 02B laboratory selections

The Phase 01 registry above remains a set of production/example requirements.
The laboratory now has three deliberately scoped selections, recorded in
[PHASE_02B_SPECIMENS](examples/PHASE_02B_SPECIMENS.md): EX-N01-LAB (constructed
naked single), EX-N02-LAB (hidden single in the original EX-P04 state), and
EX-F01-SCHEMA (conditional X-Wing support plus a broken premise). Nine added
certificates check their structure, candidates, witnesses, inference and
counterfactuals. This does not select all future practice states or certify a
real-puzzle embedding of the fish schema. The original EX-P04 uniqueness was
also rechecked by exhaustive enumeration.

## Phase 03S reader selections

- EX-P01 uses the checked completed 4×4 with the reversible mapping 1–4 → А–Г.
  EX-P02 uses the Phase 03 clue subset `1004041001034001`. Its 2×2 boxes,
  unique completion and singles path are now checked by the reader tests.
- EX-P03 reflects occupied positions through the centre of the 9×9 print
  diagram and fills the reflected positions with values from the same
  completion. The diagram demonstrates a layout convention.
- EX-P04 uses the original puzzle and completion plus Witness A. Both completed
  grids respect all 16 remaining clues. They differ in 53 cells and show 1 and
  7 in the removed clue's position respectively.
- EX-N01 adapts the Phase 02B teaching state by clearing indices 37 and 76 and
  restoring the completion's 3 at index 48 (zero-based). The centre allows
  {3,4,6} after the row, {3,4} after the column and {4} after the square.
  Every loss after writing 4 is recomputed from placed peers.
- EX-N02 returns to the original EX-P04 clues. In the fourth row the sole
  location for 1 has candidates {1,2,3,8}. The reader can inspect conflicting
  clues from the entire grid.
- EX-N03 for the standalone 4×4 application uses `0230301021000000`, a clue
  subset of EX-P02's completion. In the first row the first cell allows {1,4},
  but it is the only place for 1 in that row. The choice of 4 is the near-miss.
  The two 4×4 practice examples each have exactly one completion and can be
  finished by singles. The earlier 9×9 EX-N03 record remains historical.

The initial states contain only givens and no prior eliminations. Candidate sets
are computed on demand so undo reconstructs every earlier candidate set.
`src/reader/logic.test.ts` checks the premises against these exact fixtures and
counts completions using independent row, column, and box occupancy sets.
It stops after two solutions for an ambiguity claim and exhausts the search
for uniqueness.
