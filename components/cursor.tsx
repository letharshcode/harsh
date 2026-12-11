'use client'

import { useEffect, useRef } from 'react'
import { gsap, canHover } from '@/lib/gsap'

// Dot follows instantly, ring trails. Elements opt in with data-cursor="view|link|text" and data-cursor-label.
export function Cursor() {
  const dot = useRef<HTMLDivElement>(null)
  const ring = useRef<HTMLDivElement>(null)
  const label = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    if (!canHover()) return
    const d = dot.current
    const r = ring.current
    if (!d || !r) return
    document.documentElement.classList.add('has-cursor')
    d.classList.add('cur-hidden')
    r.classList.add('cur-hidden')

    const dx = gsap.quickTo(d, 'x', { duration: 0.05, ease: 'none' })
    const dy = gsap.quickTo(d, 'y', { duration: 0.05, ease: 'none' })
    const rx = gsap.quickTo(r, 'x', { duration: 0.5, ease: 'power3.out' })
    const ry = gsap.quickTo(r, 'y', { duration: 0.5, ease: 'power3.out' })

    const modes = ['is-link', 'is-view', 'is-text']
    const setMode = (m: string | null, text = '') => {
      modes.forEach((c) => r.classList.remove(c))
      if (m) r.classList.add(`is-${m}`)
      if (label.current) label.current.textContent = text
    }

    const move = (e: PointerEvent) => {
      d.classList.remove('cur-hidden')
      r.classList.remove('cur-hidden')
      dx(e.clientX)
      dy(e.clientY)
      rx(e.clientX)
      ry(e.clientY)
    }
    const over = (e: PointerEvent) => {
      const t = (e.target as HTMLElement).closest<HTMLElement>('[data-cursor], a, button, input, textarea')
      if (!t) return setMode(null)
      const m = t.dataset.cursor
      if (m === 'view') setMode('view', t.dataset.cursorLabel || 'View')
      else if (m === 'text' || t.matches('input, textarea')) setMode('text')
      else setMode('link')
    }
    const down = () => r.classList.add('is-down')
    const up = () => r.classList.remove('is-down')
    const leave = () => {
      d.classList.add('cur-hidden')
      r.classList.add('cur-hidden')
    }

    window.addEventListener('pointermove', move, { passive: true })
    window.addEventListener('pointerover', over, { passive: true })
    window.addEventListener('pointerdown', down)
    window.addEventListener('pointerup', up)
    document.documentElement.addEventListener('pointerleave', leave)
    return () => {
      document.documentElement.classList.remove('has-cursor')
      window.removeEventListener('pointermove', move)
      window.removeEventListener('pointerover', over)
      window.removeEventListener('pointerdown', down)
      window.removeEventListener('pointerup', up)
      document.documentElement.removeEventListener('pointerleave', leave)
    }
  }, [])

  return (
    <>
      <div ref={ring} aria-hidden="true" className="cur-ring">
        <span ref={label} />
      </div>
      <div ref={dot} aria-hidden="true" className="cur-dot" />
    </>
  )
}
