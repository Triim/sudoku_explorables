import { DIGITS, FISH_CORNERS, FISH_TARGETS, SINGLE_GRID, TARGET, coordinate, witnesses } from './specimens'
import { arePeers } from '../grid'

export function Aperture({ progress: p }: { progress: number }) {
  return <svg viewBox="0 0 720 580" className="motion-svg" role="img" aria-label="The centre cell opens into nine digits. All except 4 are excluded by named peers.">
    <rect x={300 - p * 225} y={210 - p * 160} width={120 + p * 450} height={120 + p * 370} fill="none" stroke="currentColor" strokeWidth="1"/>
    <text x="360" y="34" className="svg-label" textAnchor="middle">r5c5 / OPEN THE POSSIBILITY SPACE</text>
    <text x="360" y="292" textAnchor="middle" className="aperture-digit" opacity={Math.max(0, 1-p*4)}>?</text>
    {DIGITS.map((d, i) => {
      const x = 360 + (i % 3 - 1) * 188 * p
      const y = 282 + (Math.floor(i / 3) - 1) * 155 * p
      const rejected = d !== 4
      return <g key={d} opacity={Math.min(1, p * 2)}>
        <text x={x} y={y} textAnchor="middle" className={`aperture-digit ${!rejected ? 'survivor' : ''}`}>{d}</text>
        {rejected && <><line x1={x - 26} y1={y - 31} x2={x + 26} y2={y - 4} stroke="currentColor" strokeWidth="2" opacity={Math.max(0, p * 2 - 1)}/><text x={x} y={y + 28} textAnchor="middle" className="svg-label" opacity={p}>{coordinate(witnesses(SINGLE_GRID, TARGET, d)[0]!)}</text></>}
        {!rejected && <text x={x} y={y + 28} textAnchor="middle" className="svg-label" opacity={p}>ONLY POSSIBILITY</text>}
      </g>
    })}
    <text x="360" y="562" textAnchor="middle" className="svg-label">A magnification of evidence, not a change to the puzzle.</text>
  </svg>
}
export function Subtraction({ progress: p }: { progress: number }) {
  return <svg viewBox="0 0 720 580" className="motion-svg" role="img" aria-label="Unrelated givens recede. The selected cell and its peers stay visible; no candidate is removed by this filter.">
    <text x="360" y="30" textAnchor="middle" className="svg-label">ATTENTION / KEEP THE CAUSE, QUIET THE REST</text>
    {SINGLE_GRID.map((v, i) => {
      const peer = arePeers(TARGET, i), selected = i === TARGET
      const x = 135 + i % 9 * 50, y = 55 + Math.floor(i / 9) * 50
      return <g key={i} opacity={peer || selected ? 1 : 1 - p * .88}>
        <rect x={x} y={y} width="50" height="50" fill={selected ? 'var(--lab-accent)' : peer ? 'var(--lab-wash)' : 'none'} stroke="currentColor" strokeOpacity=".3"/>
        <text x={x + 25} y={y + 34} textAnchor="middle" fontSize="25" style={{fill: selected ? 'var(--lab-paper)' : 'currentColor'}} fill={selected ? 'var(--lab-paper)' : 'currentColor'}>{v || (selected ? '?' : '')}</text>
      </g>
    })}
    <text x="360" y="547" textAnchor="middle" className="svg-label">20 peers remain. Everything else is still there.</text>
  </svg>
}
export function Geometry({ progress: p, escape = false }: { progress: number, escape?: boolean }) {
  const point = (i: number) => {
    const x = 135 + (i % 9 + .5) * 50, y = 55 + (Math.floor(i / 9) + .5) * 50
    const tx = i % 9 === 2 ? 205 : 515, ty = Math.floor(i / 9) === 1 ? 145 : 405
    return [x + (tx - x) * p, y + (ty - y) * p] as const
  }
  const points = [11,16,61,56].map(i => point(i).join(',')).join(' ')
  return <svg viewBox="0 0 720 580" className="motion-svg" role="img" aria-label={`Conditional X-Wing model for digit 7. Rows 2 and 7 have ${escape ? 'an extra possibility, so the two-column argument fails' : 'only columns 3 and 8 available, reserving both columns'}.`}>
    <text x="360" y="28" textAnchor="middle" className="svg-label">形 / TWO ROWS REQUIRE TWO COLUMNS</text>
    <g opacity={1 - p * .92}>{Array.from({ length: 10 }, (_, i) => <g key={i}><line x1={135 + i*50} x2={135 + i*50} y1="55" y2="505" stroke="currentColor" strokeOpacity=".3"/><line x1="135" x2="585" y1={55+i*50} y2={55+i*50} stroke="currentColor" strokeOpacity=".3"/></g>)}</g>
    <polygon points={points} fill="none" stroke="currentColor" strokeWidth="1.5" strokeDasharray={escape ? '4 8' : undefined} opacity={p}/>
    {FISH_TARGETS.map(i => <g key={i} opacity={1 - p * .4}><text x={160+i%9*50} y={89+Math.floor(i/9)*50} textAnchor="middle" fontSize="22">7</text>{!escape && <path d={`M${148+i%9*50} ${65+Math.floor(i/9)*50}l24 28`} stroke="currentColor" strokeWidth="2" opacity={p}/>}</g>)}
    {FISH_CORNERS.map(i => { const [x,y] = point(i); return <g key={i}><circle cx={x} cy={y} r={18 + p*13} fill="var(--lab-paper)" stroke="var(--lab-accent)" strokeWidth="2"/><text x={x} y={y+9} textAnchor="middle" fontSize="28">7</text><text x={x} y={y-45} textAnchor="middle" className="svg-label">{coordinate(i)}</text></g> })}
    {escape && <g><circle cx="460" cy="130" r="18" fill="var(--lab-paper)" stroke="currentColor"/><text x="460" y="138" textAnchor="middle" fontSize="24">7</text><text x="460" y="65" textAnchor="middle" className="svg-label">r2c7 / EXTRA</text></g>}
    <text x="360" y="552" textAnchor="middle" className="svg-label">{escape ? 'An escape breaks the argument. No elimination follows here.' : 'Neither diagonal is chosen. Both reserve c3 and c8.'}</text>
  </svg>
}
