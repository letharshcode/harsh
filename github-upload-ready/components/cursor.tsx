'use client'

import { useEffect, useRef } from 'react'
import { gsap, canHover, prefersReduced } from '@/lib/gsap'

// Precision monochrome cursor: crisp central diamond + restrained outer reticle.
// Disabled automatically on touch devices and when prefers-reduced-motion is enabled.
export function Cursor() {
  const core = useRef<HTMLDivElement>(null)
  const reticle = useRef<HTMLDivElement>(null)
  const label = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    if (!canHover() || prefersReduced()) return
    const c = core.current
    const r = reticle.current
    if (!c || !r) return

    document.documentElement.classList.add('has-cursor')
    c.classList.add('cur-hidden')
    r.classList.add('cur-hidden')

    const cx = gsap.quickTo(c, 'x', { duration: 0.02, ease: 'none' })
    const cy = gsap.quickTo(c, 'y', { duration: 0.02, ease: 'none' })
    const rx = gsap.quickTo(r, 'x', { duration: 0.16, ease: 'power3.out' })
    const ry = gsap.quickTo(r, 'y', { duration: 0.16, ease: 'power3.out' })

    const reticleModes = ['is-link', 'is-view', 'is-text']
    const coreModes = ['is-view-active', 'is-text-active']

    const setMode = (mode: string | null, text = '') => {
      reticleModes.forEach((cls) => r.classList.remove(cls))
      coreModes.forEach((cls) => c.classList.remove(cls))
      if (mode) r.classList.add(`is-${mode}`)
      if (mode === 'view') c.classList.add('is-view-active')
      if (mode === 'text') c.classList.add('is-text-active')
      if (label.current) label.current.textContent = text
    }

    const move = (e: PointerEvent) => {
      if (e.pointerType && e.pointerType !== 'mouse' && e.pointerType !== 'pen') return
      c.classList.remove('cur-hidden')
      r.classList.remove('cur-hidden')
      cx(e.clientX)
      cy(e.clientY)
      rx(e.clientX)
      ry(e.clientY)
    }

    const over = (e: PointerEvent) => {
      const target = (e.target as HTMLElement | null)?.closest<HTMLElement>(
        '[data-cursor], a, button, summary, [role="tab"], input, textarea',
      )
      if (!target) {
        setMode(null)
        return
      }
      const mode = target.dataset.cursor
      if (mode === 'view') setMode('view', target.dataset.cursorLabel || 'Open')
      else if (mode === 'text' || target.matches('input, textarea')) setMode('text')
      else setMode('link')
    }

    const down = () => r.classList.add('is-down')
    const up = () => r.classList.remove('is-down')
    const leave = () => {
      c.classList.add('cur-hidden')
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
      cx.tween.kill()
      cy.tween.kill()
      rx.tween.kill()
      ry.tween.kill()
      c.classList.remove('cur-hidden', ...coreModes)
      r.classList.remove('cur-hidden', ...reticleModes, 'is-down')
    }
  }, [])

  return (
    <>
      <div ref={reticle} aria-hidden="true" className="cur-reticle">
        <span ref={label} />
      </div>
      <div ref={core} aria-hidden="true" className="cur-core" />
    </>
  )
}
