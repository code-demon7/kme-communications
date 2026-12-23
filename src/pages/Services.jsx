import { Link } from 'react-router-dom'
import { services } from '../data/site.js'

export default function Services() {
  return (
    <>
      <section className="page-hero">
        <div className="wrap">
          <p className="eyebrow"><span className="dot" />Services</p>
          <h1>Six disciplines, one delivery system.</h1>
          <p className="lede">
            Pharma marketing, medical communications, events and production across MENA, Europe and global markets.
            Each discipline can stand alone; together they remove the handoffs that cost time and consistency.
          </p>
        </div>
      </section>
      <section className="section">
        <div className="wrap">
          <div className="caps">
            {services.map((s) => (
              <Link className="cap reveal" to={`/services/${s.slug}`} key={s.slug}>
                <span className="n">{s.n}</span>
                <h3>{s.title}</h3>
                <p>{s.short}</p>
                <span className="arrow">→</span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
