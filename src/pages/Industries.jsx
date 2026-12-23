import { Link } from 'react-router-dom'
import { industries } from '../data/site.js'

export default function Industries() {
  return (
    <>
      <section className="page-hero">
        <div className="wrap">
          <p className="eyebrow"><span className="dot" />Industries</p>
          <h1>Where the work happens.</h1>
          <p className="lede">
            Healthcare and life sciences are the centre of gravity. The same disciplines carry into corporate,
            public sector and consumer work where execution quality matters.
          </p>
        </div>
      </section>
      <section className="section">
        <div className="wrap">
          <div className="caps">
            {industries.map((i, n) => (
              <div className="cap reveal" key={i.name}>
                <span className="n">{String(n + 1).padStart(2, '0')}</span>
                <h3>{i.name}</h3>
                <p>{i.text}</p>
                <span className="arrow">·</span>
              </div>
            ))}
          </div>
          <div style={{ marginTop: 40 }}>
            <Link className="btn btn-primary" to="/contact">Start a project</Link>
          </div>
        </div>
      </section>
    </>
  )
}
