import { Link, useParams, Navigate } from 'react-router-dom'
import { services } from '../data/site.js'

export default function ServiceDetail() {
  const { slug } = useParams()
  const s = services.find((x) => x.slug === slug)
  if (!s) return <Navigate to="/services" replace />
  const others = services.filter((x) => x.slug !== slug)
  return (
    <>
      <section className="page-hero">
        <div className="wrap">
          <p className="eyebrow"><span className="dot" />Service {s.n}</p>
          <h1>{s.title}</h1>
          <p className="lede">{s.summary}</p>
        </div>
      </section>
      <section className="section">
        <div className="wrap two-col">
          <div className="prose">
            <h3>What this covers</h3>
            <ul>{s.bullets.map((b) => <li key={b}>{b}</li>)}</ul>
            <p>
              Work in this discipline is delivered by the same team that handles the next one, so nothing is
              re-briefed, re-explained or lost between suppliers.
            </p>
            <div style={{ marginTop: 30 }}>
              <Link className="btn btn-primary" to="/contact">Start a project</Link>
            </div>
          </div>
          <div>
            <p className="eyebrow" style={{ marginBottom: 16 }}><span className="dot" />Other services</p>
            {others.map((o) => (
              <Link className="list-link" to={`/services/${o.slug}`} key={o.slug}>
                <h3>{o.title}</h3>
                <span>{o.n}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
