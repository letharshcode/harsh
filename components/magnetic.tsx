'use client'

import { useEffect, useRef, type ReactNode } from 'react'
import { gsap, canHover, prefersReduced } from '@/lib/gsap'

// Pulls its child toward the pointer while hovered. Inert on touch and reduced motion.
export function Magnetic({ children, strength = 0.35, className = '' }: { children: ReactNode; strength?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el || !canHover() || prefersReduced()) return
    const x = gsap.quickTo(el, 'x', { duration: 0.9, ease: 'elastic.out(1, 0.45)' })
    const y = gsap.quickTo(el, 'y', { duration: 0.9, ease: 'elastic.out(1, 0.45)' })
    const move = (e: PointerEvent) => {
      const b = el.getBoundingClientRect()
      x((e.clientX - (b.left + b.width / 2)) * strength)
      y((e.clientY - (b.top + b.height / 2)) * strength)
    }
    const leave = () => {
      x(0)
      y(0)
    }
    el.addEventListener('pointermove', move)
    el.addEventListener('pointerleave', leave)
    return () => {
      el.removeEventListener('pointermove', move)
      el.removeEventListener('pointerleave', leave)
      gsap.set(el, { clearProps: 'transform' })
    }
  }, [strength])

  return (
    <div ref={ref} className={`inline-block ${className}`}>
      {children}
    </div>
  )
}
