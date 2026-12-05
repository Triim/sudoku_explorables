# EX-P04 — Verification of the supplied 17-clue specimen

Status: mathematical fixture checked on 2026-12-05; proposed narrative use is
not approved final placement. Provenance: grid supplied in the author's Phase 01
brief. Original puzzle constructor/publication is unknown; no attribution is
invented. This is a verification record, not a general Sudoku engine.

## Input and result

Standard 9×9 Sudoku, 3×3 boxes, zero denotes an empty cell. Input has 17 givens
and 64 blanks, with no duplicate given in a unit.

```text
000000010
400000000
020000000
000050407
008000300
001090000
300400200
050100000
000806000
```

SHA-256 of the 81-digit string without whitespace:
`0a54bbe9e711b6a82d751c72432b42f64d1da4c9f4e589dc37f1972901ee34e5`.

Two separately encoded enumerations found exactly **one** completion and
exhausted their remaining search. Its completed grid is:

```text
693784512
487512936
125963874
932651487
568247391
741398625
319475268
856129743
274836159
```

## Remove one clue

Set **r1c8 = 1** back to blank; retain every other given. This is a 16-clue
state. Both methods found at least two distinct valid completions. Their
ambiguity searches stopped after two; **no exact total is claimed**.
The original completion above remains valid. Two additional returned witnesses
are recorded below, so at least three completions are known when that original
completion is included. This does not claim that there are only three.

Witness A:

```text
865942173
493761852
127583964
639258417
548617329
271394586
386475291
754129638
912836745
```

Witness B:

```text
867942153
493561872
125783964
639258417
548617329
271394586
386475291
754129638
912836745
```

For a reader-facing comparison, the original completion plus one alternate may
better show what the removed clue rules out; the final selection is open. The
alternates have different values at r1c8 and do not satisfy the removed clue.
Every displayed completion was checked against all 27 units and the retained
givens. Distinctness was checked by comparing all 81 entries.

## Reproduction method and limits

A one-off Python standard-library research script ran outside the repository;
no dependency or solver code is added to the application. For an independent
repeat, use the input above and the following two finite formulations:

1. **Cell backtracking with minimum remaining values:** recompute allowable
   digits from peers, choose a blank with the fewest options, try each option,
   reject a branch with no option, and enumerate complete assignments. Continue
   until all branches are exhausted or two solutions have been found.
2. **Exact cover / Algorithm X:** a placement (r,c,d) covers four requirements:
   one value for its cell, one occurrence of d in its row, one in its column,
   and one in its box. There are 324 requirements and at most 729 placement
   rows. Restrict clue cells to their given value, choose the uncovered
   requirement with fewest rows, and exhaust compatible choices, with the
   same two-solution stopping criterion.
3. Independently validate each returned grid by set equality with digits 1–9
   in each row, column, and box, then compare every nonzero input digit.
4. A single returned solution certifies uniqueness only if the search is
   exhausted. Two different valid solutions suffice to disprove uniqueness.

Run results (node counts describe this run, not performance requirements):

| Input | MRV recursive calls | Exact-cover recursive calls | Finding |
| --- | ---: | ---: | --- |
| Original | 6520 | 82 | 1 solution; both searches exhausted. |
| Remove r1c8 | 82 | 96 | Each stopped after 2 distinct solutions. |

As an additional bounded check, the MRV search tried each of the 17 single-clue
removals and found two completions for every resulting grid. That check supports
minimality of this specimen; it is not the universal minimum-clue proof.
The research script's SHA-256 was
`b9491cd7618148bf3602c58489256a4ad4711a0352b825ca2510e660ab76f04c`;
the inputs, witnesses, formulations, and stopping rules above are the durable
record, rather than a dependency on a temporary script path.

No claim is made about solving difficulty, a human technique path, or suitability
for teaching later fish/wings/chains. Those require separate example selection.
The universal theorem remains sourced in REFERENCES.md, M1.
