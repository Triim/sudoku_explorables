import { useEffect, useRef, useState } from 'react'
import { Board } from './Board'
import { useReferences } from './useReferences'
import { Practice } from './Practice'
import { alternate, clueGrid, COMPLETION, MINI_COMPLETION, MINI_GRID, removedClue, writeDigit } from './logic'

const historyTitles = ['Number Place', 'Sudoku', 'Su Doku']
const historyNames = ['Dell Pencil Puzzles', 'Puzzle Communication Nikoli', 'The Times']
const paired = clueGrid.map((value, i) => value || (clueGrid[80 - i] ? COMPLETION[i]! : 0))
const removedGrid = writeDigit(clueGrid, removedClue, 0)
const differences = COMPLETION.flatMap((digit, i) => digit !== alternate[i] ? [i] : [])
const emptyClassic = Array<number>(81).fill(0)

function ScaleAndSymbols() {
  const [classic, setClassic] = useState(false)
  const [letters, setLetters] = useState(false)
  return <section className="reader-passage scale-passage" aria-labelledby="scale-title">
    <div className="prose passage-lead">
      <h2 id="scale-title">Те же правила, больше места</h2>
      <p>Попробуйте заменить каждую цифру буквой. Если в клетке стояла единица, теперь в ней будет А. У двоек будет своя буква, и так для всех четырёх цифр.</p>
    </div>
    <div className="scale-study" data-classic={classic}>
      <div className="scale-board"><Board label={classic ? 'Классическая сетка девять на девять' : 'Заполненная сетка четыре на четыре'}
        values={classic ? emptyClassic : MINI_COMPLETION} symbols={letters && !classic ? ['А', 'Б', 'В', 'Г'] : undefined} /></div>
      <div className="scale-copy prose">
        <p>Ряды, столбцы и квадраты по-прежнему содержат по одному знаку каждого вида. Складывать или умножать их при решении не нужно.</p>
        <div className="view-controls">
          <button type="button" className="action" aria-pressed={letters && !classic} onClick={() => { setClassic(false); setLetters(classic || !letters) }}>{letters && !classic ? 'Вернуть цифры' : 'Заменить цифры буквами'}</button>
          <button type="button" className="return" aria-pressed={classic} onClick={() => setClassic(!classic)}>{classic ? 'Вернуться к 4 × 4' : 'Перейти к 9 × 9'}</button>
        </div>
        <p>В классическом судоку в каждом ряду, столбце и квадрате должны стоять все числа от 1 до 9. Всего квадратов девять. В каждом по три клетки в ширину и в высоту.</p>
      </div>
    </div>
  </section>
}

function PrintJourney() {
  const [edition, setEdition] = useState(0)
  const [turned, setTurned] = useState(false)
  const steps = useRef<HTMLDivElement>(null)
  const refs = useReferences<'pair'>()
  const rotated = edition === 1 && turned
  useEffect(() => {
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) if (entry.isIntersecting) setEdition(Number(entry.target.getAttribute('data-edition')))
    }, { rootMargin: '-56% 0px -43% 0px' })
    steps.current?.querySelectorAll('[data-edition]').forEach(step => observer.observe(step))
    return () => observer.disconnect()
  }, [])

  return <section className="reader-passage print-journey" aria-labelledby="print-title">
    <div className="prose passage-lead"><h2 id="print-title">Из журнала в газету</h2></div>
    <div className="print-layout">
      <div className="print-stand">
        <figure className="print-sheet" data-print={edition} aria-label="Схема журнальной или газетной полосы">
          <figcaption className="print-name" lang="en">{historyNames[edition]}</figcaption>
          <div className="print-title" lang="en">{historyTitles[edition]}</div>
          <div className="print-board" data-turned={rotated}>
            <Board id={refs.id} label="Расположение исходных чисел на печатной полосе"
              values={edition === 0 ? clueGrid : paired} lit={edition === 1 && refs.active ? [7, 73] : []} />
          </div>
        </figure>
      </div>
      <div className="print-steps" ref={steps}>
        <article className="prose print-step" data-edition="0">
          <h3>США, 1979</h3>
          <p>В журнале издательства Dell появилась головоломка <i lang="en">Number Place</i>. Её авторство обычно приписывают Говарду Гарнсу, архитектору из Индианы. Правила уже были знакомые: девять на девять и квадраты по три клетки в сторону.</p>
          <p><a href="https://www.ams.jhu.edu/~castello/150/handouts/SudokuEpidemic.pdf">История Number Place</a></p>
        </article>
        <article className="prose print-step" data-edition="1">
          <h3>Япония, 1984</h3>
          <p>Маки Кадзи заметил головоломку в американском журнале и показал её читателям Nikoli. Длинное название вскоре сократили до «судоку». В 1986 году редакция ввела ещё одно условие для авторов: располагать исходные числа симметрично.</p>
          <p>Посмотрите на {refs.link('pair', 'пару клеток')} по разные стороны от центра. При повороте занятые места совпадут. Сами цифры в этих местах могут различаться, а правила решения остаются прежними.</p>
          <button className="action" type="button" aria-pressed={turned} onClick={() => { setEdition(1); setTurned(!turned) }}>{turned ? 'Повернуть обратно' : 'Повернуть сетку на 180°'}</button>
          <p><a href="https://www.nikoli.co.jp/en/puzzles/sudoku/">История судоку у Nikoli</a></p>
        </article>
        <article className="prose print-step" data-edition="2">
          <h3>Великобритания, 2004</h3>
          <p>Уэйн Гулд, бывший судья, в 1997 году нашёл сборник судоку в Токио. Он написал программу, которая составляла задачи, и предложил их лондонской <i lang="en">The Times</i>. В ноябре 2004 года газета напечатала первую задачу. Вскоре судоку стали выходить в других газетах и странах.</p>
          <p><a href="https://www.news.co.uk/our-history/history-the-times/">Архив The Times</a> · <a href="https://time.com/collections/the-2006-time-100/7376371/wayne-gould/">Профиль Уэйна Гулда</a></p>
        </article>
      </div>
    </div>
  </section>
}

function FewClues() {
  const [view, setView] = useState<'clues' | 'first' | 'second'>('clues')
  const [reduced, setReduced] = useState(false)
  const [compare, setCompare] = useState(true)
  const refs = useReferences<'removed' | 'differences'>()
  const solved = view !== 'clues'
  const grid = view === 'clues' ? (reduced ? removedGrid : clueGrid) : view === 'first' ? COMPLETION : alternate
  const comparing = solved && compare && reduced
  return <section className="reader-passage few-clues" aria-labelledby="clues-title">
    <div className="prose passage-lead">
      <h2 id="clues-title">Что удерживает решение</h2>
      <p>В газетной задаче мы видим только часть чисел. Все остальные должен определить их узор. В этой сетке открыты семнадцать клеток, и с ними возможен ровно один результат.</p>
    </div>
    <div className="clue-study">
      <div className="clue-board">
        <Board id={refs.id} label={solved ? 'Заполненная сетка' : 'Сетка с исходными числами'} values={grid}
          given={reduced ? removedGrid : clueGrid} selected={reduced ? removedClue : undefined}
          lit={refs.active === 'removed' ? [removedClue] : refs.active === 'differences' || comparing ? differences : []} />
      </div>
      <div className="clue-desk prose">
        <p className="clue-number" aria-live="polite">{reduced ? '16' : '17'} <span>исходных чисел</span></p>
        {!reduced && <p>Найдите {refs.link('removed', 'единицу в верхнем ряду')}. Уберём её и посмотрим, что изменится.</p>}
        {reduced && view === 'clues' && <p>Единицу убрали. Посмотрите, какие заполнения допускают оставшиеся числа.</p>}
        {reduced && solved && <p>Оба заполнения сохраняют все оставшиеся исходные числа. Они расходятся в {refs.link('differences', `${differences.length} клетках`)}. В выделенной клетке верхнего ряда стоит {grid[removedClue]}.</p>}
        <div className="view-controls clue-controls" role="group" aria-label="Вид сетки">
          <button type="button" className="action" aria-pressed={view === 'clues'} onClick={() => setView('clues')}>Исходные числа</button>
          <button type="button" className="action" aria-pressed={view === 'first'} onClick={() => setView('first')}>{reduced ? 'Первое заполнение' : 'Показать решение'}</button>
          {reduced && <button type="button" className="action" aria-pressed={view === 'second'} onClick={() => setView('second')}>Другое заполнение</button>}
        </div>
        <div className="view-controls clue-actions">
          <button type="button" className="return" onClick={() => { setReduced(!reduced); setView('clues') }}>{reduced ? 'Вернуть единицу' : 'Убрать единицу'}</button>
          {reduced && solved && <button type="button" className="return" aria-pressed={compare} onClick={() => setCompare(!compare)}>{compare ? 'Скрыть различия' : 'Подсветить различия'}</button>}
        </div>
      </div>
    </div>
    <div className="prose clue-coda">
      <p>Семнадцать — минимум для единственного решения в классическом судоку. Макгуайр, Тугеманн и Чиварио доказали это компьютерным перебором: с шестнадцатью исходными числами единственного решения быть не может. Даже семнадцати хватает лишь при удачном расположении.</p>
      <p>Уникальность говорит о числе ответов. Сложность зависит от того, какие ходы приходится находить по пути. Две задачи с одинаковым количеством исходных чисел могут решаться совсем по-разному.</p>
      <p><a href="https://arxiv.org/abs/1201.0749">Доказательство минимума</a></p>
    </div>
  </section>
}

export function Prologue() {
  return <>
    <section className="reader-passage first-practice" aria-labelledby="first-practice-title">
      <div className="prose passage-lead">
        <h2 id="first-practice-title">Четыре на четыре</h2>
        <p>Теперь попробуйте заполнить все клетки небольшой задачи. Ищите ряд, столбец или квадрат, где уже стоят три из четырёх чисел. Четвёртое можно вписать.</p>
      </div>
      <Practice initial={MINI_GRID} />
    </section>
    <ScaleAndSymbols />
    <PrintJourney />
    <section className="reader-passage enumeration prose" aria-labelledby="count-title">
      <h2 id="count-title">Сколько есть заполненных сеток?</h2>
      <p>Если считать каждое расположение цифр отдельно, в том числе повороты и замены цифр, получится</p>
      <p className="grid-count">6 670 903 752 021 072 936 960</p>
      <p>заполненных сеток 9 × 9. Берترام Фельгенхауэр и Фрейзер Джарвис получили это число перебором. Сначала они собрали варианты верхних трёх рядов, а затем подсчитали, сколькими способами можно достроить остальные.</p>
      <p><a href="https://www.afjarvis.org.uk/sudoku/bertram.html">Подсчёт Фельгенхауэра и Джарвиса</a></p>
    </section>
    <FewClues />
  </>
}
