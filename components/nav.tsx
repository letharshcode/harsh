'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { sections } from '@/lib/config'
import { gsap, scrollToId, prefersReduced } from '@/lib/gsap'
import { Magnetic } from '@/components/magnetic'

export function Nav() {
  const pathname = usePathname()
  const router = useRouter()
  const onHome = pathname === '/'
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('top')
  const panel = useRef<HTMLDivElement>(null)
  const tl = useRef<gsap.core.Timeline | null>(null)

  useEffect(() => {
    if (!onHome) return
    const els = sections.map((s) => document.getElementById(s.id)).filter((e): e is HTMLElement => !!e)
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' },
    )
    els.forEach((e) => io.observe(e))
    return () => io.disconnect()
  }, [onHome])

  useEffect(() => {
    const p = panel.current
    if (!p) return
    const t = gsap.timeline({ paused: true })
    t.set(p, { display: 'flex' })
      .fromTo(p, { clipPath: 'inset(0 0 100% 0)' }, { clipPath: 'inset(0 0 0% 0)', duration: 0.8, ease: 'expo.inOut' })
      .fromTo(
        p.querySelectorAll('[data-nav-item]'),
        { yPercent: 110 },
        { yPercent: 0, duration: 0.9, ease: 'expo.out', stagger: 0.06 },
        '-=0.35',
      )
      .fromTo(p.querySelectorAll('[data-nav-meta]'), { opacity: 0 }, { opacity: 1, duration: 0.5 }, '-=0.6')
    t.eventCallback('onReverseComplete', () => {
      gsap.set(p, { display: 'none' })
    })
    tl.current = t
    return () => {
      t.kill()
    }
  }, [])

  useEffect(() => {
    const t = tl.current
    if (!t) return
    if (prefersReduced()) t.timeScale(20)
    if (open) t.play()
    else t.reverse()
    document.body.style.overflow = open ? 'hidden' : ''
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  const go = (id: string) => {
    setOpen(false)
    if (onHome) window.setTimeout(() => scrollToId(id), 450)
    else router.push(id === 'top' ? '/' : `/#${id}`)
  }

  return (
    <>
      <header className="pointer-events-none fixed inset-x-0 top-0 z-[60] flex items-center justify-between px-5 py-5 mix-blend-difference md:px-10">
        <Link href="/" data-cursor="link" className="pointer-events-auto display text-xl tracking-normal text-white" aria-label="Shriharsh Akka, home">
          SA
        </Link>
        <div className="pointer-events-auto">
          <Magnetic strength={0.25}>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="menu"
              className="mono-label flex items-center gap-3 px-3 py-2 text-white"
            >
              <span>{open ? 'Close' : 'Menu'}</span>
              <span className="relative block h-2 w-6" aria-hidden="true">
                <span className={`absolute left-0 h-px w-full bg-white transition-all duration-500 ${open ? 'top-1 rotate-45' : 'top-0'}`} />
                <span className={`absolute left-0 h-px w-full bg-white transition-all duration-500 ${open ? 'top-1 -rotate-45' : 'top-2'}`} />
              </span>
            </button>
          </Magnetic>
        </div>
      </header>

      <div
        ref={panel}
        id="menu"
        role="dialog"
        aria-modal="true"
        aria-label="Navigation"
        className="fixed inset-0 z-[55] hidden flex-col justify-between bg-bg2 px-5 pb-8 pt-24 md:px-10"
        style={{ clipPath: 'inset(0 0 100% 0)' }}
      >
        <nav aria-label="Primary">
          <ul className="flex flex-col">
            {sections.map((s, i) => (
              <li key={s.id} className="overflow-hidden border-b border-border">
                <button
                  type="button"
                  data-nav-item
                  tabIndex={open ? 0 : -1}
                  onClick={() => go(s.id)}
                  className={`display group flex w-full items-baseline gap-4 py-2 text-left text-[clamp(1.8rem,6vw,4.5rem)] transition-colors duration-300 hover:text-text ${
                    active === s.id && onHome ? 'text-text' : 'text-dim'
                  }`}
                >
                  <span className="mono-label w-8 text-muted">{String(i).padStart(2, '0')}</span>
                  {s.label}
                </button>
              </li>
            ))}
          </ul>
        </nav>
        <div data-nav-meta className="mono-label flex flex-wrap justify-between gap-3 text-muted">
          <span>letharshcode@gmail.com</span>
          <span>@harshcensored</span>
        </div>
      </div>
    </>
  )
}
