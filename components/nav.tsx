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
  const trigger = useRef<HTMLButtonElement>(null)
  const tl = useRef<gsap.core.Timeline | null>(null)
  const focusFrame = useRef<number | undefined>(undefined)

  useEffect(() => {
    if (!onHome) return
    const els = sections.map((s) => document.getElementById(s.id)).filter((e): e is HTMLElement => !!e)
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-38% 0px -52% 0px', threshold: 0 },
    )
    els.forEach((e) => io.observe(e))
    return () => io.disconnect()
  }, [onHome])

  useEffect(() => {
    const p = panel.current
    if (!p) return
    const t = gsap.timeline({ paused: true })
    t.set(p, { display: 'flex' })
      .fromTo(p, { clipPath: 'inset(0 0 100% 0)' }, { clipPath: 'inset(0 0 0% 0)', duration: 0.72, ease: 'expo.inOut' })
      .fromTo(
        p.querySelectorAll('[data-nav-item]'),
        { yPercent: 110 },
        { yPercent: 0, duration: 0.8, ease: 'expo.out', stagger: 0.05 },
        '-=0.3',
      )
      .fromTo(p.querySelectorAll('[data-nav-meta]'), { opacity: 0 }, { opacity: 1, duration: 0.45 }, '-=0.5')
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
    const reduced = prefersReduced()
    t.timeScale(reduced ? 20 : 1)
    if (open) {
      t.play()
      focusFrame.current = requestAnimationFrame(() => {
        if (panel.current && open) panel.current.querySelector<HTMLElement>('[data-nav-item]')?.focus()
      })
    } else {
      t.reverse()
      if (document.activeElement && panel.current?.contains(document.activeElement)) trigger.current?.focus()
    }
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = open ? 'hidden' : ''
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false)
      if (e.key !== 'Tab' || !open || !panel.current) return
      const items = [...panel.current.querySelectorAll<HTMLElement>('[data-nav-item]')]
      if (!items.length) return
      if (e.shiftKey && document.activeElement === items[0]) { e.preventDefault(); items.at(-1)?.focus() }
      else if (!e.shiftKey && document.activeElement === items.at(-1)) { e.preventDefault(); items[0].focus() }
    }
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('keydown', onKey)
      if (focusFrame.current) cancelAnimationFrame(focusFrame.current)
      document.body.style.overflow = previousOverflow
    }
  }, [open])

  const go = (id: string) => {
    setOpen(false)
    if (onHome) {
      scrollToId(id)
      window.history.replaceState(null, '', id === 'top' ? window.location.pathname : `#${id}`)
    } else {
      router.push(id === 'top' ? '/' : `/#${id}`)
    }
  }

  return (
    <>
      <header className="pointer-events-none fixed inset-x-0 top-0 z-[60] flex items-center justify-between px-5 py-5 md:px-10">
        <Link
          href="/"
          data-cursor="link"
          className="pointer-events-auto display chrome-text border border-white/[0.1] bg-[#060606]/85 px-3 py-1.5 text-lg tracking-normal backdrop-blur-sm transition-colors hover:border-white/30"
          aria-label="Shriharsh Akka, home"
        >
          SA
        </Link>
        <div className="pointer-events-auto">
          <Magnetic strength={0.22}>
            <button
              ref={trigger}
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="menu"
              className="mono-label flex items-center gap-3 border border-white/[0.1] bg-[#060606]/85 px-3.5 py-2 text-text backdrop-blur-sm transition-colors hover:border-white/30"
            >
              <span>{open ? 'Close' : 'Menu'}</span>
              <span className="relative block h-2 w-5" aria-hidden="true">
                <span className={`absolute left-0 h-px w-full bg-text transition-all duration-300 ${open ? 'top-1 rotate-45' : 'top-0'}`} />
                <span className={`absolute left-0 h-px w-full bg-text transition-all duration-300 ${open ? 'top-1 -rotate-45' : 'top-2'}`} />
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
        className="fixed inset-0 z-[55] hidden flex-col justify-between bg-[#050505] px-5 pb-8 pt-24 md:px-10"
        style={{ clipPath: 'inset(0 0 100% 0)' }}
      >
        <nav aria-label="Primary">
          <ul className="flex flex-col">
            {sections.map((s, i) => (
              <li key={s.id} className="overflow-hidden border-b border-white/[0.08]">
                <button
                  type="button"
                  data-nav-item
                  tabIndex={open ? 0 : -1}
                  onClick={() => go(s.id)}
                  aria-current={active === s.id && onHome ? 'location' : undefined}
                  className={`display group flex w-full items-baseline gap-4 py-3 text-left text-[clamp(1.75rem,5.4vw,4.25rem)] transition-colors duration-300 hover:text-text focus-visible:text-text ${
                    active === s.id && onHome ? 'text-text' : 'text-dim'
                  }`}
                >
                  <span className="mono-label w-9 text-dim transition-colors group-hover:text-silver">{String(i).padStart(2, '0')}</span>
                  <span>{s.label}</span>
                  {active === s.id && onHome && (
                    <span className="ml-auto hidden size-1.5 rounded-full bg-text sm:inline-block" aria-hidden="true" />
                  )}
                </button>
              </li>
            ))}
          </ul>
        </nav>
        <div data-nav-meta className="mono-label flex flex-wrap justify-between gap-3 border-t border-white/[0.08] pt-5 text-muted">
          <span>letharshcode@gmail.com</span>
          <span>@harshcensored</span>
        </div>
      </div>
    </>
  )
}
