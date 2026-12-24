'use client'

import { useEffect, useRef } from 'react'
import { gsap, canHover, prefersReduced } from '@/lib/gsap'

// Ultra-restrained contextual pill reticle that appears ONLY over [data-cursor="view"]
// project surfaces. Keeps the native OS cursor completely intact and never distracts.
export function Cursor() {
  const reticle = useRef<HTMLDivElement>(null)
  const label = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    if (!canHover() || prefersReduced()) return
    const r = reticle.current
    if (!r) return

    const rx = gsap.quickTo(r, 'x', { duration: 0.14, ease: 'power3.out' })
    const ry = gsap.quickTo(r, 'y', { duration: 0.14, ease: 'power3.out' })
    gsap.set(r, { xPercent: -50 })

    let active = false

    const move = (e: PointerEvent) => {
      if (e.pointerType && e.pointerType !== 'mouse' && e.pointerType !== 'pen') return
      rx(e.clientX)
      ry(e.clientY - 26)
    }

    const over = (e: PointerEvent) => {
      const target = (e.target as HTMLElement | null)?.closest<HTMLElement>('[data-cursor="view"]')
      if (target) {
        if (label.current) label.current.textContent = target.dataset.cursorLabel || 'Open'
        if (!active) {
          active = true
          r.classList.add('is-visible')
        }
      } else if (active) {
        active = false
        r.classList.remove('is-visible')
      }
    }

    const leave = () => {
      active = false
      r.classList.remove('is-visible')
    }

    window.addEventListener('pointermove', move, { passive: true })
    window.addEventListener('pointerover', over, { passive: true })
    document.documentElement.addEventListener('pointerleave', leave)

    return () => {
      window.removeEventListener('pointermove', move)
      window.removeEventListener('pointerover', over)
      document.documentElement.removeEventListener('pointerleave', leave)
      rx.tween.kill()
      ry.tween.kill()
      r.classList.remove('is-visible')
    }
  }, [])

  return (
    <div ref={reticle} aria-hidden="true" className="cur-reticle">
      <span ref={label} />
    </div>
  )
}
