import React, { Suspense, useEffect, useRef, useState } from 'react'

export function webglSupported() {
  try {
    const c = document.createElement('canvas')
    return !!(window.WebGLRenderingContext && (c.getContext('webgl') || c.getContext('experimental-webgl')))
  } catch (e) {
    return false
  }
}

class Boundary extends React.Component {
  constructor(p) { super(p); this.state = { failed: false } }
  static getDerivedStateFromError() { return { failed: true } }
  componentDidCatch() {}
  render() { return this.state.failed ? (this.props.fallback || null) : this.props.children }
}

/**
 * Mounts a WebGL scene only when it is near the viewport, and only when the device
 * supports WebGL and the visitor has not asked for reduced motion.
 */
export default function Scene({ children, fallback = null, className = '', rootMargin = '220px', eager = false }) {
  const ref = useRef(null)
  const [show, setShow] = useState(eager)
  const [ok, setOk] = useState(true)

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!webglSupported() || reduced) setOk(false)
  }, [])

  useEffect(() => {
    if (show || !ok) return
    const el = ref.current
    if (!el || !('IntersectionObserver' in window)) { setShow(true); return }
    const io = new IntersectionObserver(
      (entries) => { if (entries.some((e) => e.isIntersecting)) setShow(true) },
      { rootMargin }
    )
    io.observe(el)
    return () => io.disconnect()
  }, [show, ok, rootMargin])

  return (
    <div ref={ref} className={className}>
      {ok ? (
        show ? (
          <Suspense fallback={fallback}>
            <Boundary fallback={fallback}>{children}</Boundary>
          </Suspense>
        ) : (
          fallback
        )
      ) : (
        fallback
      )}
    </div>
  )
}
