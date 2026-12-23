import { useEffect, useRef, useState } from 'react'
import { Routes, Route, useLocation, Link, NavLink } from 'react-router-dom'
import Lenis from 'lenis'
import Cursor from './components/Cursor.jsx'
import Reveal from './components/Reveal.jsx'
import { nav, contact } from './data/site.js'
import Home from './pages/Home.jsx'
import About from './pages/About.jsx'
import Services from './pages/Services.jsx'
import ServiceDetail from './pages/ServiceDetail.jsx'
import Work from './pages/Work.jsx'
import ProjectDetail from './pages/ProjectDetail.jsx'
import Group from './pages/Group.jsx'
import Industries from './pages/Industries.jsx'
import Insights from './pages/Insights.jsx'
import Contact from './pages/Contact.jsx'
import NotFound from './pages/NotFound.jsx'

function Intro() {
  const [done, setDone] = useState(true)
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced) return
    if (sessionStorage.getItem('kme-intro') === '1') return
    setDone(false)
    document.body.classList.add('is-locked')
    const t = setTimeout(() => {
      setDone(true)
      sessionStorage.setItem('kme-intro', '1')
      document.body.classList.remove('is-locked')
    }, 2100)
    return () => { clearTimeout(t); document.body.classList.remove('is-locked') }
  }, [])
  if (done) return null
  return (
    <div className="intro" onClick={() => { setDone(true); sessionStorage.setItem('kme-intro', '1'); document.body.classList.remove('is-locked') }}>
      <div className="intro-mark" aria-hidden="true"><span>K</span><span>M</span><span>E</span></div>
      <div className="intro-bar"><i /></div>
      <button className="intro-skip" onClick={(e) => { e.stopPropagation(); setDone(true); sessionStorage.setItem('kme-intro', '1'); document.body.classList.remove('is-locked') }}>Skip intro</button>
    </div>
  )
}

function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const loc = useLocation()
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
  useEffect(() => { setOpen(false) }, [loc.pathname])
  useEffect(() => { document.body.classList.toggle('is-locked', open) }, [open])

  return (
    <>
      <header className={`nav ${scrolled ? 'scrolled' : ''}`}>
        <div className="wrap nav-inner">
          <Link to="/" className="brand" aria-label="KME Communications concept, home">
            <span>KME<span className="star">✳</span></span>
            <small>COMMUNICATIONS</small>
          </Link>
          <nav className="nav-links" aria-label="Primary">
            {nav.map((n) => (
              <NavLink key={n.to} to={n.to} className={({ isActive }) => (isActive ? 'active' : '')}>{n.label}</NavLink>
            ))}
          </nav>
          <Link to="/contact" className="nav-cta">Start a project</Link>
          <button className={`burger ${open ? 'open' : ''}`} aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} onClick={() => setOpen((v) => !v)}>
            <span /><span />
          </button>
        </div>
      </header>
      <div className={`mobile-menu ${open ? 'open' : ''}`}>
        {nav.map((n) => <Link key={n.to} to={n.to}>{n.label}</Link>)}
        <Link to="/contact">Contact</Link>
        <div className="mm-foot">
          <div>{contact.email}</div>
          <div>{contact.phones[0].value}</div>
        </div>
      </div>
    </>
  )
}

function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="footer-grid">
          <div>
            <div className="brand" style={{ marginBottom: 18 }}><span>KME<span className="star">✳</span></span></div>
            <p style={{ color: 'rgba(221,230,242,.6)', fontSize: '.86rem', maxWidth: '34ch' }}>
              Healthcare-first marketing, medical communications and event production across MENA, Europe and global markets.
            </p>
          </div>
          <div>
            <h4>Navigate</h4>
            <ul>
              {nav.map((n) => <li key={n.to}><Link to={n.to}>{n.label}</Link></li>)}
              <li><Link to="/contact">Contact</Link></li>
            </ul>
          </div>
          <div>
            <h4>Offices</h4>
            <ul>
              <li>Cairo · Egypt</li>
              <li>Riyadh · Saudi Arabia</li>
              <li>Dubai · United Arab Emirates</li>
              <li>Istanbul · Türkiye</li>
              <li>London · United Kingdom</li>
            </ul>
          </div>
          <div>
            <h4>Inquiries</h4>
            <ul>
              <li><a href={`mailto:${contact.email}`}>{contact.email}</a></li>
              {contact.phones.map((p) => <li key={p.href}><a href={`tel:${p.href}`}>{p.value}</a></li>)}
              <li><a href={contact.instagram} target="_blank" rel="noreferrer">Instagram</a></li>
              <li><a href={contact.linkedin} target="_blank" rel="noreferrer">LinkedIn</a></li>
            </ul>
          </div>
        </div>
        <p className="disclaimer">
          Independent concept proposal. This site is a design and engineering concept created to demonstrate an idea for
          KME Communications LTD. It is not an official website, and it does not imply any commission, partnership or
          endorsement by KME Communications LTD or any of the companies named on it.
        </p>
        <div className="footer-bottom">
          <span>Concept build · {new Date().getFullYear()}</span>
          <span>Cairo · Riyadh · Dubai · Istanbul · London</span>
        </div>
      </div>
    </footer>
  )
}

export default function App() {
  const lenisRef = useRef(null)
  const loc = useLocation()

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced) return
    const lenis = new Lenis({ duration: 1.05, smoothWheel: true, wheelMultiplier: 1 })
    lenisRef.current = lenis
    let raf
    const loop = (t) => { lenis.raf(t); raf = requestAnimationFrame(loop) }
    raf = requestAnimationFrame(loop)
    return () => { cancelAnimationFrame(raf); lenis.destroy(); lenisRef.current = null }
  }, [])

  useEffect(() => {
    if (lenisRef.current) lenisRef.current.scrollTo(0, { immediate: true })
    else window.scrollTo(0, 0)
  }, [loc.pathname])

  return (
    <>
      <Intro />
      <Cursor />
      <Nav />
      <Reveal />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Services />} />
          <Route path="/services/:slug" element={<ServiceDetail />} />
          <Route path="/work" element={<Work />} />
          <Route path="/work/:slug" element={<ProjectDetail />} />
          <Route path="/group" element={<Group />} />
          <Route path="/industries" element={<Industries />} />
          <Route path="/insights" element={<Insights />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </>
  )
}
