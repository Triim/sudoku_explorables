import { experiments } from './experiments'

export function App() {
  const base = import.meta.env.BASE_URL
  const path = `/${window.location.pathname.slice(base.length)}`.replace(/\/$/, '') || '/'
  const experiment = experiments.find((item) => path === `/experiments/${item.slug}`)
  return (
    <>
      <a className="skip-link" href="#content">Skip to content</a>
      <header className="site-header">
        <a href={base}>Sudoku</a>
        <span>Preview laboratory</span>
      </header>
      <main id="content">
        {experiment ? <>
          <a className="back-link" href={base}>All experiments</a>
          <p className="eyebrow">{experiment.slug === 'grid-smoke' ? 'Technical smoke test' : 'Phase 02B / Visual Laboratory'}</p>
          <h1>{experiment.title}</h1>
          <p className="intro">{experiment.description}</p>
          <experiment.Component />
        </> : path === '/' ? <>
          <p className="eyebrow">Work in progress</p>
          <h1>Preview laboratory</h1>
          <p className="intro">Five studies in seeing: composition, notation, transformation, rhythm, and discovery. Every alternative stays open for comparison; no final visual identity is selected.</p>
          <section aria-labelledby="experiments-title">
            <h2 id="experiments-title">Experiments</h2>
            <ul className="experiment-list">{experiments.map((item) => <li key={item.slug}>
              <h3><a href={`${base}experiments/${item.slug}/`}>{item.title}</a></h3>
              <p>{item.description}</p>
              <span className="muted">{item.slug === 'grid-smoke' ? 'Phase 02A / Foundation' : 'Phase 02B / Working experiment'}</span>
            </li>)}</ul>
          </section>
        </> : <>
          <h1>Experiment not found</h1>
          <p>This experiment may have moved or been removed.</p>
          <a href={base}>Return to the laboratory</a>
        </>}
      </main>
      <footer>Sudoku explorable · Development preview</footer>
    </>
  )
}
