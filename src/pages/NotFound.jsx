import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <section className="page-hero" style={{ minHeight: '70svh' }}>
      <div className="wrap">
        <p className="eyebrow"><span className="dot" />404</p>
        <h1>That page isn&rsquo;t here.</h1>
        <p className="lede">The link may have moved. Start again from the beginning.</p>
        <div style={{ marginTop: 30 }}><Link className="btn btn-primary" to="/">Back to home</Link></div>
      </div>
    </section>
  )
}
