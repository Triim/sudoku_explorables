import { useState } from 'react'
import { Board } from './Board'
import { useReferences } from './useReferences'
import { Practice } from './Practice'
import {
  clueGrid, evidence, groups, HIDDEN_TARGET, locations, numbers, options, practiceGrid,
  relations, relationPhrase, singleGrid, TARGET, writeDigit, type Relation,
} from './logic'

const centralGroups = groups(9, TARGET)
const centralDigits = numbers(9)
const hiddenRow = groups(9, HIDDEN_TARGET).ряд
const oneLocations = locations(clueGrid, hiddenRow, 1)
const afterFour = writeDigit(singleGrid, TARGET, 4)
const vanished = singleGrid.flatMap((value, i) =>
  i !== TARGET && !value && options(singleGrid, i).includes(4) && !options(afterFour, i).includes(4) ? [i] : [])

function CellStudy() {
  const [depth, setDepth] = useState(0)
  const [inspected, setInspected] = useState<number>()
  const [placed, setPlaced] = useState(false)
  const refs = useReferences<Relation | 'cell' | 'consequences'>()
  const considered = relations.slice(0, depth)
  const remaining = centralDigits.filter(digit => !evidence(singleGrid, TARGET, digit).some(item => considered.includes(item.relation)))
  const causes = inspected === undefined ? [] : evidence(singleGrid, TARGET, inspected).filter(item => considered.includes(item.relation))
  const lit = refs.active === 'cell' ? [TARGET] : refs.active === 'consequences' ? vanished
    : refs.active ? centralGroups[refs.active] : depth && !placed ? centralGroups[relations[depth - 1]!] : []
  return <section className="reader-passage cell-study" aria-labelledby="cell-title">
    <div className="prose passage-lead">
      <h2 id="cell-title">Что осталось для клетки</h2>
      <p>Посмотрим на {refs.link('cell', 'клетку в центре')}. На бумаге удобно выписать рядом все числа, которые ещё могут сюда попасть. Такие пометки называют кандидатами.</p>
      <p>Начнём с девяти чисел и по очереди проверим {refs.link('ряд', 'ряд')}, {refs.link('столбец', 'столбец')} и {refs.link('квадрат', 'квадрат')}.</p>
    </div>
    <div className="single-layout">
      <Board id={refs.id} label="Кандидаты центральной клетки" values={placed ? afterFour : singleGrid} given={singleGrid}
        selected={TARGET} lit={lit} witnesses={causes.map(item => item.index)} changed={placed ? vanished : []} origin={TARGET} />
      <div className="single-desk prose">
        <div className="candidate-rack" role="group" aria-label="Числа для центральной клетки">
          {centralDigits.map(digit => <button key={digit} type="button" className="candidate" data-excluded={!remaining.includes(digit)}
            aria-pressed={inspected === digit} aria-label={remaining.includes(digit) ? `Число ${digit}` : `Почему исключено число ${digit}`}
            onClick={() => setInspected(inspected === digit ? undefined : digit)}><span>{digit}</span></button>)}
        </div>
        <p className="response" role="status">{inspected !== undefined && (causes.length
          ? `${inspected} уже есть ${[...new Set(causes.map(item => relationPhrase[item.relation]))].join(' и ')}.`
          : depth === 3 ? `${inspected} подходит по всем трём правилам.` : `${inspected} пока остаётся среди вариантов.`)}</p>
        <div className="view-controls stage-controls">
          {depth < 3 && <button className="action" type="button" onClick={() => { setDepth(depth + 1); setInspected(undefined) }}>
            {['Проверить ряд', 'Проверить столбец', 'Проверить квадрат'][depth]}
          </button>}
          {depth === 3 && <button className="action" type="button" onClick={() => { setPlaced(!placed); setInspected(undefined) }}>{placed ? 'Убрать четвёрку' : 'Вписать 4'}</button>}
          {depth > 0 && !placed && <button className="return" type="button" onClick={() => { setDepth(depth - 1); setInspected(undefined) }}>На шаг назад</button>}
        </div>
        <p className="stage-note" aria-live="polite">
          {depth === 1 && 'Числа, которые уже стоят в ряду, зачёркнуты. Нажмите на одно из них, чтобы увидеть его в сетке.'}
          {depth === 2 && 'Столбец убрал ещё один вариант. Проверьте числа, которые пока остались.'}
          {depth === 3 && !placed && 'Тройка есть в квадрате. Теперь для центральной клетки осталась только четвёрка.'}
          {placed && <>У клетки был ровно один кандидат. Такой ход называют «явной одиночкой» (<i lang="en">Naked Single</i>). После записи четвёрки она исчезла из кандидатов {refs.link('consequences', 'этих клеток')}.</>}
        </p>
      </div>
    </div>
  </section>
}

function DigitStudy() {
  const [looking, setLooking] = useState(false)
  const [selected, setSelected] = useState<number>()
  const [placed, setPlaced] = useState(false)
  const refs = useReferences<'row' | 'target' | 'place'>()
  const candidates = options(clueGrid, HIDDEN_TARGET)
  const causes = selected === undefined ? [] : evidence(clueGrid, selected, 1)
  const lit = refs.active === 'target' ? [HIDDEN_TARGET] : refs.active === 'place' ? oneLocations : hiddenRow
  const marks = looking && !placed
    ? Object.fromEntries(hiddenRow.filter(i => !clueGrid[i]).map(i => [i, oneLocations.includes(i) ? '1' : '×']))
    : undefined
  function select(index: number) {
    if (placed) return
    setSelected(index)
    if (oneLocations.includes(index)) setPlaced(true)
  }

  return <section className="reader-passage digit-study" aria-labelledby="digit-title">
    <div className="prose passage-lead">
      <h2 id="digit-title">Куда поместится единица?</h2>
      <p>Вернёмся к сетке с семнадцатью числами. Посмотрите на {refs.link('row', 'четвёртый ряд сверху')}. В нём ещё нет единицы, а в конце решения она должна там быть.</p>
    </div>
    <div className="digit-layout">
      <div className="digit-board">
        <Board id={refs.id} label="Места для единицы в четвёртом ряду" values={placed ? writeDigit(clueGrid, HIDDEN_TARGET, 1) : clueGrid}
          given={clueGrid} lit={lit} selected={selected} marks={marks} witnesses={placed || selected === undefined || !hiddenRow.includes(selected) ? [] : causes.map(item => item.index)}
          onSelect={select} />
      </div>
      <div className="digit-desk prose">
        <p>У {refs.link('target', 'одной из пустых клеток')} есть несколько кандидатов: {candidates.join(', ')}. Можно ли всё же решить, что сюда вписать?</p>
        {!placed && <p>Выберите место в выделенном ряду. Если оно занято или единица уже есть среди соседей, сетка покажет причину.</p>}
        <button type="button" className="action" aria-pressed={looking && !placed} onClick={() => {
          if (placed) {
            setPlaced(false)
            setSelected(undefined)
          } else setLooking(!looking)
        }}>{placed ? 'Убрать единицу' : looking ? 'Скрыть пометки' : 'Проследить единицу'}</button>
        {looking && !placed && <p>Крестик отмечает клетку, куда единица не помещается.</p>}
        <p className="response" role="status">{!placed && selected !== undefined && (!hiddenRow.includes(selected)
          ? 'Выберите клетку в выделенном ряду.'
          : clueGrid[selected] ? 'Здесь уже стоит исходное число.'
            : causes.length ? `Единица уже есть ${[...new Set(causes.map(item => relationPhrase[item.relation]))].join(' и ')}.` : '')}</p>
        {placed && <p>Для единицы в ряду нашлось {refs.link('place', 'ровно одно место')}. Остальные числа всё ещё подходили этой клетке по соседям, но единице больше некуда идти. Такой ход называют «скрытой одиночкой» (<i lang="en">Hidden Single</i>).</p>}
      </div>
    </div>
  </section>
}

export function NegativeSpace() {
  return <>
    <div className="chapter" id="negative-space"><span lang="ja">間</span></div>
    <section className="reader-passage interval prose" aria-labelledby="interval-title">
      <h2 id="interval-title">Место между числами</h2>
      <p>В японском саду промежуток между камнями помогает увидеть, как они расположены относительно друг друга. Для такого промежутка есть слово «ма». В судоку пустая клетка тоже предлагает оглядеться: её соседи уже исключают часть ответов.</p>
    </section>
    <CellStudy />
    <DigitStudy />
    <section className="reader-passage last-practice" aria-labelledby="last-practice-title">
      <div className="prose passage-lead">
        <h2 id="last-practice-title">Следующий ход меняет задачу</h2>
        <p>Есть два вопроса, с которых можно начать. «Что ещё подходит этой клетке?» и «Где ещё может стоять это число?» Попробуйте оба на новой маленькой сетке.</p>
        <p>После каждого хода посмотрите, какие варианты исчезли у соседей. Иногда этого достаточно, чтобы увидеть следующий ход.</p>
      </div>
      <Practice initial={practiceGrid} guided />
    </section>
    <section className="reader-passage next-thought prose" aria-label="Переход к следующей главе">
      <p>Иногда у каждой пустой клетки остаётся по нескольку кандидатов, и у каждого числа есть несколько мест. Тогда стоит отойти от одной клетки и посмотреть, что ряд и квадрат вместе говорят о числе.</p>
    </section>
    <div className="chapter borrowed" id="borrowed-scenery"><span lang="ja">借景</span></div>
  </>
}
