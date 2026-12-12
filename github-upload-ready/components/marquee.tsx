'use client'

import { useEffect, useRef } from 'react'
import { gsap, ScrollTrigger, prefersReduced } from '@/lib/gsap'

// Loops forever; scroll velocity speeds it up and scroll direction flips it.
export function Marquee({ items, className = '' }: { items: string[]; className?: string }) {
  const track = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = track.current
    if (!el || prefersReduced()) return
    const tween = gsap.to(el, { xPercent: -50, duration: 40, ease: 'none', repeat: -1 })
    const st = ScrollTrigger.create({
      onUpdate: (self) => {
        const boost = 1 + Math.min(Math.abs(self.getVelocity()) / 250, 6)
        gsap.to(tween, { timeScale: self.direction * boost, duration: 0.3, overwrite: true })
        gsap.to(tween, { timeScale: self.direction, duration: 1, delay: 0.3, overwrite: 'auto' })
      },
    })
    return () => {
      st.kill()
      tween.kill()
    }
  }, [])

  const row = (k: string) => (
    <div key={k} className="flex shrink-0 items-center" aria-hidden={k === 'b' || undefined}>
      {items.map((t, i) => (
        <span key={i} className="flex items-center">
          <span className={`display px-6 text-[clamp(2rem,6.2vw,5.6rem)] ${i % 2 ? 'outline' : 'text-text'}`}>{t}</span>
          <span className="text-dim" aria-hidden="true">/</span>
        </span>
      ))}
    </div>
  )

  return (
    <div className={`overflow-hidden border-y border-white/10 py-5 md:py-7 ${className}`}>
      <div ref={track} className="flex w-max whitespace-nowrap">
        {row('a')}
        {row('b')}
      </div>
    </div>
  )
}
