'use client'

import { useEffect, useRef } from 'react'
import { gsap, prefersReduced } from '@/lib/gsap'

// Counts to 100, then the panel lifts away. Plays long once per session, short afterwards.
export function Preloader() {
  const root = useRef<HTMLDivElement>(null)
  const num = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    const el = root.current
    if (!el) return
    const finish = () => {
      el.style.display = 'none'
      window.__saReady = true
      window.dispatchEvent(new Event('sa:ready'))
    }
    if (prefersReduced()) {
      finish()
      return
    }
    let seen = false
    try {
      seen = sessionStorage.getItem('sa-pl') === '1'
      sessionStorage.setItem('sa-pl', '1')
    } catch {}

    const o = { v: 0 }
    const tl = gsap.timeline({ onComplete: finish })
    tl.to(o, {
      v: 100,
      duration: seen ? 0.5 : 1.6,
      ease: 'power2.inOut',
      onUpdate: () => {
        if (num.current) num.current.textContent = String(Math.round(o.v)).padStart(3, '0')
      },
    })
      .to('[data-pl-line]', { scaleX: 1, duration: seen ? 0.5 : 1.6, ease: 'power2.inOut' }, 0)
      .to('[data-pl-content]', { opacity: 0, y: -20, duration: 0.4, ease: 'power2.in' })
      .to(el, { clipPath: 'inset(0 0 100% 0)', duration: 0.9, ease: 'expo.inOut' }, '-=0.1')
    tl.add(() => {
      window.__saReady = true
      window.dispatchEvent(new Event('sa:ready'))
    }, '-=0.45')

    const guard = window.setTimeout(finish, 5000)
    return () => {
      window.clearTimeout(guard)
      tl.kill()
    }
  }, [])

  return (
    <div
      ref={root}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[95] flex flex-col justify-between bg-bg p-6 md:p-10"
      style={{ clipPath: 'inset(0 0 0% 0)' }}
    >
      <div data-pl-content className="mono-label flex justify-between text-muted">
        <span>Shriharsh Akka</span>
        <span>Portfolio / 2026</span>
      </div>
      <div data-pl-content>
        <div className="display text-[17vw] text-text md:text-[11vw]">
          <span ref={num}>000</span>
        </div>
        <div className="mt-4 h-px w-full bg-border">
          <div data-pl-line className="h-px origin-left bg-text" style={{ transform: 'scaleX(0)' }} />
        </div>
      </div>
    </div>
  )
}
