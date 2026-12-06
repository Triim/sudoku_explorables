import { useState } from 'react'
import { Board, SpecimenNote } from '../lab/shared'
import { DIGITS, SINGLE_GRID, TARGET, coordinate, witnesses } from '../lab/specimens'

export default function Discovery() {
  const [inspected, setInspected] = useState<number[]>([])
  const [digit, setDigit] = useState(0)
  const [placed, setPlaced] = useState(false)
  const [show, setShow] = useState(false)
  const rejected = inspected.filter(d => d !== 4)
  return <div className="visual-lab"><section className="discovery-stage"><header><p className="kicker">E / A mathematical moment</p><h2>Eight small impossibilities.<br/><em>One certainty.</em></h2><p>Choose any digit to ask the grid a question.<br/>What would prevent it from living in the centre?</p></header>
    <div className="discovery-work"><figure><Board witnessDigit={digit} placed={placed}/><figcaption>Centre: r5c5 · bold givens · underlined derivation</figcaption></figure>
      <div><p className="kicker">A guided investigation / not a test</p><div className="possibility-space">{DIGITS.map(d => <button key={d} aria-label={`Try ${d}`} aria-pressed={digit === d} className={rejected.includes(d) || show && d !== 4 ? 'ruled-out' : ''} onClick={() => {setDigit(d); setInspected(prev => prev.includes(d) ? prev : [...prev,d])}}><span>{d}</span>{(rejected.includes(d) || show && d !== 4) && <small>excluded</small>}</button>)}</div>
      <div className="discovery-reason" aria-live="polite">{digit === 0 ? <p>There is no need to guess. Ask about a possibility.</p> : digit === 4 ? <p><strong>4 survives.</strong> No peer contains 4. To prove it is forced, we must account for the other eight digits.</p> : <p><strong>{digit} is impossible here.</strong> It already appears at {witnesses(SINGLE_GRID, TARGET, digit).map(coordinate).join(', ')}. A shared row, column or box cannot repeat it.</p>}</div>
      <button className="text-button" onClick={() => setShow(!show)}>{show ? 'Fold away the complete argument' : 'Read the complete argument'}</button>
      {show && <div className="complete-argument"><p>1, 2, 5, 6, 7, 8 and 9 occur in row 5; 3 occurs in column 5. All eight are excluded. The cell must contain one of 1–9, so it must contain 4.</p><p>This is a <strong>naked single</strong>. It establishes one value, not uniqueness of the whole puzzle.</p></div>}
      <button className="place-button" onClick={() => {setShow(true); setPlaced(!placed)}}>{placed ? 'Revisit the empty cell' : 'Place 4 and see why'}</button>
      <button className="text-button reset-study" onClick={() => {setPlaced(false); setShow(false); setInspected([]); setDigit(0)}}>Begin again</button>
      <p className="small-note">{rejected.length} of 8 exclusions inspected. The explanation is always available; nothing is locked.</p></div>
    </div><div className="discovery-ending" aria-live="polite">{placed ? <><span className="large-conclusion">4</span><p>Not a guess.<br/>A consequence.</p></> : <><span className="large-conclusion">?</span><p>Let the missing<br/>possibilities speak.</p></>}</div>
  </section><SpecimenNote/></div>
}
