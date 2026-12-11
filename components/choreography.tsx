'use client'

import { useEffect } from 'react'
import { usePathname } from 'next/navigation'
import { gsap, ScrollTrigger, prefersReduced } from '@/lib/gsap'

declare global {
  interface Window {
    __saReady?: boolean
    __saChoreo?: boolean
  }
}

const q = <T extends HTMLElement = HTMLElement>(sel: string) => gsap.utils.toArray<T>(sel)

// One place that owns every scroll-driven animation. Elements opt in through data attributes.
export function Choreography() {
  const pathname = usePathname()

  useEffect(() => {
    if (prefersReduced()) {
      document.documentElement.classList.remove('anim')
      return
    }
    document.documentElement.classList.add('anim')
    window.__saChoreo = true

    const onReady = () => heroTl.play()
    const heroTl = gsap.timeline({ paused: true })

    const ctx = gsap.context(() => {
      // hero entrance, waits for the preloader
      const heroChars = q('[data-hero] .c')
      if (heroChars.length) {
        heroTl.to(heroChars, { yPercent: 0, y: 0, duration: 1.3, ease: 'expo.out', stagger: 0.035 })
      }
      const heroIn = q('[data-in]')
      if (heroIn.length) {
        heroTl.fromTo(heroIn, { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 1, ease: 'power3.out', stagger: 0.12 }, 0.5)
      }
      if (window.__saReady) heroTl.play()
      else window.addEventListener('sa:ready', onReady, { once: true })

      // split text reveals on scroll
      q('[data-split]:not([data-hero])').forEach((el) => {
        const chars = el.querySelectorAll('.c')
        gsap.fromTo(
          chars,
          { yPercent: 110, y: 0 },
          {
            yPercent: 0,
            duration: 1.1,
            ease: 'expo.out',
            stagger: Number(el.dataset.stagger) || (chars.length > 40 ? 0.012 : 0.03),
            scrollTrigger: { trigger: el, start: 'top 88%', once: true },
          },
        )
      })

      q('[data-fade]').forEach((el) => {
        gsap.fromTo(
          el,
          { opacity: 0, y: 36 },
          {
            opacity: 1,
            y: 0,
            duration: 1,
            ease: 'power3.out',
            delay: Number(el.dataset.delay) || 0,
            scrollTrigger: { trigger: el, start: 'top 92%', once: true },
          },
        )
      })

      q('[data-line]').forEach((el) => {
        gsap.to(el, { scaleX: 1, duration: 1.4, ease: 'expo.out', scrollTrigger: { trigger: el, start: 'top 95%', once: true } })
      })

      // masked panels: the mask opens, the content inside settles from a larger scale
      q('[data-mask]').forEach((el) => {
        gsap.to(el, {
          clipPath: 'inset(0% 0 0 0)',
          duration: 1.4,
          ease: 'expo.inOut',
          scrollTrigger: { trigger: el, start: 'top 85%', once: true },
        })
        const inner = el.querySelector<HTMLElement>('[data-mask-inner]')
        if (inner) {
          gsap.fromTo(
            inner,
            { scale: 1.3 },
            { scale: 1, ease: 'none', scrollTrigger: { trigger: el, start: 'top bottom', end: 'center center', scrub: true } },
          )
        }
      })

      // layered parallax
      q('[data-parallax]').forEach((el) => {
        const s = Number(el.dataset.parallax) || 0.2
        gsap.fromTo(
          el,
          { y: () => s * 120 },
          { y: () => -s * 120, ease: 'none', scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: true } },
        )
      })

      // hero exit: name drifts up and fades as the next section arrives
      const hero = document.getElementById('top')
      if (hero) {
        gsap.to('[data-hero-exit]', {
          yPercent: -18,
          opacity: 0.15,
          ease: 'none',
          scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: true },
        })
        gsap.to('[data-hero-bg]', {
          yPercent: 12,
          ease: 'none',
          scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: true },
        })
      }

      // pinned statement: words light up as you scroll
      q('[data-pin]').forEach((sec) => {
        gsap
          .timeline({ scrollTrigger: { trigger: sec, start: 'top top', end: '+=110%', pin: true, scrub: 0.5, anticipatePin: 1 } })
          .to(sec.querySelectorAll('.lit'), { opacity: 1, stagger: 0.12, ease: 'none' })
      })

      // scroll progress hairline
      const bar = document.querySelector<HTMLElement>('[data-progress]')
      if (bar) {
        gsap.to(bar, {
          scaleX: 1,
          ease: 'none',
          scrollTrigger: { start: 0, end: 'max', scrub: 0.3 },
        })
      }

      // section index labels: tracking tightens as they arrive
      q('p.mono-label').forEach((el) => {
        if (!/^\(0\d\)/.test(el.textContent || '')) return
        gsap.fromTo(
          el,
          { opacity: 0, letterSpacing: '0.5em' },
          {
            opacity: 1,
            letterSpacing: '0.18em',
            duration: 1.4,
            ease: 'expo.out',
            scrollTrigger: { trigger: el, start: 'top 90%', once: true },
          },
        )
      })

      // sections lift in slightly as the previous one leaves
      if (window.matchMedia('(min-width: 768px)').matches) {
        // skipped: #about (contains a pin) and #projects (contains a fixed preview); transforms would break both
        q('main > section:not(#top):not(#about):not(#projects)').forEach((sec) => {
          gsap.fromTo(
            sec,
            { y: 60 },
            { y: 0, ease: 'none', clearProps: 'transform', scrollTrigger: { trigger: sec, start: 'top bottom', end: 'top 55%', scrub: true } },
          )
        })
      }

      // counters
      q('[data-count]').forEach((el) => {
        const end = Number(el.dataset.count)
        const dec = Number(el.dataset.dec) || 0
        const o = { v: 0 }
        gsap.to(o, {
          v: end,
          duration: 2,
          ease: 'power3.out',
          onUpdate: () => (el.textContent = o.v.toFixed(dec)),
          scrollTrigger: { trigger: el, start: 'top 85%', once: true },
        })
      })

      // generic scrubbed stagger group (cells, rows)
      q('[data-scrub-group]').forEach((g) => {
        gsap.fromTo(
          g.querySelectorAll('[data-cell]'),
          { opacity: 0.12 },
          {
            opacity: (i, t: HTMLElement) => Number(t.dataset.level) || 1,
            ease: 'none',
            stagger: { each: 0.02, from: 'start' },
            scrollTrigger: { trigger: g, start: 'top 80%', end: 'bottom 40%', scrub: 0.6 },
          },
        )
      })
    })

    const refresh = () => ScrollTrigger.refresh()
    document.fonts?.ready.then(refresh)
    window.addEventListener('load', refresh)

    // fail-safe: if animation never took over, never leave content hidden
    const guard = window.setTimeout(() => {
      if (!window.__saChoreo) document.documentElement.classList.remove('anim')
    }, 6000)

    return () => {
      window.clearTimeout(guard)
      window.removeEventListener('sa:ready', onReady)
      window.removeEventListener('load', refresh)
      ctx.revert()
    }
  }, [pathname])

  return (
    <div
      data-progress
      aria-hidden="true"
      className="pointer-events-none fixed inset-x-0 top-0 z-[95] h-px origin-left bg-text"
      style={{ transform: 'scaleX(0)' }}
    />
  )
}
