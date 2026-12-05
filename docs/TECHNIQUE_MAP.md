# Technique map

Purpose: define mathematical vocabulary, dependencies, and recommended scope.
Definitions are independent of any renderer or solver. All scope choices below
are Phase 01 proposals. Technique names vary between authors; the conditions,
not the label or apparent difficulty, determine whether an inference is valid.

## Foundations and distinct operations

<a id="t00"></a>
**T00 — Rules and notation.** Standard Sudoku uses nine symbols in 81 cells;
each row, column, and 3×3 box contains each symbol once in a completion.
`r2c5` names a cell; a **unit** (also called house) is a row, column, or box.
Givens are fixed clues, distinct from later placements. Digit relabeling is
bijective: the same replacement everywhere preserves the rules. [H1](REFERENCES.md#h1)

<a id="t01"></a>
**T01 — Validity and uniqueness.** A completed grid must satisfy every unit and
every clue. A partial grid with no duplicate placed digits is only locally
consistent; it may still have no completion. A satisfiable puzzle has at least
one completion; a unique puzzle has exactly one. Core deductions below require
a satisfiable state and sound candidate information, not an assumption of
uniqueness. Existence and uniqueness are separately checked for practice puzzles.

<a id="t02"></a>
**T02 — Peers and candidates.** Two different cells are peers if they share a
unit. A candidate is a cell–digit proposition still under consideration. Initial
candidates exclude placed peer values; later candidates also reflect recorded,
valid eliminations. Candidate sets must retain every value supported by an
actual completion. Absence of a pencil mark is not evidence unless the candidate
listing is complete or that omission has a justified derivation. [S0](REFERENCES.md#s0)

<a id="t03"></a>
**T03 — Constraint propagation.** A justified placement removes its digit from
peers; an elimination may make other constraints decisive. Repeat only justified
updates. Distinguish a display filter from a change to this reasoning state.

| Operation | Claim made | What does not follow |
| --- | --- | --- |
| Place a digit | The cell has that value in every completion of the current state. | That the whole puzzle is solved or unique. |
| Eliminate a candidate | That cell–digit assignment occurs in no completion of the current state. | Which remaining value will be placed. |
| Establish an implication | Under a stated premise, a stated consequence follows. | That the premise is true. |
| Use a uniqueness assumption | An argument uses an independently established or explicitly assumed single solution. | That the argument establishes uniqueness. Such techniques are outside the core. |
| Prove uniqueness | Demonstrate one completion exists and no second completion exists. | That a reader can find it with the techniques covered. |
| Exhaustively search | Enumerate complete possibilities, with a declared stopping rule. | That finding one solution proves uniqueness or explains a human deduction. |

## Technique contracts

These are compact mathematical definitions, checked against the author-maintained
sources linked below. They are the canonical conditions referenced by example
requirements; storyboards do not invent candidate states.

<a id="t04"></a>
**T04 — Singles.** Naked: one candidate remains in a cell. Hidden: a missing
digit has exactly one candidate location in a unit, even if that cell lists
other digits. Either justifies placement. A last missing entry is a simple
entry case, not an additional chapter. [S1](REFERENCES.md#s1)

<a id="t05"></a>
**T05 — Locked Candidates.** Pointing: all remaining locations of a missing
digit in a box lie in one row/column; eliminate that digit along the line outside
the box. Claiming: all locations in a line lie in one box; eliminate in that
box outside the line. The source set must be nonempty and complete. Neither
argument identifies which source cell holds the digit. [S2](REFERENCES.md#s2)

<a id="t06"></a>
**T06 — Naked subsets.** In one unit, choose n unsolved cells whose candidate
union contains exactly n digits. Those digits occupy those cells in some order,
so eliminate them from other cells in that unit. Pairs use n=2; triples n=3;
quads n=4. A triple does not require three identical lists. [S3](REFERENCES.md#s3)

<a id="t07"></a>
**T07 — Hidden subsets.** Choose n missing digits whose candidate locations in
one unit are confined to exactly n cells, with each digit represented. Those
cells are reserved for these digits: eliminate other digits there. This is the
dual viewpoint to T06, not an unrelated trick. [S4](REFERENCES.md#s4)

<a id="t08"></a>
**T08 — Basic fish.** For one missing digit, n distinct base rows have all their
nonempty candidate locations within n cover columns. Each base needs one copy;
column uniqueness makes the n copies occupy distinct cover columns. Eliminate
that digit in the cover columns outside the bases. Transpose rows/columns for
the other orientation. n=2 is X-Wing, n=3 Swordfish, n=4 Jellyfish. The proposed
first examples avoid degenerate cases and use two candidates per X-Wing base,
and two or three per Swordfish base; all nine intersections need not be occupied.
An extra base candidate outside the covers invalidates this basic-fish argument.
X-Wing is a fish despite its name. [S5](REFERENCES.md#s5), [S6](REFERENCES.md#s6)

<a id="t09"></a>
**T09 — XY-Wing.** For distinct x,y,z, a pivot with exactly {x,y} sees two
pincers with exactly {x,z} and {y,z}. If the pivot is x, the first pincer is z;
if y, the second is z. Eliminate z from any other cell seeing both pincers.
The target need not see the pivot. Neither pincer need be resolved. This is
local proof by exhaustive cases, not commitment to a guessed branch. [S7](REFERENCES.md#s7)

<a id="t10"></a>
**T10 — XYZ-Wing.** With pivot {x,y,z} and pincers {x,z}, {y,z}, each seeing
the pivot, z occurs in at least one of the three cells. The target must see
all three. It is not enough to reuse the XY-Wing target rule. Retained as an
optional counterexample-driven extension. [S7](REFERENCES.md#s7), [S8](REFERENCES.md#s8)

<a id="t11"></a>
**T11 — Links.** For candidate propositions A and B, a weak relation means
not both true (`A ⇒ not B`); a strong relation means not both false
(`not A ⇒ B`). Do not reverse a weak inference. In the elementary examples,
a conjugate pair (two locations of a missing digit in a unit) or a bivalue
cell supports both relations: exactly one is true. General strong relations
need not mean exactly one. Links are statements about candidates, not arbitrary
lines connecting cells. [S9](REFERENCES.md#s9)

<a id="t12"></a>
**T12 — Simple coloring.** On a connected graph of same-digit conjugate pairs,
assign alternating parity labels. One class is true and the other false in any
completion. A target seeing both classes loses that digit (trap); if two nodes
of one class are peers, that entire class is false (wrap). Do not combine parity
labels from disconnected components without an additional argument. Labels,
not color perception alone, carry the meaning. [S10](REFERENCES.md#s10)

<a id="t13"></a>
**T13 — Alternating Inference Chains.** The bounded core uses distinct candidate
nodes and a justified sequence `A —S— B —W— C —S— … —S— Z`. Starting with A
false forces Z true, so at least one endpoint is true. If a candidate conflicts
weakly with both endpoints, it is false. Use same-digit endpoints for the first
example; internal nodes may change digits through bivalue cells. A strong pair
may supply a weak step only when mutual exclusion is also justified. Exclude
repeated-node loops and grouped/ALS nodes from the first account. [S9](REFERENCES.md#s9),
[S11](REFERENCES.md#s11)

## Dependencies, not difficulty levels

Arrows indicate conceptual prerequisites for our explanation. Editorial order
may visit independent branches in sequence. Uniqueness is parallel context,
not a prerequisite for all eliminations.

```mermaid
flowchart TD
  R[Rules and units T00] --> V[Validity and uniqueness T01]
  R --> C[Peers and sound candidates T02]
  C --> P[Propagation T03]
  P --> S[Singles T04]
  C --> I[Intersections T05]
  C --> N[Groups T06 and T07]
  N --> F[One-digit coverage / fish T08]
  C --> B[Exhaustive local alternatives]
  B --> W[XY-Wing T09]
  W --> Z[XYZ-Wing T10 optional]
  C --> L[Strong and weak relations T11]
  B --> L
  L --> K[Simple coloring T12]
  L --> A[AIC T13]
  W -. familiar short-chain example .-> A
  S --> X[Independent synthesis]
  I --> X
  F --> X
  A --> X
```

Groups provide an explanatory bridge to fish via capacity, but a reader can
understand fish directly from unit constraints. XY-Wing can later be re-read
as a short XY-chain; it does not depend on knowing formal chain notation first.
Coloring is a way to organize particular dependencies, not a necessary
prerequisite to every AIC.

## Scope recommendation and reason

| Status | Material | Educational purpose or reason for omission |
| --- | --- | --- |
| Core | T00–T04; validity/uniqueness distinction | Establish what can legitimately be concluded. |
| Core | Pointing and Claiming | Widen scope through intersecting units without choosing a location. |
| Core | Naked/Hidden Pairs; one substantive triple example and its dual interpretation | Discover reservation by groups; show that identical candidate lists are unnecessary. |
| Core | X-Wing; one sparse Swordfish explanation | Extend capacity from cells to unit coverage; test a geometric generalization rather than memorize shapes. |
| Core | XY-Wing | Introduce necessary conclusions shared by alternatives. |
| Core | Strong/weak links; one simple coloring trap; one short AIC | Make dependencies explicit and unify earlier reasoning. Reading and explaining a supplied chain is the core aim. |
| Optional within the initial work | Additional hidden-triple practice, XYZ-Wing, color wrap, independent AIC construction | Deepen a concept if the extra cognitive load earns its place. |
| Deferred beyond the core | Quads, Jellyfish | Larger instances offer less new conceptual value than their visual load costs. Mapped, not given dedicated storyboards. |
| Deferred extensions | W-Wing, longer XY-chains, multi-coloring, grouped chains, ALS, loops, finned/Sashimi/complex fish | Related patterns are acknowledged; cataloging them would displace the central journey. |
| Excluded from initial core | Unique Rectangles/BUG and other uniqueness-dependent solving tricks | Avoid mixing assumed uniqueness with constraint-only arguments. Discussing uniqueness itself remains essential. |
| Optional digressions | History, symmetry, completed-grid count, minimum-clue theorem | Context and wonder, not prerequisite lectures. The concrete two-completion comparison is recommended; the theorem's computational details are optional. |
| Later extensions | Latin squares, graph coloring, constraint satisfaction, complexity, automated solving | Broaden perspective after the main argument. Complexity claims must distinguish generalized problem families from fixed 9×9 puzzles. |

No technique is claimed to be necessary for every puzzle. When a chapter says
an earlier lens is insufficient, it refers to a deliberately selected teaching
state or to what has been shown, not a universal impossibility claim.
