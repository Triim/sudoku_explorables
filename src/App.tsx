import { useRef, useState, type CSSProperties } from 'react'

const digits = [1, 2, 3, 4]
const completed = [1, 2, 3, 4, 3, 4, 1, 2, 2, 1, 4, 3, 4, 3, 2, 1]
const row = [4, 5, 6, 7]
const column = [1, 5, 9, 13]
const square = [0, 1, 4, 5]
const target = 5
const clues = [1, 4, 6, 9]
type Relation = 'cell' | 'row' | 'column' | 'square'
const groups = { cell: [target], row, column, square }

function Choices({ values, onChoose }: { values: number[]; onChoose: (digit: number) => void }) {
  return <div className="choices" role="group" aria-label="Какое число поставить">
    {values.map(digit => <button key={digit} type="button" onClick={() => onChoose(digit)}>{digit}</button>)}
  </div>
}

function FirstRow() {
  const [attempt, setAttempt] = useState<{ digit: number; count: number }>()
  const digit = attempt?.digit
  return <section className="first-row" aria-labelledby="first-title">
    <div className="intro prose">
      <h2 id="first-title">Одна пустая клетка</h2>
      <p>Возьмём числа от 1 до 3. Разложим их в ряд так, чтобы каждое встретилось один раз.</p>
    </div>

    <div className="strip" role="group" aria-label="Ряд из трёх клеток">
      <span className="tile" data-witness={digit === 3}>{digit === 3 ? <b key={attempt?.count}>3</b> : 3}</span>
      <span className="tile opening-cell" aria-label={digit === 2 ? 'Вписано число 2' : 'Пустая клетка'}>
        {digit === 2 && <b key={attempt?.count}>2</b>}
      </span>
      <span className="tile" data-witness={digit === 1}>{digit === 1 ? <b key={attempt?.count}>1</b> : 1}</span>
    </div>

    <div className="first-controls prose">
      <p>Какое число впишем в середину?</p>
      <Choices values={[1, 2, 3]} onChoose={digit => setAttempt(previous => ({ digit, count: (previous?.count ?? 0) + 1 }))} />
      <p className="response" role="status">{digit === 2 ? 'Теперь каждое число в ряду встречается один раз.' : digit && `Число ${digit} уже есть в этом ряду.`}</p>
    </div>
  </section>
}

function Crossing() {
  const reading = useRef<HTMLDivElement>(null)
  const [view, setView] = useState<'row' | 'cross' | 'board'>('row')
  const [attempt, setAttempt] = useState<{ digit: number; count: number }>()
  const [pinned, setPinned] = useState<Relation>()
  const [hovered, setHovered] = useState<Relation>()
  const [focused, setFocused] = useState<Relation>()
  const relation = hovered ?? pinned ?? focused
  const allowed = digits.filter(digit => !row.some(index => clues.includes(index) && completed[index] === digit))
  const solved = attempt?.digit === 4 && view === 'cross'
  const witness = clues.find(index => completed[index] === attempt?.digit && (row.includes(index) || column.includes(index)))
  const highlight = relation ? groups[relation] : []
  const feedback = !attempt ? '' : solved ? 'Четвёрки нет ни в ряду, ни в столбце. Из четырёх чисел подходит только она.'
    : `Число ${attempt.digit} уже есть ${witness !== undefined && row.includes(witness) ? 'в ряду' : 'в столбце'}.`

  function changeView(next: typeof view) {
    setView(next)
    setAttempt(undefined)
    setPinned(undefined)
    setHovered(undefined)
    setFocused(undefined)
    reading.current?.focus({ preventScroll: true })
  }

  function reference(group: Relation, label: string) {
    return <button type="button" className="reference" aria-controls="crossing-figure"
      aria-pressed={pinned === group}
      onFocus={event => { if (event.currentTarget.matches(':focus-visible')) setFocused(group) }}
      onBlur={() => setFocused(undefined)}
      onPointerEnter={event => { if (event.pointerType === 'mouse') setHovered(group) }}
      onPointerLeave={() => setHovered(undefined)}
      onClick={() => {
        setPinned(current => current === group ? undefined : group)
        setFocused(undefined)
      }}>{label}</button>
  }

  return <section className="crossing" aria-labelledby="crossing-title">
    <div className="cross-intro prose">
      <h2 id="crossing-title">Если посмотреть сверху вниз</h2>
      <p>Добавим число 4 и оставим в ряду две пустые клетки. Числа по-прежнему должны встречаться по одному разу.</p>
    </div>

    <div className="cross-scene" data-view={view}>
      <div id="crossing-figure" className="cross-figure" role="group"
        aria-label={view === 'board' ? 'Заполненная сетка четыре на четыре' : view === 'cross' ? 'Пересечение ряда и столбца' : 'Ряд из четырёх клеток'}>
        <div className="axis axis-row" aria-hidden="true" />
        <div className="axis axis-column" aria-hidden="true" />
        {completed.map((digit, index) => {
          const inRow = row.includes(index)
          const inColumn = column.includes(index)
          const visible = inRow || (view !== 'row' && inColumn) || view === 'board'
          const value = view === 'board' || clues.includes(index) || (index === target && solved) ? digit : undefined
          const blocked = view === 'cross' && !solved && index === witness
          const distance = Math.abs(Math.floor(index / 4) - 1) + Math.abs(index % 4 - 1)
          return <div className="tile cross-tile" key={index} data-visible={visible}
            data-layer={inRow ? 'row' : inColumn ? 'column' : 'board'}
            data-target={index === target} data-highlight={highlight.includes(index)}
            data-witness={blocked}
            style={{ '--distance': distance } as CSSProperties}
            aria-hidden={!visible}
            aria-label={visible ? `${index === target ? 'Выделенная клетка' : 'Клетка'}: ${value ?? 'пусто'}` : undefined}
            role="img">
            {blocked || (index === target && solved) ? <b key={attempt?.count}>{value}</b> : value}
          </div>
        })}
      </div>

      <div className="cross-reading prose" ref={reading} tabIndex={-1}>
        {view === 'row' && <>
          <p>Для {reference('cell', 'выделенной клетки')} пока годятся {allowed.join(' и ')}. Можно поставить любое из них, а второе оставить для клетки с краю.</p>
          <p>У этой клетки есть соседи и сверху, и снизу.</p>
        </>}
        {view === 'cross' && <>
          <p>В {reference('column', 'столбце')} действует то же правило: каждое число от 1 до 4 встречается один раз.</p>
          <p>Проверьте {reference('row', 'ряд')} и столбец. Что теперь можно вписать {reference('cell', 'на пересечении')}?</p>
          <Choices values={digits} onChoose={digit => setAttempt(previous => ({ digit, count: (previous?.count ?? 0) + 1 }))} />
          <p className="response" role="status">{feedback}</p>
        </>}
        {view === 'board' && <>
          <p>Вот один способ заполнить всю сетку. Жирные линии делят её на четыре квадрата. В каждом {reference('square', 'квадрате')} тоже должны уместиться все четыре числа.</p>
          <p>Посмотрите на {reference('row', 'ряд')} и {reference('column', 'столбец')} выделенной клетки. Вместе с квадратом у неё три группы соседей.</p>
        </>}

        <div className="view-controls">
          {view === 'row' && <button className="action" type="button" onClick={() => changeView('cross')}>Открыть столбец <span aria-hidden="true">↓</span></button>}
          {view === 'cross' && <button className="action" type="button" onClick={() => changeView('board')}>Развернуть сетку <span aria-hidden="true">↗</span></button>}
          {view !== 'row' && <button className="return" type="button" onClick={() => changeView(view === 'board' ? 'cross' : 'row')}>{view === 'board' ? 'К пересечению' : 'К ряду'}</button>}
        </div>
      </div>
    </div>
  </section>
}

export function App() {
  return <main>
    <a className="skip" href="#first-title">К первой задаче</a>
    <header className="opening">
      <div className="opening-copy">
        <h1>Судоку</h1>
        <p>Как выбрать число<br />для пустой клетки</p>
        <a href="#walk">Начать <span aria-hidden="true">↓</span></a>
      </div>
      <div className="opening-drawing" aria-hidden="true"><i /><i /><span /></div>
    </header>

    <div className="chapter" id="walk"><span lang="ja">間</span></div>

    <FirstRow />
    <Crossing />

    <section className="coda prose" aria-labelledby="coda-title">
      <h2 id="coda-title">Три правила судоку</h2>
      <p>В обычном судоку девять рядов и девять столбцов, а внутри — девять квадратов по три клетки в ширину и в высоту.</p>
      <p>В каждом ряду, столбце и квадрате должны быть все числа от 1 до 9, каждое ровно один раз. Некоторые числа уже вписаны. Остальные предстоит найти.</p>
      <p>Начните с одной пустой клетки. Какие числа уже стоят в её ряду, столбце и квадрате? Если из девяти осталось только одно, его можно вписать.</p>
    </section>
  </main>
}
