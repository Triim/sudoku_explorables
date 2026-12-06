import { queryChoice } from '../lab/query'
import { copy } from '../lab/specimens'
import { RevealSingle, SpecimenNote, Variants } from '../lab/shared'

export default function Editorial() {
  const variant = queryChoice('variant', ['measure', 'margin', 'field'], 'measure')
  const language = queryChoice('lang', ['en', 'ru'], 'en') as 'en' | 'ru'
  const text = copy[language]
  return <div className="visual-lab">
    <Variants value={variant} items={[["measure", "01 / Measure"], ["margin", "02 / Margin"], ["field", "03 / Field"]]}/>
    <Variants param="lang" value={language} items={[["en", "English specimen"], ["ru", "Русский образец"]]}/>
    <article className={`editorial editorial-${variant}`} lang={language}>
      <div className="editorial-folio"><span>02 / STUDIES IN PERCEPTION</span><span>NS—01</span></div>
      <header className="chapter-heading"><span className="chapter-kanji" lang="ja">間</span><div><p className="chapter-subtitle">{text.subtitle}<span lang="en">{language === 'ru' ? ' / Negative Space' : ''}</span></p><h2>{text.title}</h2></div></header>
      <div className="editorial-prose"><p className="editorial-lead">{text.lead}</p><p>{text.body}</p><p className="marginalia">{language === 'en' ? 'A study in what cannot be.' : 'Исследование невозможного.'}</p></div>
      <figure className="editorial-figure"><RevealSingle/><figcaption>{text.caption}</figcaption></figure>
      <div className="editorial-end"><span>01 — 02 — 03</span><span>Possibility → necessity</span></div>
    </article>
    <SpecimenNote/><p className="review-note">Same text and state in all three compositions. Titles are provisional editorial pairings. Language buttons compare specimens; they do not choose a publication language.</p>
  </div>
}
