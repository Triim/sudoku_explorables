import { useRef, useState } from 'react'
import { Board } from './Board'
import { useReferences } from './useReferences'
import { evidence, groups, numbers, options, relationPhrase, single, writeDigit, type Relation } from './logic'

export function Practice({ initial, guided = false }: { initial: readonly number[]; guided?: boolean }) {
  const [history, setHistory] = useState<readonly (readonly number[])[]>([initial])
  const [selected, setSelected] = useState<number>()
  const [proof, setProof] = useState(false)
  const [message, setMessage] = useState('')
  const [blocked, setBlocked] = useState<number[]>([])
  const [origin, setOrigin] = useState<number>()
  const [changed, setChanged] = useState<number[]>([])
  const rack = useRef<HTMLDivElement>(null)
  const refs = useReferences<Relation>()
  const grid = history.at(-1)!
  const size = Math.sqrt(grid.length)
  const complete = grid.every(Boolean)
  const allowed = selected === undefined ? [] : options(grid, selected)
  const unit = selected === undefined ? undefined : groups(size, selected)

  function select(index: number) {
    setSelected(index)
    setProof(false)
    setBlocked([])
    setChanged([])
    setMessage(initial[index] ? 'Это исходное число.' : grid[index] ? 'Это число вы уже вписали.' : '')
  }

  function place(digit: number) {
    if (selected === undefined || grid[selected]) return
    setChanged([])
    const conflicts = evidence(grid, selected, digit)
    if (conflicts.length) {
      setBlocked(conflicts.map(item => item.index))
      setMessage(`${digit} уже есть ${relationPhrase[conflicts[0]!.relation]}.`)
      return
    }
    const reason = single(grid, selected, digit)
    if (!reason) {
      setBlocked([])
      const forced = allowed.find(candidate => single(grid, selected, candidate))
      const context = forced === undefined ? undefined : single(grid, selected, forced)
      setMessage(context && context !== 'клетка'
        ? `${forced} может стоять только здесь ${relationPhrase[context]}. Если вписать ${digit}, для ${forced} не останется места.`
        : 'Соседи допускают это число. Поищите клетку с одним вариантом или место, где число обязательно.')
      return
    }
    const next = writeDigit(grid, selected, digit)
    const losses = grid.flatMap((value, i) =>
      i !== selected && !value && options(grid, i).includes(digit) && !options(next, i).includes(digit) ? [i] : [])
    setHistory([...history, next])
    setBlocked([])
    setOrigin(selected)
    setChanged(losses)
    setProof(false)
    setMessage(next.every(Boolean) ? 'Судоку решено. Каждый ряд, столбец и квадрат заполнен без повторов.'
      : guided && reason !== 'клетка' ? `${digit} подходит только сюда ${relationPhrase[reason]}.`
        : `Вписали ${digit}. ${losses.length ? 'Подсвеченные клетки потеряли этот вариант.' : 'Можно перейти к другой пустой клетке.'}`)
    const nextEmpty = next.findIndex((value, i) => !value && i > selected)
    setSelected(nextEmpty >= 0 ? nextEmpty : next.includes(0) ? next.indexOf(0) : undefined)
  }

  function rewind(reset: boolean) {
    setHistory(reset ? [initial] : history.slice(0, -1))
    setSelected(undefined)
    setBlocked([])
    setChanged([])
    setProof(false)
    setMessage('')
    rack.current?.focus({ preventScroll: true })
  }

  return <div className={`practice-play${guided ? ' chapter-practice' : ''}`}>
    <Board id={refs.id} label={guided ? 'Судоку для самостоятельного решения' : 'Первое судоку четыре на четыре'}
      values={grid} given={initial} selected={selected} lit={refs.active && unit ? unit[refs.active] : []}
      witnesses={blocked} changed={changed} origin={origin} onSelect={select} />
    <div className="practice-desk prose" ref={rack} tabIndex={-1}>
      {!complete && <p>{selected === undefined ? 'Выберите пустую клетку.' : guided
        ? <>Можно свериться с {refs.link('ряд', 'рядом')}, {refs.link('столбец', 'столбцом')} и {refs.link('квадрат', 'квадратом')}.</>
        : 'Какое число здесь поместится?'}</p>}
      {!complete && <div className="choices" role="group" aria-label="Вписать число">
        {numbers(size).map(digit => <button key={digit} type="button" disabled={selected === undefined || Boolean(grid[selected])} onClick={() => place(digit)}>{digit}</button>)}
      </div>}
      {guided && !complete && selected !== undefined && !grid[selected] && <>
        <button type="button" className="return" aria-expanded={proof} onClick={() => setProof(!proof)}>Возможные числа</button>
        {proof && <p className="practice-options">Кандидаты: {allowed.join(', ')}.</p>}
      </>}
      <p className="response" role="status">{message}</p>
      <div className="view-controls">
        {history.length > 1 && <>
          <button type="button" className="return" onClick={() => rewind(false)}>Отменить ход</button>
          <button type="button" className="return" onClick={() => rewind(true)}>Начать заново</button>
        </>}
      </div>
    </div>
  </div>
}
