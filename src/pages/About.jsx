import { Link } from 'react-router-dom'
import { stats, offices } from '../data/site.js'

const phases = [
  ['01', 'Discover', 'We define the business objective, audience, market conditions, constraints, timing and success criteria.'],
  ['02', 'Shape', 'We translate the brief into a strategic approach, concept direction and scope architecture.'],
  ['03', 'Design', 'We build the story through copy, visual systems, layouts, spatial design and presentation logic.'],
  ['04', 'Validate', 'We align claims, references, technical details, organiser requirements and execution readiness.'],
  ['05', 'Produce', 'We coordinate content output, digital build, fabrication and the technical delivery plan.'],
  ['06', 'Deliver', 'We run it on site, then stay accountable for what the work was supposed to achieve.']
]

export default function About() {
  return (
    <>
      <section className="page-hero">
        <div className="wrap">
          <p className="eyebrow"><span className="dot" />About KME</p>
          <h1>Built for brands that need more than a supplier.</h1>
          <p className="lede">
            Founded in Cairo in 2009, KME now operates from five office markets — Cairo, Riyadh, Dubai, Istanbul and
            London — connecting strategy, medical communications, creative production, digital execution and live event
            delivery under one roof.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="wrap two-col">
          <div>
            <p className="eyebrow"><span className="dot" />The company</p>
            <h2 style={{ fontSize: 'clamp(1.7rem,3.6vw,2.8rem)', marginTop: 16 }}>Healthcare depth, production discipline.</h2>
          </div>
          <div className="prose">
            <p>
              KME began in Egypt as Dynamics Consulting &amp; Advertising. Today the group works across healthcare and
              life sciences, corporate communications, education, public sector, destination experiences, employee
              engagement and consumer activations — anywhere execution quality matters as much as concept quality.
            </p>
            <p>
              Healthcare and life sciences remain the centre of gravity. Medical and regulatory understanding is not a
              review step bolted on at the end; it shapes the strategy, the copy and the room the work eventually
              happens in.
            </p>
            <h3>One accountable partner</h3>
            <p>
              Strategy, creative, content, production and execution are managed through one connected system rather than
              a chain of disconnected suppliers. That is the difference between a concept that survives contact with a
              venue and one that does not.
            </p>
            <h3>Regional and European agility</h3>
            <p>
              The group structure means a pharma brand launching in Riyadh can work with the same team managing their
              congress presence in Dubai, and a European programme can be run from the London office with production
              support from Istanbul.
            </p>
          </div>
        </div>
        <div className="wrap">
          <div className="stat-grid">
            {stats.map((s) => <div className="stat" key={s.label}><b>{s.value}</b><span>{s.label}</span></div>)}
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="section-head">
            <div>
              <p className="eyebrow"><span className="dot" />How we work</p>
              <h2>Six connected phases.</h2>
            </div>
            <p className="lead">
              Every project runs through the same six phases. It reduces fragmentation, protects quality, and gives
              clients one reliable point of accountability across every discipline.
            </p>
          </div>
          <div className="timeline">
            {phases.map(([n, t, d]) => (
              <div className="tl-row reveal" key={n}>
                <span className="y">{n} — {t}</span>
                <p>{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="section-head">
            <div>
              <p className="eyebrow"><span className="dot" />Presence</p>
              <h2>Office markets.</h2>
            </div>
            <p className="lead">Five published office markets across the Middle East, Türkiye and the United Kingdom.</p>
          </div>
          <div className="office-list">
            {offices.map((o) => (
              <div className="office-row" key={o.city}>
                <span className="city">{o.city}</span>
                <span className="role">{o.country} · {o.note}</span>
                <span className="tme">{o.tz}</span>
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
