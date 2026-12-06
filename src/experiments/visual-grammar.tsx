import { queryChoice } from '../lab/query'
import { Geometry } from '../lab/motion-figures'
import { useState } from 'react'
import { Board, SpecimenNote, Variants } from '../lab/shared'
import { candidates, coordinate, DIGITS, HIDDEN_GRID, HIDDEN_TARGET, SINGLE_GRID, TARGET, witnesses } from '../lab/specimens'

export default function VisualGrammar() {
  const variant = queryChoice('variant', ['pencil', 'ledger'], 'pencil')
  const scene = queryChoice('scene', ['single', 'hidden', 'geometry'], 'single')
  const hidden = scene === 'hidden'
  const grid = hidden ? HIDDEN_GRID : SINGLE_GRID
  const [selected, setSelected] = useState(hidden ? HIDDEN_TARGET : TARGET)
  const [filter, setFilter] = useState(0)
  const [digit, setDigit] = useState(1)
  const [placed, setPlaced] = useState(false)
  const [escape, setEscape] = useState(false)
  const [proof, setProof] = useState(false)
  const effective = placed ? grid.map((v, i) => i === TARGET ? 4 : v) : grid
  const available = candidates(effective, selected)
  const reasons = witnesses(effective, selected, digit)
  if (scene === 'geometry') return <div className="visual-lab">
    <Variants value={variant} items={[["pencil", "01 / Candidate atlas"], ["ledger", "02 / Exclusion ledger"]]}/>
    <Variants value={scene} param="scene" items={[["single", "Negative Space / cell"], ["hidden", "Negative Space / digit"], ["geometry", "Hidden Geometry / schema"]]}/>
    <section className="grammar-geometry"><p className="kicker">形 / A shape is not yet a reason</p><h2>{variant === 'pencil' ? 'Read the positions.' : 'Read the obligations.'}</h2>
      {variant === 'pencil' ? <Geometry progress={proof ? 1 : 0} escape={escape}/> : <div className="unit-ledger"><div><span>ROW 2</span><strong>c3 / c8{escape ? ' / c7' : ''}</strong><p>One 7 must go here.</p></div><div><span>ROW 7</span><strong>c3 / c8</strong><p>One 7 must go here.</p></div><div className="ledger-consequence"><span>{escape ? 'THREE COLUMNS AVAILABLE' : 'TWO ROWS → TWO COLUMNS'}</span><strong>{escape ? 'An escape route.' : 'c3 + c8 reserved.'}</strong><p>{escape ? 'r2c7 and r7c8 leave c3 unreserved; r2c7 and r7c3 leave c8 unreserved.' : 'Each column admits at most one 7. Both columns are needed, whichever diagonal holds.'}</p></div></div>}
      <button className="text-button" onClick={() => setProof(!proof)}>{proof ? 'Return to the premises' : 'Show the consequence'}</button>
      <p className="logic-note" aria-live="polite">{escape ? 'The additional r2c7 defeats this argument. No displayed target is crossed out.' : proof ? 'Exclude 7 at r4c3, r5c8 and r9c3. The two base rows already reserve both columns.' : 'All 7-support in rows 2 and 7 is shown. Other digits are outside this model; they have not been eliminated.'}</p>
      <button className="text-button" aria-pressed={escape} onClick={() => setEscape(!escape)}>{escape ? 'Restore the premise' : 'Add an extra candidate at r2c7'}</button>
    </section><p className="specimen-note">EX-F01-SCHEMA · Conditional one-digit model, not a playable puzzle or verified full-grid embedding. Only base-row support is complete. The same premises and targets appear in both encodings. Crosses denote logical elimination; subdued grid lines denote filtering.</p>
  </div>
  return <div className="visual-lab">
    <Variants value={variant} items={[["pencil", "01 / Candidate atlas"], ["ledger", "02 / Exclusion ledger"]]}/>
    <Variants value={scene} param="scene" items={[["single", "Negative Space / cell"], ["hidden", "Negative Space / digit"], ["geometry", "Hidden Geometry / schema"]]}/>
    <div className={`grammar-stage grammar-${variant}`}>
      <div className="stage-heading"><p className="kicker">間 / A vocabulary of possibility</p><h2>{variant === 'pencil' ? 'Everything that may be.' : 'An absence with a reason.'}</h2></div>
      <figure><Board grid={grid} selected={selected} onSelect={setSelected} notes={variant === 'pencil'} focusDigit={filter} witnessDigit={digit} placed={placed}/><figcaption>Bold = given · inset outline = selected · tinted band = peer · ring = peer witness{placed ? ' · underlined = derived' : ''}</figcaption></figure>
      <div className="grammar-detail"><p className="coordinate">{coordinate(selected)}</p><h3>{effective[selected] ? `${placed && selected === TARGET ? 'Derived' : 'Given'} ${effective[selected]}` : `${available.length} surviving ${available.length === 1 ? 'possibility' : 'possibilities'}`}</h3>
        <p className="candidate-list">{effective[selected] ? `Fixed value: ${effective[selected]}` : `Candidates: ${available.join(' · ')}`}</p>
        <p>Inspect a digit. Its exclusions stay attached to their evidence.</p>
        <div className="digit-strip">{DIGITS.map(d => <button key={d} aria-pressed={digit === d} onClick={() => setDigit(d)} aria-label={`Inspect digit ${d}`}>{d}</button>)}</div>
        <div className="evidence" aria-live="polite"><strong>{digit} {effective[selected] ? '· fixed clue' : available.includes(digit) ? '· survives peer constraints' : '× excluded'}</strong><p>{effective[selected] ? 'Select an empty cell to inspect candidates.' : reasons.length ? `Already present at ${reasons.map(coordinate).join(', ')}. These cells share a row, column or box with ${coordinate(selected)}.` : 'No given peer contains this digit. This alone does not prove a placement.'}</p></div>
        {variant === 'ledger' && !effective[selected] && <ol className="exclusion-ledger">{DIGITS.map(d => <li key={d} className={available.includes(d) ? 'survives' : ''}><span>{available.includes(d) ? d : <s>{d}</s>}</span><span>{available.includes(d) ? 'still possible' : `excluded by ${witnesses(effective, selected, d).map(coordinate).join(' · ')}`}</span></li>)}</ol>}
        <label className="filter-control">Visual filter <select aria-label="Visual filter" value={filter} onChange={e => setFilter(Number(e.target.value))}><option value={0}>All digits</option>{DIGITS.map(d => <option key={d} value={d}>Only {d}</option>)}</select></label>
        <p className="small-note">{filter ? `Other digits are visually subdued, not eliminated. Full candidate sets remain in cell labels.` : 'Filtering changes attention; it never changes the candidates.'}</p>
        {!hidden && <button className="text-button" onClick={() => {setSelected(TARGET); setPlaced(!placed)}}>{placed ? 'Undo derived 4' : 'Show the justified 4 at r5c5'}</button>}
        {hidden && <p className="logic-note">In row 4, only r4c6 admits 1, although that cell admits 1, 2, 3, 8. The row needs a 1: a hidden single. Set the filter to 1 and inspect the whole row.</p>}
      </div>
    </div><SpecimenNote hidden={hidden}/>
    <p className="review-note">Hidden Geometry uses a separate, explicitly conditional model in <a href="../motion/?variant=geometry">the geometry motion study</a>. A rectangle is not itself a proof.</p>
  </div>
}
