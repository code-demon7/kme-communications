import { useState } from 'react'
import { Link } from 'react-router-dom'
import { projects } from '../data/site.js'

const filters = ['All', 'Events', 'Exhibitions', 'Digital']

export default function Work() {
  const [filter, setFilter] = useState('All')
  const list = filter === 'All' ? projects : projects.filter((p) => p.category === filter)
  return (
    <>
      <section className="page-hero">
        <div className="wrap">
          <p className="eyebrow"><span className="dot" />Selected work</p>
          <h1>Work that had to happen on a date.</h1>
          <p className="lede">
            Healthcare congresses, launches and exhibitions published by KME. Every project here is one the company
            publishes itself; where a detail is not public, it is not stated.
          </p>
        </div>
      </section>
      <section className="section">
        <div className="wrap">
          <div className="filters">
            {filters.map((f) => (
              <button key={f} className={`chip ${filter === f ? 'on' : ''}`} onClick={() => setFilter(f)}>{f}</button>
            ))}
          </div>
          <div className="work-grid">
            {list.map((p) => (
              <Link className="work-card reveal in" to={`/work/${p.slug}`} key={p.slug}>
                <div className={`art art-${p.art}`} />
                <div className="meta">
                  <div>
                    <h3>{p.client} — {p.title}</h3>
                    <div className="cat">{p.category} · {p.market}</div>
                  </div>
                  <span className="yr">View</span>
                </div>
              </Link>
            ))}
          </div>
          <p className="form-note" style={{ marginTop: 26 }}>
            Project imagery is represented by original artwork in this concept, pending photography supplied by the company.
          </p>
        </div>
      </section>
    </>
  )
}
