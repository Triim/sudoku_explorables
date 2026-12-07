# EX-N03 — Independent single deductions

Status: constructed for Phase 03 and checked against the stored completion.
This is a fresh 22-clue subset; no technique path or uniqueness claim is made.
Zero denotes an empty cell.

```text
003000010
400000000
005900004
032050080
000007000
741300620
000005000
000009040
000800050
```

The checked completion is the Phase 01 EX-P04 completion. Every given matches
it, each given set has no repeated digit in any row, column, or box, and the
stored completion contains 1–9 once in all 27 units.

Two distinct single deductions are available without preselecting a target:

- **r6c6 = 8, naked single.** Its candidate set from all placed row, column,
  and box peers is exactly `{8}`.
- **r6c9 = 5, hidden single in row 6.** The cell allows `{5, 9}`, while 5 has
  only one candidate location in row 6: r6c9. Choosing 9 fits the cell's
  immediate peers, but it does not satisfy the row's obligation to contain 5.

The interaction enumerates cell candidates from placed peers and independently
checks all row, column, and box locations for missing digits. It accepts a
placement only when that local proof exists and matches the stored valid
completion. Other peer-compatible values receive an explanation of the missing
unit obligation rather than being described as peer conflicts. Candidate marks
are computed from the current initial state; the scene does not claim to be a
general solver or to enumerate all globally extendable values.

Executable checks: `src/lab/specimens.test.ts`, including candidate
reconstruction independent of the application helper, both deductions, and
the reason attached to every accepted single.
