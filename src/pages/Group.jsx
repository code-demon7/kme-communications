import { Link } from 'react-router-dom'
import { group } from '../data/site.js'

export default function Group() {
  return (
    <>
      <section className="page-hero">
        <div className="wrap">
          <p className="eyebrow"><span className="dot" />The group</p>
          <h1>Three brands, one delivery system.</h1>
          <p className="lede">
            KME Communications LTD works as a group. Advertising in Egypt and Saudi Arabia, exhibition and conference
            delivery in the UAE — each brand with its own market, all of them on the same brief.
          </p>
        </div>
      </section>
      <section className="section">
        <div className="wrap">
          <div className="group-grid">
            {group.map((g) => (
              <article className="group-card reveal" key={g.name}>
                <div>
                  <span className="idx">{g.idx}</span>
                  <h3>{g.name}</h3>
                  <p>{g.text}</p>
                </div>
                <div className="loc">{g.market}</div>
              </article>
            ))}
          </div>
          <div className="prose" style={{ marginTop: 'clamp(34px,6vh,64px)' }}>
            <h3>How the structure helps</h3>
            <p>
              A single brief can move between advertising, medical communications and exhibition delivery without
              leaving the group. The team that writes the strategy is in the same organisation as the team that
              fabricates the stand, which is where most programmes lose time.
            </p>
            <p>
              The group operates from five office markets: Cairo, Riyadh, Dubai, Istanbul and London.
            </p>
          </div>
          <div style={{ marginTop: 34 }}>
            <Link className="btn btn-primary" to="/contact">Start a project</Link>
          </div>
        </div>
      </section>
    </>
  )
}
