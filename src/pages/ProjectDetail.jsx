import { Link, useParams, Navigate } from 'react-router-dom'
import { projects } from '../data/site.js'

export default function ProjectDetail() {
  const { slug } = useParams()
  const p = projects.find((x) => x.slug === slug)
  if (!p) return <Navigate to="/work" replace />
  const next = projects[(projects.findIndex((x) => x.slug === slug) + 1) % projects.length]
  return (
    <>
      <section className="page-hero">
        <div className="wrap">
          <p className="eyebrow"><span className="dot" />{p.category} · {p.market}</p>
          <h1>{p.client}<br />{p.title}</h1>
          <p className="lede">{p.overview}</p>
        </div>
      </section>
      <section className="section">
        <div className="wrap">
          <div className={`art art-${p.art}`} style={{ aspectRatio: '21/9', border: '1px solid var(--line)' }} />
          <div className="two-col" style={{ marginTop: 'clamp(28px,5vh,56px)' }}>
            <div>
              <p className="eyebrow"><span className="dot" />KME&rsquo;s role</p>
              <p className="lede" style={{ marginTop: 14 }}>{p.role}</p>
            </div>
            <div className="prose">
              <h3>Overview</h3>
              <p>{p.overview}</p>
              <h3>What is verified</h3>
              <p>{p.note} Client, category and market come from the company&rsquo;s own published project listing. Results, attendance and budget are not public, so they are not stated here.</p>
            </div>
          </div>
          <div style={{ marginTop: 'clamp(34px,6vh,64px)', display: 'flex', gap: 14, flexWrap: 'wrap' }}>
            <Link className="btn btn-primary" to="/contact">Start a project</Link>
            <Link className="btn btn-ghost" to={`/work/${next.slug}`}>Next: {next.client}</Link>
          </div>
        </div>
      </section>
    </>
  )
}
