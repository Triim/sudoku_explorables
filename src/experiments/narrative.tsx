import { queryChoice } from '../lab/query'
import { useEffect, useRef, useState } from 'react'
import { Board, SpecimenNote, Variants } from '../lab/shared'

const beats = [
  { title: 'Begin with a blank.', text: 'At the centre, a cell waits. Before filling it, ask a different question: what can its neighbours already rule out?', note: 'r5c5 / the question', digit: 0 },
  { title: 'Let the edges speak.', text: 'The row contains 1, 2, 5, 6, 7, 8 and 9. The column also contains 3. Every one of these values is impossible in the centre.', note: 'Peers / the evidence', digit: 3 },
  { title: 'Leave room for certainty.', text: 'Only 4 remains. It is not the most likely choice: it is the only choice compatible with these peers. This is a naked single.', note: 'r5c5 = 4 / the consequence', digit: 0 },
]
export default function Narrative() {
  const variant = queryChoice('variant', ['inline', 'pinned', 'passage'], 'inline')
  const [active, setActive] = useState(0)
  const [manual, setManual] = useState(false)
  const [expanded, setExpanded] = useState(false)
  const [showNotes, setShowNotes] = useState(false)
  const steps = useRef<(HTMLElement | null)[]>([])
  useEffect(() => {
    if (variant !== 'pinned' || manual) return
    const observer = new IntersectionObserver(entries => {
      const visible = entries.filter(e => e.isIntersecting).sort((a,b) => b.intersectionRatio - a.intersectionRatio)[0]
      if (visible) setActive(Number((visible.target as HTMLElement).dataset.beat))
    }, { rootMargin: '-15% 0px -45% 0px', threshold: [0, .2, .5] })
    steps.current.forEach(el => {if (el) observer.observe(el)})
    return () => observer.disconnect()
  }, [variant, manual])
  const stage = (index: number) => <figure className="narrative-figure"><Board placed={index === 2} notes={showNotes} focusDigit={beats[index]!.digit} witnessDigit={beats[index]!.digit}/><figcaption>{beats[index]!.note} · bold givens / underlined derivation</figcaption></figure>
  return <div className="visual-lab"><Variants value={variant} items={[["inline", "01 / In the text"], ["pinned", "02 / Held in view"], ["passage", "03 / An expanded passage"]]}/>
    <article className={`narrative narrative-${variant}`}><header className="narrative-title"><p className="kicker">D / A short spatial essay</p><h2>One thought.<br/>Three ways through.</h2><p>The same argument, with a different rhythm of attention.</p></header>
      <label className="notes-toggle"><input type="checkbox" checked={showNotes} onChange={e => setShowNotes(e.target.checked)}/> Show candidates in illustrations</label>
      <div className="narrative-body">
        {variant === 'pinned' && <aside className={`pinned-stage ${expanded ? 'expanded-stage' : ''}`}>{stage(active)}<div className="step-controls">{beats.map((b,i) => <button key={b.title} aria-pressed={active === i} onClick={() => {setManual(true); setActive(i)}}>{i + 1}</button>)}</div><button className="text-button" onClick={() => setManual(!manual)}>{manual ? 'Follow scrolling' : 'Hold this view'}</button><button className="text-button expand-stage" onClick={() => setExpanded(!expanded)}>{expanded ? 'Compact diagram' : 'Expand diagram'}</button><p className="small-note" aria-live="polite">{manual ? 'Reader-controlled view' : 'The stage follows the visible paragraph'} · {beats[active]!.note}</p></aside>}
        <div className="narrative-beats">{beats.map((beat, i) => <section key={beat.title} className={`narrative-beat ${active === i ? 'active-beat' : ''}`} data-beat={i} ref={el => {steps.current[i] = el}}><div className="beat-prose"><span className="beat-number">0{i+1}</span><h3>{beat.title}</h3><p>{beat.text}</p></div>{variant !== 'pinned' && stage(i)}</section>)}</div>
      </div><p className="narrative-close">The grid has barely changed.<br/>Your way of looking at it has.</p>
    </article><SpecimenNote/><p className="review-note">Native scrolling throughout. On narrow screens the pinned stage becomes a compact sticky illustration with explicit step controls. No interaction is required to continue reading.</p>
  </div>
}
