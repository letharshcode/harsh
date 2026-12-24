'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { sections } from '@/lib/config'
import { profile } from '@/lib/data'
import { gsap, scrollToId, prefersReduced } from '@/lib/gsap'

export function Nav() {
  const pathname = usePathname()
  const router = useRouter()
  const onHome = pathname === '/'
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState<string>('index')
  const panel = useRef<HTMLDivElement>(null)
  const trigger = useRef<HTMLButtonElement>(null)
  const tl = useRef<gsap.core.Timeline | null>(null)
  const focusFrame = useRef<number | undefined>(undefined)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 32)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!onHome) return
    const els = sections
      .map((s) => document.getElementById(s.id))
      .filter((e): e is HTMLElement => !!e)
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id)
        })
      },
      { rootMargin: '-32% 0px -56% 0px', threshold: 0 },
    )
    els.forEach((e) => io.observe(e))
    return () => io.disconnect()
  }, [onHome])

  useEffect(() => {
    const p = panel.current
    if (!p) return
    const t = gsap.timeline({ paused: true })
    t.set(p, { display: 'flex' })
      .fromTo(
        p,
        { clipPath: 'inset(0 0 100% 0)' },
        { clipPath: 'inset(0 0 0% 0)', duration: 0.48, ease: 'expo.inOut' },
      )
      .fromTo(
        p.querySelectorAll('[data-nav-item]'),
        { yPercent: 100 },
        { yPercent: 0, duration: 0.54, ease: 'expo.out', stagger: 0.045 },
        '-=0.22',
      )
      .fromTo(p.querySelectorAll('[data-nav-meta]'), { opacity: 0 }, { opacity: 1, duration: 0.35 }, '-=0.3')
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
    t.timeScale(prefersReduced() ? 25 : 1)
    if (open) {
      t.play()
      focusFrame.current = requestAnimationFrame(() => {
        if (panel.current && open) panel.current.querySelector<HTMLElement>('[data-nav-item]')?.focus()
      })
    } else {
      t.reverse()
      if (document.activeElement && panel.current?.contains(document.activeElement)) {
        trigger.current?.focus()
      }
    }
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = open ? 'hidden' : ''
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false)
      if (e.key !== 'Tab' || !open || !panel.current) return
      const items = [...panel.current.querySelectorAll<HTMLElement>('[data-nav-item]')]
      if (!items.length) return
      if (e.shiftKey && document.activeElement === items[0]) {
        e.preventDefault()
        items.at(-1)?.focus()
      } else if (!e.shiftKey && document.activeElement === items.at(-1)) {
        e.preventDefault()
        items[0].focus()
      }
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
      window.history.replaceState(null, '', id === 'index' ? window.location.pathname : `#${id}`)
    } else {
      router.push(id === 'index' ? '/' : `/#${id}`)
    }
  }

  const activeSection = onHome
    ? sections.find((s) => s.id === active) ?? sections[0]
    : sections[1]

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-[60] transition-colors duration-250 ${
          scrolled || open
            ? 'border-b border-border bg-bg/92 backdrop-blur-md'
            : 'border-b border-border/60 bg-bg/40 backdrop-blur-xs'
        }`}
      >
        <div className="page-shell flex h-14 items-center justify-between gap-4 sm:h-16">
          {/* Left brand monogram + subtle telemetry */}
          <div className="flex items-center gap-4">
            <Link
              href="/"
              data-brand=""
              className="group flex items-center gap-2.5"
              aria-label="Shriharsh Akka, home"
            >
              <span className="inline-flex size-7 items-center justify-center border border-line-strong bg-surface font-mono text-[10px] font-medium tracking-widest text-text transition-colors group-hover:bg-text group-hover:text-bg">
                {profile.initials}
              </span>
              <span className="font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-text">
                Shriharsh
              </span>
            </Link>

            <span className="hidden h-3.5 w-px bg-border lg:block" aria-hidden="true" />
            <span className="mono-meta hidden items-center gap-2 text-dim lg:inline-flex">
              <span className="size-1.5 bg-text" aria-hidden="true" />
              <span>{activeSection.code} / {activeSection.label}</span>
            </span>
          </div>

          {/* Desktop editorial navigation */}
          <nav aria-label="Primary" className="hidden items-center gap-1 md:flex">
            {sections.map((s) => {
              const isActive = onHome ? active === s.id : s.id === 'work' && pathname.startsWith('/projects')
              return (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => go(s.id)}
                  aria-current={isActive ? 'location' : undefined}
                  className={`group relative inline-flex h-14 items-center gap-2 px-3 font-mono text-[10.5px] uppercase tracking-[0.16em] transition-colors sm:h-16 ${
                    isActive ? 'text-text' : 'text-muted hover:text-text'
                  }`}
                >
                  <span
                    className={`size-1 transition-all duration-200 ${
                      isActive ? 'bg-text opacity-100' : 'bg-muted opacity-0 group-hover:opacity-60'
                    }`}
                    aria-hidden="true"
                  />
                  <span>{s.label}</span>
                  {isActive && (
                    <span
                      className="absolute inset-x-3 bottom-0 h-[1.5px] bg-text"
                      aria-hidden="true"
                    />
                  )}
                </button>
              )
            })}
          </nav>

          {/* Right status note (desktop) / Menu trigger (mobile) */}
          <div className="flex items-center gap-3">
            <span className="mono-meta hidden text-dim xl:inline">
              {profile.location} · 2027
            </span>

            <button
              ref={trigger}
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              className="mono-meta inline-flex min-h-9 items-center gap-3 border border-line-strong bg-surface px-3 text-text transition-colors hover:border-text md:hidden"
            >
              <span>{open ? 'Close' : 'Menu'}</span>
              <span className="text-dim" aria-hidden="true">
                {open ? '[×]' : '[05]'}
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile full-screen brutalist-editorial drawer */}
      <div
        ref={panel}
        id="mobile-menu"
        role="dialog"
        aria-modal="true"
        aria-label="Mobile navigation"
        className="fixed inset-0 z-[55] hidden flex-col justify-between bg-bg px-5 pb-8 pt-24 md:hidden"
        style={{ clipPath: 'inset(0 0 100% 0)' }}
      >
        <div
          className="tech-grid pointer-events-none absolute inset-0 opacity-40"
          aria-hidden="true"
        />

        <nav aria-label="Mobile primary" className="relative z-10">
          <p className="mono-meta mb-5 text-dim">Directory / 00—04</p>
          <ul className="border-t border-border">
            {sections.map((s) => {
              const isActive = onHome ? active === s.id : s.id === 'work' && pathname.startsWith('/projects')
              return (
                <li key={s.id} className="overflow-hidden border-b border-border">
                  <button
                    type="button"
                    data-nav-item
                    tabIndex={open ? 0 : -1}
                    onClick={() => go(s.id)}
                    aria-current={isActive ? 'location' : undefined}
                    className={`display flex w-full items-baseline justify-between gap-4 py-4 text-left text-[clamp(2rem,9.5vw,3.1rem)] uppercase transition-colors ${
                      isActive ? 'text-text' : 'text-muted hover:text-text'
                    }`}
                  >
                    <span className="flex items-baseline gap-4">
                      <span className="mono-meta w-7 text-dim">{s.code}</span>
                      <span>{s.label}</span>
                    </span>
                    <span className="mono-meta text-dim" aria-hidden="true">
                      {isActive ? '■' : '↗'}
                    </span>
                  </button>
                </li>
              )
            })}
          </ul>
        </nav>

        <div
          data-nav-meta
          className="mono-meta relative z-10 flex flex-col gap-2 border-t border-border pt-5 text-muted"
        >
          <div className="flex justify-between gap-4">
            <span>{profile.email}</span>
            <span className="text-dim">{profile.location}</span>
          </div>
          <div className="flex justify-between gap-4 text-dim">
            <span>{profile.instagramHandle}</span>
            <span>&copy; 2027</span>
          </div>
        </div>
      </div>
    </>
  )
}
