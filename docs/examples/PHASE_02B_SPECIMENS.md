# Phase 02B specimen certificates

Date: 2026-12-06. These are laboratory fixtures, not a production solver or an
approved chapter sequence. Executable audits: `src/lab/specimens.test.ts`;
run `npm test`. No test search code is shipped in the browser bundle.

## EX-N01-LAB — a constructed naked single

Purpose: NS-B01/B02, visual comparison, motion, and the short discovery passage.
Standard 9×9 rules with 3×3 boxes. Constructed in this phase by retaining a
subset of the verified EX-P04 completion. It is **not** a later solving state
of the original EX-P04 puzzle. Original constructor of EX-P04 remains unknown.

Initial clues:

```text
600700010
080010006
005063800
900050080
568207091
001090600
010470060
800009003
004030100
```

No prior placements or eliminations. Candidate sets are the complement of
placed peer digits, recomputed for every blank. The complete board is always
available; pencil view shows every candidate. Filtering changes opacity only;
accessible cell labels and the selected-cell readout retain complete sets.

Target r5c5 admits only 4. Row 5 excludes 1 (r5c9), 2 (r5c4), 5 (r5c1),
6 (r5c2), 7 (r5c6), 8 (r5c3), 9 (r5c8); column 5 excludes 3 (r9c5).
There can be additional witnesses; the interface lists all relevant givens.
Prerequisites: digits 1–9 occur once in each row, column, and box.
Conclusion: r5c5 = 4, a naked single. An underlined italic digit distinguishes
the derived placement; peer candidates are recomputed after placement.

V1: the stored EX-P04 completion satisfies every clue and all 27 units.
V2: an independently unit-based calculation checks every candidate against the
application's peer-based calculation. V3: every excluded digit has a real peer
witness; forbidding the claimed 4 yields zero completions with exhausted search.
A completion is known and the bounded search confirms satisfiability. No
uniqueness or human difficulty claim is made for this constructed specimen.
There is no need to identify the original puzzle's unique solution to justify
this placement. The beginner-facing scene is a guided investigation, not an
independent learning assessment.

## EX-N02-LAB — a hidden single in EX-P04

Purpose: NS-B03, comparing complete candidate lists with the digit-location view.
Use the exact original EX-P04 givens, with no prior placements/eliminations.
Input and completion: [EX-P04 record](EX-P04_VERIFICATION.md).

Target r4c6 has candidates {1,2,3,8}. In **row 4**, the complete support for
digit 1 is {r4c6}. The missing row digit 1 therefore belongs there. This is a
hidden single; a filtered view does not create that conclusion. All nine cells
in the row and full grid are inspectable.

V1/V2: independent completion/unit/candidate checks. V3: audit the entire row,
not just the target; forbidding 1 at r4c6 yields zero completions with exhausted
search. V5: this phase repeats a full MRV enumeration, returning exactly one
completion and exhausting the search. Phase 01 separately cross-checked this
specimen using exact cover. Search stops after two solutions for nonunique
inputs; it never reports uniqueness from a truncated search.

## EX-F01-SCHEMA — two rows reserve two columns

Purpose: GE-B01/B02/B04, grammar/geometry comparison. This is a **conditional
one-digit model, not a full playable puzzle**. It is not a claimed embedding
of EX-F01 into either concrete fixture. Only digit 7 is represented; no dense
candidate cloud or unverified complete grid is invented.

Premises: each of rows 2 and 7 requires one 7; all support for 7 in row 2 is
{r2c3,r2c8}, and all support in row 7 is {r7c3,r7c8}. Each column can contain
at most one 7. Other rows' complete supports are unspecified. Displayed external
targets are r4c3, r5c8, r9c3. No prior history is asserted.

V3: enumerate the two compatible assignments of columns to the two rows:
(3,8), (8,3). Each consumes columns 3 and 8. Therefore all displayed external
targets lose 7. Neither diagonal is selected as fact. Transitions preserve
candidate coordinates; fading grid lines are a filter, crossing a target is a
logical elimination. The interpolation is a presentation of a proof already
supported by the premises, not a gradually changing truth value.

Near-miss: add r2c7. The assignment (7,8) satisfies both row obligations and
column non-repetition while leaving column 3 unreserved. Another assignment
(7,3) leaves column 8 unreserved. Thus this two-column argument no longer
establishes any displayed elimination. No claim is made that every candidate
is globally feasible or that no other Sudoku technique could apply.

## Reproduction and limits

Nine added Vitest certificates check completion/clues, independently reconstructed
candidates, eight witnesses, hidden-single row support, post-placement propagation,
global counterfactual searches, original uniqueness, fish assignment coverage,
and a near-miss countermodel. Together with seven bootstrap tests: 16 passing.
The MRV search is confined to tests and these fixtures; no general engine UI,
fixture generator, arbitrary solver API, or production renderer is introduced.
