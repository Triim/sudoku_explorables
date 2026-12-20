import { useState, type CSSProperties, type KeyboardEvent } from 'react'

type BoardProps = {
  id?: string
  label: string
  values: readonly number[]
  given?: readonly number[]
  selected?: number
  lit?: readonly number[]
  witnesses?: readonly number[]
  changed?: readonly number[]
  origin?: number
  marks?: Readonly<Record<number, string>>
  symbols?: readonly string[]
  onSelect?: (index: number) => void
}

export function Board({ id, label, values, given = values, selected, lit = [], witnesses = [],
  changed = [], origin, marks = {}, symbols, onSelect }: BoardProps) {
  const size = Math.sqrt(values.length)
  const box = Math.sqrt(size)
  const [cursor, setCursor] = useState(0)

  function move(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    const row = Math.floor(index / size), col = index % size
    const destinations: Record<string, number> = {
      ArrowLeft: col ? index - 1 : index,
      ArrowRight: col < size - 1 ? index + 1 : index,
      ArrowUp: row ? index - size : index,
      ArrowDown: row < size - 1 ? index + size : index,
      Home: row * size,
      End: (row + 1) * size - 1,
    }
    const next = destinations[event.key]
    if (next === undefined) return
    event.preventDefault()
    event.currentTarget.parentElement?.querySelector<HTMLButtonElement>(`[data-cell="${next}"]`)?.focus()
  }

  return <div id={id} className="reader-board" data-size={size} style={{ '--board-size': size } as CSSProperties} role="group" aria-label={label}>
    {values.map((value, index) => {
      const row = Math.floor(index / size), col = index % size
      const mark = marks[index]
      const text = value ? symbols?.[value - 1] ?? value : mark
      const distance = origin === undefined ? 0 : Math.abs(row - Math.floor(origin / size)) + Math.abs(col - origin % size)
      const attributes = {
        className: 'reader-cell',
        'data-cell': index,
        'data-given': Boolean(given[index]),
        'data-selected': selected === index,
        'data-lit': lit.includes(index),
        'data-witness': witnesses.includes(index),
        'data-changed': changed.includes(index),
        'data-box-right': (col + 1) % box === 0 && col + 1 < size,
        'data-box-bottom': (row + 1) % box === 0 && row + 1 < size,
        style: changed.includes(index) ? { animationDelay: `${distance * 65}ms` } : undefined,
      }
      const spoken = `Ряд ${row + 1}, место ${col + 1}: ${value ? text : mark === '×' ? 'исключено' : mark ? `возможно ${mark}` : 'пусто'}`
      const content = <span className={mark && !value ? 'reader-mark' : undefined} key={String(text)}>{text}</span>
      return onSelect
        ? <button {...attributes} key={index} type="button" aria-label={spoken} aria-pressed={selected === index}
            tabIndex={cursor === index ? 0 : -1} onFocus={() => setCursor(index)} onKeyDown={e => move(e, index)}
            onClick={() => onSelect(index)}>{content}</button>
        : <div {...attributes} key={index} role="img" aria-label={spoken}>{content}</div>
    })}
  </div>
}
