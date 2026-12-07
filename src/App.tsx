import { useMemo, useState } from 'react'
import { candidates as cellCandidates, COMPLETION, forcedSingles, HIDDEN_GRID, MINI_GRID, PRACTICE_GRID, SINGLE_GRID, TARGET, coordinate } from './lab/specimens'

const puzzle17 = '000000010400000000020000000000050407008000300001090000300400200050100000000806000'.split('').map(Number)
const completion17 = '693784512487512936125963874932651487568247391741398625319475268856129743274836159'.split('').map(Number)
const alternate16 = '865942173493761852127583964639258417548617329271394586386475291754129638912836745'.split('').map(Number)
const practiceSolution = COMPLETION
const symbols = ['●', '▲', '■', '◆']

function Grid({ values, givens, focus = [], onCell, label, compact = false }: { values: readonly number[]; givens?: readonly number[]; focus?: number[]; onCell?: (index: number) => void; label: string; compact?: boolean }) {
  return <div className={`sudoku-grid${compact ? ' compact-grid' : ''}`} role={onCell ? 'group' : 'img'} aria-label={label}>
    {values.map((value, i) => {
      const className = `sudoku-cell${givens?.[i] ? ' given' : ''}${focus.includes(i) ? ' focus-cell' : ''}${onCell ? ' cell-button' : ''}`
      const content = value || ''
      return onCell
        ? <button key={i} type="button" className={className} onClick={() => onCell(i)} aria-label={`Row ${Math.floor(i / 9) + 1}, column ${i % 9 + 1}${value ? `, ${value}` : ', empty'}`}>{content}</button>
        : <span key={i} className={className} aria-hidden="true">{content}</span>
    })}
  </div>
}

function MiniPuzzle() {
  const [values, setValues] = useState(MINI_GRID)
  const [selected, setSelected] = useState(1)
  const [note, setNote] = useState('Choose an empty square, then try a symbol.')
  const peers = useMemo(() => values.map((_, i) => i !== selected && arePeers16(i, selected)), [selected, values])
  function chooseCell(i: number) { if (MINI_GRID[i] === 0) setSelected(i) }
  function place(n: number) {
    if (MINI_GRID[selected] !== 0) return
    const conflict = values.some((v, i) => i !== selected && v === n && arePeers16(i, selected))
    if (conflict) { setNote('That symbol already appears in this square’s row, column, or box.'); return }
    const next = values.slice(); next[selected] = n; setValues(next)
    setNote(next.every(Boolean) ? 'Every row, column, and box now contains each symbol once.' : 'This placement fits. The same three relationships govern every empty square.')
  }
  function reset() { setValues(MINI_GRID); setNote('Choose an empty square, then try a symbol.') }
  return <div className="mini-scene">
    <div className="mini-board-wrap"><div className="mini-grid" role="group" aria-label="Interactive four by four Sudoku">
      {values.map((value, i) => <button key={i} type="button" onClick={() => chooseCell(i)} className={`mini-cell${MINI_GRID[i] ? ' given' : ''}${selected === i ? ' selected' : ''}${peers[i] ? ' peer' : ''}`} aria-label={`Row ${Math.floor(i / 4) + 1}, column ${i % 4 + 1}${value ? `, ${symbols[value - 1]}` : ', empty'}`}>{value ? symbols[value - 1] : ''}</button>)}
    </div><p className="symbol-key">{symbols.map((s, i) => <span key={s}>{s} <b>{i + 1}</b></span>)}</p></div>
    <div className="mini-controls"><p>Each symbol appears once in every row, column, and 2 × 2 box.</p><div className="symbol-buttons" aria-label="Choose a symbol">{symbols.map((s, i) => <button type="button" key={s} onClick={() => place(i + 1)}>{s}</button>)}</div><p className="live-note" aria-live="polite">{note}</p><button className="text-button" type="button" onClick={reset}>Start over</button></div>
  </div>
}
function arePeers16(a: number, b: number) { return a !== b && (Math.floor(a / 4) === Math.floor(b / 4) || a % 4 === b % 4 || (Math.floor(Math.floor(a / 4) / 2) === Math.floor(Math.floor(b / 4) / 2) && Math.floor((a % 4) / 2) === Math.floor((b % 4) / 2))) }
function arePeers9(a: number, b: number) { return a !== b && (Math.floor(a / 9) === Math.floor(b / 9) || a % 9 === b % 9 || (Math.floor(Math.floor(a / 9) / 3) === Math.floor(Math.floor(b / 9) / 3) && Math.floor((a % 9) / 3) === Math.floor((b % 9) / 3))) }

function ClueComparison() {
  const [mode, setMode] = useState<'puzzle' | 'unique' | 'alternate'>('puzzle')
  const shown = mode === 'puzzle' ? puzzle17 : mode === 'unique' ? completion17 : alternate16
  const givens = mode === 'puzzle' ? puzzle17 : undefined
  return <div className="comparison-scene">
    <div className="comparison-copy"><p className="count-display">{mode === 'alternate' ? '16' : '17'} <span>clues</span></p><p>{mode === 'alternate' ? 'With the clue at r1c8 removed, more than one completed grid fits.' : mode === 'unique' ? 'This is the only completed grid that fits all 17 clues.' : 'Only 17 of the 81 cells are filled. The original puzzle has exactly one solution.'}</p><div className="choice-row" role="group" aria-label="Inspect the clue puzzle and its completions"><button aria-pressed={mode === 'puzzle'} onClick={() => setMode('puzzle')}>Clues</button><button aria-pressed={mode === 'unique'} onClick={() => setMode('unique')}>One completion</button><button aria-pressed={mode === 'alternate'} onClick={() => setMode('alternate')}>After removing r1c8</button></div><p className="comparison-note" aria-live="polite">{mode === 'alternate' ? 'Both this grid and the original completion obey the remaining clues. The removed 1 at r1c8 distinguished them.' : mode === 'unique' ? 'Every row, column, and box contains 1–9 once; every clue is preserved.' : 'The clues are fixed. Select a view to compare what they allow.'}</p></div>
    <div className="comparison-grid"><Grid values={shown} givens={givens} focus={mode === 'alternate' ? [7] : []} label={mode === 'puzzle' ? 'The 17 clue Sudoku puzzle' : mode === 'unique' ? 'A valid completion of the 17 clue puzzle' : 'A valid alternative after removing the clue at row 1 column 8'} /><p className="grid-caption">{mode === 'puzzle' ? '17 clues · 64 empty cells' : mode === 'unique' ? 'The unique completion' : 'A second completion of the 16 clue puzzle'}</p></div>
  </div>
}

function CandidateScene({ hidden = false }: { hidden?: boolean }) {
  const grid = hidden ? HIDDEN_GRID : SINGLE_GRID
  const target = hidden ? 32 : TARGET
  const [showReasons, setShowReasons] = useState(false)
  const [placed, setPlaced] = useState(false)
  const [inspected, setInspected] = useState<number | null>(null)
  const remaining = cellCandidates(grid, target)
  const targetCandidates = hidden ? [1, 2, 3, 8] : remaining
  const witnesses: Record<number, number> = { 1: 44, 2: 39, 3: 76, 5: 36, 6: 37, 7: 41, 8: 38, 9: 43 }
  const focus = hidden ? [27, 28, 29, 30, 31, 32, 33, 34, 35] : placed ? Array.from({ length: 81 }, (_, i) => i).filter(i => i === target || arePeers9(i, target)) : [target, ...(inspected !== null && witnesses[inspected] !== undefined ? [witnesses[inspected]!] : [])]
  const consequenceCells = !hidden && placed ? Array.from({ length: 81 }, (_, i) => i).filter(i => grid[i] === 0 && arePeers9(i, target) && cellCandidates(grid, i).includes(4)) : []
  return <div className="candidate-scene">
    <div className="candidate-grid-wrap"><Grid values={grid.map((v, i) => placed && i === target ? (hidden ? 1 : 4) : v)} givens={grid} focus={focus} label={hidden ? 'Sudoku grid with row four highlighted' : 'Sudoku grid with the central cell highlighted'} /><p className="grid-caption">{hidden ? 'The highlighted row' : 'The centre cell · r5c5'}</p></div>
    <div className="candidate-reading">
      {hidden ? <><p className="candidate-kicker">A change of viewpoint</p><h3>Where can 1 go in this row?</h3><p>The target cell still allows {targetCandidates.join(', ')}. But row 4 has only one place for 1: r4c6.</p><button className="action-button" onClick={() => setShowReasons(!showReasons)} aria-expanded={showReasons}>{showReasons ? 'Hide row locations' : 'Show every location for 1'}</button>{showReasons && <div className="reason-panel"><p>Scan all nine cells in row 4. A 1 is blocked by peers in eight; the remaining location is <strong>r4c6</strong>.</p><div className="location-strip" aria-label="Only the sixth cell in row four can contain 1">{[1,2,3,4,5,6,7,8,9].map(n => <span key={n} className={n === 6 ? 'location-yes' : ''}>{n === 6 ? '1' : '×'}</span>)}</div></div>}{placed && <p className="live-note">r4c6 = 1. Its row peers now exclude 1.</p>}<button className="text-button" onClick={() => setPlaced(!placed)}>{placed ? 'Undo placement' : 'Place 1 at r4c6'}</button><p className="term-note">This is a <strong>Hidden Single</strong>: a digit has one possible location in a unit, even though its cell allows other digits.</p></> : <><p className="candidate-kicker">A cell, seen from its neighbours</p><h3>What can still fit?</h3><p>Row 5 already contains 1, 2, 5, 6, 7, 8, and 9. Column 5 contains 3. Only one digit remains.</p><div className="candidate-choice" aria-label="Candidate digits for r5c5">{[1,2,3,4,5,6,7,8,9].map(d => <button type="button" key={d} className={`${remaining.includes(d) ? 'candidate-kept' : 'candidate-removed'}${inspected === d ? ' candidate-inspected' : ''}`} onClick={() => setInspected(inspected === d ? null : d)} aria-label={remaining.includes(d) ? `${d} remains possible` : `${d} ruled out; inspect a peer witness`}>{d}</button>)}</div>{inspected !== null && <p className="live-note" aria-live="polite">{inspected === 4 ? '4 remains possible; no peer contains it.' : `${inspected} is already at ${coordinate(witnesses[inspected]!)}.`}</p>}<button className="action-button" onClick={() => setShowReasons(!showReasons)} aria-expanded={showReasons}>{showReasons ? 'Hide the constraints' : 'Inspect the constraints'}</button>{showReasons && <div className="reason-panel"><p>Select a crossed-out digit to locate its witness. Row 5 accounts for 1 at r5c9, 2 at r5c4, 5 at r5c1, 6 at r5c2, 7 at r5c6, 8 at r5c3, and 9 at r5c8. Column 5 accounts for 3 at r9c5.</p><p>Each witness shares a row, column, or box with r5c5. The remaining value is 4.</p></div>}{placed && <p className="live-note">r5c5 = 4. Now its row, column, and box all contain 1–9 exactly once.</p>}<button className="text-button" onClick={() => setPlaced(!placed)}>{placed ? 'Undo placement' : 'Place 4 at r5c5'}</button><p className="term-note">When a cell has one candidate, it is a <strong>Naked Single</strong>.</p></>}
      {!hidden && placed && <p className="reason-panel">After placement, 4 leaves the candidates at {consequenceCells.map(coordinate).join(', ')}. Each of these cells shares at least one unit with r5c5.</p>}
    </div>
  </div>
}

function Practice() {
  const [selected, setSelected] = useState<number | null>(null)
  const [answer, setAnswer] = useState<number | null>(null)
  const [feedback, setFeedback] = useState('Choose a blank cell to inspect its candidates.')
  const singleReasons = useMemo(() => forcedSingles(PRACTICE_GRID), [])
  const options = selected === null ? [] : cellCandidates(PRACTICE_GRID, selected)
  function submit(d: number) {
    if (selected === null) return
    const reason = singleReasons.get(selected)
    if (reason && d === reason.digit && d === practiceSolution[selected]) {
      setAnswer(selected)
      setFeedback(reason.kind === 'cell'
        ? `r${Math.floor(selected / 9) + 1}c${selected % 9 + 1} = ${d}. Its peers rule out ${[1,2,3,4,5,6,7,8,9].filter(n => n !== d).join(', ')}.`
        : `r${Math.floor(selected / 9) + 1}c${selected % 9 + 1} = ${d}. In ${reason.unit}, ${d} has only this possible location.`)
    } else if (reason) setFeedback(`${d} fits this cell’s peer constraints, but ${reason.digit} has only one possible location in ${reason.kind === 'unit' ? reason.unit : 'the selected cell'}. That relationship forces ${reason.digit} here.`)
    else setFeedback(`${d} fits this cell’s peer constraints. It does not by itself prove a forced move; look for a cell with one candidate or a digit with one location in a row, column, or box.`)
  }
  return <div className="practice-scene"><div><Grid values={PRACTICE_GRID.map((v, i) => answer === i ? practiceSolution[i]! : v)} givens={PRACTICE_GRID} focus={selected === null ? [] : [selected]} onCell={i => { if (!PRACTICE_GRID[i]) { setSelected(i); setAnswer(null); setFeedback(`Candidates at ${coordinate(i)}: ${cellCandidates(PRACTICE_GRID, i).join(', ') || 'none'}.`) } }} label="Fresh Sudoku practice grid" /><p className="grid-caption">Select any empty cell; more than one deduction may be available.</p></div><div className="practice-controls"><h3>{selected === null ? 'Find a value that is forced.' : `Candidates at ${coordinate(selected)}`}</h3>{selected !== null && <div className="practice-digits">{options.map(d => <button key={d} onClick={() => submit(d)}>{d}</button>)}</div>}<p className="live-note" aria-live="polite">{feedback}</p>{answer !== null && <button className="text-button" onClick={() => { setAnswer(null); setSelected(null); setFeedback('Choose another blank cell to inspect its candidates.') }}>Continue inspecting</button>}<p className="term-note">A candidate is removed by a rule, not hidden for emphasis. Filtering the view would leave the full set of possible values unchanged.</p></div></div>
}

export function App() {
  return <main className="longread">
    <a className="skip-link" href="#opening">Skip to the story</a>
    <header className="opening" id="opening"><Grid values={puzzle17} givens={puzzle17} compact label="A Sudoku puzzle with 17 clues and 64 empty cells" /><div className="opening-title"><h1>What a grid<br />can tell us</h1><p className="opening-deck">A journey from a handful of clues to a certainty hidden in the spaces between them.</p><a href="#prologue" className="continue-link">Begin <span aria-hidden="true">↓</span></a></div></header>

    <section className="prologue-intro story-section" id="prologue"><p className="section-mark">Sudoku</p><div className="prose"><h2>A puzzle with no arithmetic</h2><p>Sudoku looks numerical, but its digits do no calculating. Replace them with four shapes in a small grid and the puzzle still works. What matters is where a mark can sit in relation to the others.</p></div><MiniPuzzle /><div className="prose prose-offset"><p>In the familiar 9 × 9 puzzle, each row, each column, and each 3 × 3 box contains the digits 1 through 9 exactly once. A filled square belongs to three groups at the same time. Each group quietly limits its neighbours.</p><p>The digits could be nine distinct symbols. Their size and arithmetic value are irrelevant; their distinctness is enough.</p></div></section>

    <section className="history-section story-section"><div className="prose"><p className="section-mark">A route across print</p><h2>Number Place travels</h2><p>The modern puzzle appeared as <em>Number Place</em> in a US puzzle magazine in 1979. Howard Garns is generally credited as its creator. In 1984, Japanese publisher Nikoli introduced it to readers in Japan and gave it the shorter name Sudoku.</p><p>Nikoli later made symmetrical clue placement a publishing convention: the printed givens often balance around the centre. That symmetry shapes the page, not the rules. Sudoku reached a much wider newspaper audience after <em>The Times</em> began publishing it in 2004, helped by puzzles supplied by Wayne Gould.</p><p>Across that journey, the same small set of relationships stayed intact.</p></div><div className="history-figure" aria-label="Three dates in the publication history"><div><span>1979</span><p>Number Place<br />United States</p></div><i /><div><span>1984</span><p>Sudoku<br />Japan</p></div><i /><div><span>2004</span><p>Newspaper<br />circulation widens</p></div></div></section>

    <section className="clue-section story-section"><div className="prose"><p className="section-mark">Seventeen marks</p><h2>How little can choose one answer?</h2><p>A standard Sudoku has 81 cells. This puzzle begins with just 17 clues. Those clues select exactly one completed grid from an enormous space of possibilities.</p><p>Seventeen is the minimum: no standard 9 × 9 Sudoku with 16 clues has a unique solution. The result comes from an exhaustive computer proof. It does not mean every 17-clue puzzle is unique, or that clue count tells us how hard a puzzle will be.</p></div><ClueComparison /><p className="prose footnote">Remove the 1 at r1c8. Two different completed grids now satisfy every remaining clue. One is shown here; the original completion is another. A second witness is enough to show that the reduced puzzle no longer determines a unique answer.</p><div className="prose bridge-copy"><p>Even before a digit is written, the rest of the grid has already narrowed what can happen there. Let’s stay with one empty square long enough to see how.</p></div></section>

    <div className="chapter-opening" aria-label="間"><span lang="ja">間</span></div>

    <section className="chapter-start story-section"><div className="prose"><p className="section-mark">A blank, surrounded</p><h2>How can absence of possibilities establish certainty?</h2><p>Look at the centre square, r5c5. Its row already uses seven digits. Its column uses another. Between them, the surrounding grid accounts for eight of the nine possibilities.</p><p>We can trace each one to a placed peer. When every value but one has a reason to be absent, the remaining value is certain.</p></div></section>

    <section className="single-section story-section"><CandidateScene /></section>

    <section className="propagation-section story-section"><div className="prose"><p className="section-mark">A consequence moves outward</p><h2>One placement changes its neighbourhood.</h2><p>Place 4 at r5c5. Every other empty square in row 5, column 5, and the centre box can no longer contain 4. Their candidate sets shrink. The value in r5c5 is a Naked Single; the new exclusions are consequences of that placement.</p><p>A visual filter can make a digit easier to inspect, but it does not change what is possible. Only a justified placement or deduction removes a candidate.</p></div><div className="propagation-line" aria-label="A placed 4 constrains its row, column, and box"><span>4</span><i /><i /><i /></div></section>

    <section className="hidden-section story-section"><div className="prose"><p className="section-mark">Turn the question around</p><h2>Ask where a digit can go.</h2><p>A cell may have several candidates, while one digit has only a single place in its row, column, or box. The centre of attention shifts: from the possibilities within a cell to the possible locations of one digit.</p></div><CandidateScene hidden /></section>

    <section className="practice-section story-section"><div className="prose"><p className="section-mark">Try the view elsewhere</p><h2>Make a case for one move.</h2><p>This is a different grid. Select an empty cell and inspect its candidates. You may find a cell with one possibility, or a digit with one place in its row. Choose a value only when the relationships justify it. Several deductions are available.</p></div><Practice /></section>

    <section className="ending-section story-section"><div className="prose"><p className="section-mark">Beyond one square</p><h2>A local certainty depends on a wider view.</h2><p>A row, column, and box meet at one cell. But deductions can also travel between cells that do not share a unit. The next step is to see a local region through the possibilities elsewhere in the grid.</p></div></section>
    <div className="chapter-opening next-opening" aria-label="借景"><span lang="ja">借景</span></div>

    <footer className="sources"><h2>Sources</h2><p>Historical dates and accounts: <a href="https://www.nikoli.co.jp/en/puzzles/sudoku/">Nikoli, “Sudoku”</a>; <a href="https://us.macmillan.com/books/9781250062192/willshortzpresentssudokuandasnack/">Will Shortz, “How It All Began”</a>; <a href="https://www.news.co.uk/our-history/history-the-times/">The Times history</a>; <a href="https://time.com/collections/the-2006-time-100/7376371/wayne-gould/">TIME, Wayne Gould</a>.</p><p>Minimum clue result: <a href="https://arxiv.org/abs/1201.0749">McGuire, Tugemann &amp; Civario, <em>There is no 16-Clue Sudoku</em></a>. Puzzle completions and deduction states were independently checked for this work.</p></footer>
  </main>
}
