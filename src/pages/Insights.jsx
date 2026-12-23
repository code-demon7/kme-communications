import { insights } from '../data/site.js'

export default function Insights() {
  return (
    <>
      <section className="page-hero">
        <div className="wrap">
          <p className="eyebrow"><span className="dot" />Insights</p>
          <h1>Notes on how the work gets made.</h1>
          <p className="lede">
            Three short pieces written for this concept, drawn from the way the group describes its own practice.
            They are labelled as concept editorial, not as published company articles.
          </p>
        </div>
      </section>
      <section className="section">
        <div className="wrap">
          <div className="caps">
            {insights.map((i, n) => (
              <article className="cap reveal" key={i.slug}>
                <span className="n">{String(n + 1).padStart(2, '0')}</span>
                <div>
                  <h3>{i.title}</h3>
                  <p style={{ marginTop: 10 }}>{i.text}</p>
                </div>
                <span className="tag">Concept editorial · {i.kicker}</span>
                <span className="arrow">·</span>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
