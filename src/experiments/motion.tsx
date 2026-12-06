import { queryChoice } from '../lab/query'
import { useEffect, useState } from 'react'
import { Aperture, Geometry, Subtraction } from '../lab/motion-figures'
import { Board, SpecimenNote, Variants } from '../lab/shared'

const captions: Record<string, readonly string[]> = {
  aperture: ['One cell, not yet read.', 'Its alternatives separate; their peer witnesses come into view.', 'Eight exclusions leave 4. Every crossed digit has a peer witness.'],
  subtraction: ['The full constructed state.', 'Unrelated information recedes continuously.', 'The same grid, the same candidates. Only attention has changed.'],
  geometry: ['Conditional model: all 7-support in rows 2 and 7 is at columns 3 and 8.', 'The four candidates retain their coordinates while the surrounding grid recedes.', 'Two rows require two 7s in different columns. Both columns are reserved; outside 7s are excluded.'],
}
export default function Motion() {
  const variant = queryChoice('variant', ['aperture', 'subtraction', 'geometry'], 'aperture')
  const [progress, setProgress] = useState(0)
  const [playing, setPlaying] = useState(false)
  const [escape, setEscape] = useState(false)
  const [reduced, setReduced] = useState(() => matchMedia('(prefers-reduced-motion: reduce)').matches)
  useEffect(() => {
    const mq = matchMedia('(prefers-reduced-motion: reduce)')
    const update = () => {setReduced(mq.matches); setPlaying(false)}
    mq.addEventListener('change', update); return () => mq.removeEventListener('change', update)
  }, [])
  useEffect(() => {
    if (!playing) return
    let frame = 0
    const start = performance.now()
    const draw = (now: number) => {const p = Math.min(1, (now - start) / 4200); setProgress(p); if (p < 1) frame = requestAnimationFrame(draw); else setPlaying(false)}
    frame = requestAnimationFrame(draw)
    return () => cancelAnimationFrame(frame)
  }, [playing])
  const step = progress < .25 ? 0 : progress < .8 ? 1 : 2
  return <div className="visual-lab"><Variants value={variant} items={[["aperture", "01 / Aperture"], ["subtraction", "02 / Subtraction"], ["geometry", "03 / From grid to relation"]]}/>
    <section className={`motion-study motion-${variant}`} aria-label="Replayable motion study"><div className="stage-heading"><p className="kicker">C / Continuity studies</p><h2>{variant === 'aperture' ? 'A blank contains a question.' : variant === 'subtraction' ? 'The art of looking away.' : 'A shape earns its meaning.'}</h2></div>
      {variant === 'aperture' ? <Aperture progress={progress}/> : variant === 'subtraction' ? <Subtraction progress={progress}/> : <Geometry progress={progress} escape={escape}/>}
      <div className="motion-controls"><button onClick={() => {if (playing) setPlaying(false); else if (reduced) setProgress(1); else {setProgress(0); setPlaying(true)}}}>{playing ? 'Pause' : reduced ? 'Show final state' : 'Replay transformation'}</button><label>Transformation <input aria-label="Transformation" type="range" min="0" max="100" value={Math.round(progress * 100)} onChange={e => {setPlaying(false); setProgress(Number(e.target.value) / 100)}}/></label><output>{Math.round(progress * 100)}%</output></div>
      <div className="step-controls">{['Initial', 'Intermediate', 'Final'].map((label, i) => <button key={label} aria-pressed={step === i} onClick={() => {setPlaying(false); setProgress(i / 2)}}>{label}</button>)}</div>
      <p className="motion-caption" aria-live={playing ? 'off' : 'polite'}>{escape ? 'Extra r2c7 support invalidates this X-Wing premise. The target candidates remain.' : captions[variant]![step]}</p>
      {variant === 'geometry' && <button className="text-button" aria-pressed={escape} onClick={() => setEscape(!escape)}>{escape ? 'Restore the two-column premise' : 'Challenge: add an escape at r2c7'}</button>}
      {variant === 'aperture' && <details className="motion-context"><summary>Inspect the complete grid and all eight exclusions</summary><div><Board/><p>Row 5 rules out 1, 2, 5, 6, 7, 8 and 9. Column 5 rules out 3 at r9c5. The centre admits only 4. Every exclusion has an inspectable cause; nothing is hidden beyond this grid.</p></div></details>}
      <p className="small-note">{reduced ? 'Reduced motion: static stages replace playback. ' : 'Scrub, pause, or jump between static stages. '}All stages can be revisited; no timed action is required.</p>
    </section>
    {variant === 'geometry' ? <p className="specimen-note">EX-F01-SCHEMA · Conditional model, not a playable puzzle. Only digit 7 is represented. Complete base support: r2c3/r2c8 and r7c3/r7c8; external targets r4c3, r5c8, r9c3. No claim is made about other rows’ full support or a full-grid embedding. With the extra r2c7, assignments r2c7/r7c8 leave c3 unreserved. Crosses mean logical exclusions; fading grid lines mean visual filtering.</p> : <SpecimenNote/>}
  </div>
}
