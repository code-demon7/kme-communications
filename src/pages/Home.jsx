import { lazy, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Scene from '../components/Scene.jsx'
import { services, group, offices, projects, stats, clients } from '../data/site.js'

gsap.registerPlugin(ScrollTrigger)

const HeroScene = lazy(() => import('../three/HeroScene.jsx'))
const ExhibitionScene = lazy(() => import('../three/ExhibitionScene.jsx'))
const GlobeScene = lazy(() => import('../three/GlobeScene.jsx'))

export default function Home() {
  const heroRef = useRef(null)
  const manifestoRef = useRef(null)
  const [activeOffice, setActiveOffice] = useState(-1)

  useLayoutEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced) return
    const ctx = gsap.context(() => {
      gsap.from('.hero h1 .ln > span', { yPercent: 118, duration: 1.15, ease: 'expo.out', stagger: 0.09, delay: 0.25 })
      gsap.from(['.hero .eyebrow', '.hero-sub', '.hero-actions', '.hero-foot'], { y: 22, opacity: 0, duration: 1, ease: 'power3.out', stagger: 0.1, delay: 0.5 })
    }, heroRef)
    return () => ctx.revert()
  }, [])

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced) return
    const lines = gsap.utils.toArray('.manifesto-lines span')
    const triggers = lines.map((line) => ScrollTrigger.create({
      trigger: line,
      start: 'top 78%',
      end: 'bottom 34%',
      toggleClass: { targets: line, className: 'on' }
    }))
    return () => triggers.forEach((t) => t.kill())
  }, [])

  return (
    <>
      <section className="hero" ref={heroRef}>
        <div className="hero-canvas">
          <Scene className="hero-canvas" eager fallback={<div className="hero-fallback" />}>
            <HeroScene />
          </Scene>
        </div>
        <div className="hero-grad" />
        <div className="wrap hero-inner">
          <p className="eyebrow"><span className="dot" />KME Communications · International group</p>
          <h1>
            <span className="ln"><span>WE CREATE.</span></span>
            <span className="ln"><span>WE CONNECT.</span></span>
            <span className="ln"><span><em>WE MAKE IT HAPPEN.</em></span></span>
          </h1>
          <p className="hero-sub">
            Connecting strategy, creativity, technology and experiences to build meaningful brand impact —
            with healthcare depth, production discipline and five offices from Cairo to London.
          </p>
          <div className="hero-actions">
            <Link className="btn btn-primary" to="/work">Explore our work</Link>
            <Link className="btn btn-ghost" to="/about">Discover KME</Link>
          </div>
          <div className="hero-foot">
            <div className="hero-offices">
              {offices.map((o) => <span key={o.city}>{o.city}</span>)}
            </div>
            <div className="scroll-cue"><i />Scroll</div>
          </div>
        </div>
      </section>

      <section className="manifesto" ref={manifestoRef}>
        <div className="wrap">
          <p className="eyebrow"><span className="dot" />The position</p>
          <div className="manifesto-lines">
            <span>Strategy that <em>moves</em>.</span>
            <span>Content that <em>holds up</em>.</span>
            <span>Delivery that <em>lands</em>.</span>
          </div>
          <p className="manifesto-note">
            KME was founded in Cairo in 2009 and now works from five office markets — Cairo, Riyadh, Dubai,
            Istanbul and London — connecting strategy, medical communications, creative production, digital
            execution and live event delivery under one roof.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="section-head">
            <div>
              <p className="eyebrow"><span className="dot" />The group</p>
              <h2>One group.<br />Three brands.</h2>
            </div>
            <p className="lead">
              KME works as a group rather than a single agency. Advertising in Egypt and Saudi Arabia, exhibition
              and conference delivery in the UAE — the same teams on the brief, from strategy to the last cable on site.
            </p>
          </div>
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
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="section-head">
            <div>
              <p className="eyebrow"><span className="dot" />Capabilities</p>
              <h2>What we do.</h2>
            </div>
            <p className="lead">
              Six connected disciplines. Each one can stand alone, and each one is built to hand over cleanly to the next.
            </p>
          </div>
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

      <section className="stage">
        <div className="stage-canvas">
          <Scene className="stage-canvas" fallback={<div className="scene-skel" />}>
            <ExhibitionScene />
          </Scene>
        </div>
        <div className="wrap">
          <div className="stage-copy">
            <p className="eyebrow"><span className="dot" />Live experiences</p>
            <h2>Built to be stood in.</h2>
            <p>
              Congresses, launches, advisory boards and exhibitions. Concept, fabrication, technical coordination
              and on-site delivery held by the same team, so what was designed is what gets built.
            </p>
            <div className="stage-meta">
              <div><b>Congress</b>Design & delivery</div>
              <div><b>Exhibition</b>Stand & build</div>
              <div><b>Hybrid</b>Live & digital</div>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="section-head">
            <div>
              <p className="eyebrow"><span className="dot" />Global network</p>
              <h2>Five office markets.</h2>
            </div>
            <p className="lead">
              Move the pointer over the globe, or the list, to see where the group works from. Every marker is a
              published office market.
            </p>
          </div>
          <div className="globe-wrap">
            <div className="globe-canvas">
              <Scene className="globe-canvas" fallback={<div className="scene-skel" />}>
                <GlobeScene active={activeOffice} onHover={setActiveOffice} />
              </Scene>
            </div>
            <div className="office-list">
              {offices.map((o, i) => (
                <div
                  key={o.city}
                  className={`office-row ${activeOffice === i ? 'on' : ''}`}
                  onMouseEnter={() => setActiveOffice(i)}
                  onMouseLeave={() => setActiveOffice(-1)}
                >
                  <span className="city">{o.city}</span>
                  <span className="role">{o.country} · {o.note}</span>
                  <span className="tme">{o.tz}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="section-head">
            <div>
              <p className="eyebrow"><span className="dot" />Selected work</p>
              <h2>Published projects.</h2>
            </div>
            <p className="lead">
              Work KME publishes itself, across healthcare, congress and exhibition delivery. Project imagery is
              represented here by original artwork pending real photography.
            </p>
          </div>
          <div className="work-grid">
            {projects.slice(0, 4).map((p) => (
              <Link className="work-card reveal" to={`/work/${p.slug}`} key={p.slug}>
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
          <div style={{ marginTop: 34 }}>
            <Link className="btn btn-ghost" to="/work">All work</Link>
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <p className="eyebrow" style={{ marginBottom: 22 }}><span className="dot" />Healthcare & life sciences</p>
          <div className="clients-strip" aria-label="Clients published by KME">
            {clients.map((c) => <span key={c}>{c}</span>)}
          </div>
          <div className="stat-grid">
            {stats.map((s) => (
              <div className="stat" key={s.label}><b>{s.value}</b><span>{s.label}</span></div>
            ))}
          </div>
        </div>
      </section>

      <section className="cta">
        <div className="wrap">
          <p className="eyebrow"><span className="dot" />Next</p>
          <h2>LET&rsquo;S CREATE<br /><em>WHAT&rsquo;S NEXT.</em></h2>
          <p>Tell us what you are launching, where it has to happen, and what has to be true when it does.</p>
          <Link className="btn btn-primary" to="/contact">Start a project</Link>
        </div>
      </section>
    </>
  )
}
