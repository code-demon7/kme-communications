import { useEffect, useRef } from 'react'

export default function Cursor() {
  const dot = useRef(null)
  const ring = useRef(null)

  useEffect(() => {
    if (window.matchMedia('(pointer: coarse)').matches) return
    const d = dot.current, r = ring.current
    if (!d || !r) return
    d.style.opacity = '0'; r.style.opacity = '0'
    let mx = window.innerWidth / 2, my = window.innerHeight / 2
    let rx = mx, ry = my
    let raf
    let shown = false
    const move = (e) => {
      if (!shown) { shown = true; d.style.opacity = '1'; r.style.opacity = '1' }
      mx = e.clientX; my = e.clientY
      d.style.transform = `translate3d(${mx}px,${my}px,0)`
      const t = e.target
      const hot = t && t.closest && t.closest('a,button,.work-card,.office-row,.cap')
      r.classList.toggle('grow', !!hot)
    }
    const loop = () => {
      rx += (mx - rx) * 0.14
      ry += (my - ry) * 0.14
      r.style.transform = `translate3d(${rx}px,${ry}px,0)`
      raf = requestAnimationFrame(loop)
    }
    window.addEventListener('pointermove', move)
    raf = requestAnimationFrame(loop)
    return () => { window.removeEventListener('pointermove', move); cancelAnimationFrame(raf) }
  }, [])

  return (
    <>
      <div ref={dot} className="cursor" aria-hidden="true" />
      <div ref={ring} className="cursor-ring" aria-hidden="true" />
    </>
  )
}
