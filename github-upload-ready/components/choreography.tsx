'use client'

import { useEffect } from 'react'
import { usePathname } from 'next/navigation'
import { gsap, ScrollTrigger, prefersReduced } from '@/lib/gsap'

declare global {
  interface Window {
    __saReady?: boolean
    __saChoreo?: boolean
    __saEntryControllerReady?: boolean
    __saEntryFallbackTimer?: number
  }
}

const q = <T extends HTMLElement = HTMLElement>(sel: string) => gsap.utils.toArray<T>(sel)

// Owns scroll-driven and entry-driven text/element choreography across pages.
export function Choreography() {
  const pathname = usePathname()

  useEffect(() => {
    if (prefersReduced()) {
      document.documentElement.classList.remove('anim')
      return
    }
    document.documentElement.classList.add('anim')
    window.__saChoreo = false
    let heroFallback: number | undefined
    let forceHeroVisible = false

    const revealHeroWithoutMotion = () => {
      forceHeroVisible = true
      if (heroFallback) window.clearTimeout(heroFallback)
      document.documentElement.classList.remove('anim')
      document.querySelectorAll<HTMLElement>('[data-hero] .c, [data-in]').forEach((el) => {
        el.style.removeProperty('transform')
        el.style.removeProperty('translate')
        el.style.removeProperty('opacity')
        el.style.removeProperty('visibility')
      })
    }

    // Fail-open guard if the preloader never dispatches sa:ready.
    const guard = document.documentElement.dataset.saEntry === 'intro'
      ? undefined
      : window.setTimeout(() => {
          if (!window.__saReady) revealHeroWithoutMotion()
        }, 4000)

    const heroTl = gsap.timeline({ paused: true })
    const onReady = () => {
      if (forceHeroVisible) return
      try {
        heroTl.play()
        heroFallback = window.setTimeout(() => {
          const hidden = [...document.querySelectorAll<HTMLElement>('[data-hero] .c')].some((el) => {
            const style = getComputedStyle(el)
            const rect = el.getBoundingClientRect()
            const mask = el.parentElement?.getBoundingClientRect()
            const visibleHeight = mask
              ? Math.max(0, Math.min(rect.bottom, mask.bottom) - Math.max(rect.top, mask.top))
              : rect.height
            return (
              style.visibility === 'hidden' ||
              Number(style.opacity) < 0.99 ||
              visibleHeight < rect.height * 0.8
            )
          })
          const hiddenCopy = [...document.querySelectorAll<HTMLElement>('[data-in]')].some((el) => {
            const style = getComputedStyle(el)
            return style.visibility === 'hidden' || Number(style.opacity) < 0.99
          })
          if (hidden || hiddenCopy) revealHeroWithoutMotion()
        }, Math.min(4000, Math.ceil((heroTl.duration() + 1) * 1000)))
      } catch {
        revealHeroWithoutMotion()
      }
    }

    const ctx = gsap.context(() => {
      // Hero entrance, synchronized with preloader exit.
      const heroChars = q('[data-hero] .c')
      if (heroChars.length) {
        heroTl.fromTo(
          heroChars,
          { yPercent: 112, y: 0, autoAlpha: 0 },
          { yPercent: 0, y: 0, autoAlpha: 1, duration: 1.05, ease: 'expo.out', stagger: 0.024 },
          0,
        )
      }
      const heroIn = q('[data-in]')
      if (heroIn.length) {
        heroTl.fromTo(
          heroIn,
          { autoAlpha: 0, y: 14 },
          { autoAlpha: 1, y: 0, duration: 0.68, ease: 'power3.out', stagger: 0.08 },
          0.22,
        )
      }

      if (window.__saReady) onReady()
      else window.addEventListener('sa:ready', onReady, { once: true })

      // Small monospaced section labels appear just before headings.
      q('[data-label]').forEach((el) => {
        gsap.fromTo(
          el,
          { opacity: 0, y: 8, letterSpacing: '0.24em' },
          {
            opacity: 1,
            y: 0,
            letterSpacing: '0.18em',
            duration: 0.75,
            ease: 'power3.out',
            clearProps: 'transform,letterSpacing',
            scrollTrigger: { trigger: el, start: 'top 90%', once: true, fastScrollEnd: true },
          },
        )
      })

      // Split-text reveals on scroll (character or word masked upward entrance).
      q('[data-split]:not([data-hero])').forEach((el) => {
        const chars = el.querySelectorAll('.c')
        if (!chars.length) return
        gsap.fromTo(
          chars,
          { yPercent: 112, y: 0 },
          {
            yPercent: 0,
            duration: 0.9,
            ease: 'expo.out',
            delay: Number(el.dataset.delay) || 0,
            stagger: Number(el.dataset.stagger) || (chars.length > 36 ? 0.014 : 0.024),
            scrollTrigger: {
              trigger: el,
              start: 'top 88%',
              once: true,
              invalidateOnRefresh: true,
              fastScrollEnd: true,
            },
          },
        )
      })

      // Refined opacity + subtle blur statement reveals.
      q('[data-blur-in]').forEach((el) => {
        gsap.fromTo(
          el,
          { opacity: 0, filter: 'blur(5px)', y: 12 },
          {
            opacity: 1,
            filter: 'blur(0px)',
            y: 0,
            duration: 0.7,
            ease: 'power3.out',
            delay: Number(el.dataset.delay) || 0,
            clearProps: 'filter,transform',
            scrollTrigger: { trigger: el, start: 'top 95%', once: true, invalidateOnRefresh: true, fastScrollEnd: true },
          },
        )
      })

      // Sequential group reveals (timeline, technical rows, games, contact cards).
      q('[data-reveal-stagger]').forEach((group) => {
        const items = group.querySelectorAll<HTMLElement>('[data-reveal-item]')
        if (!items.length) return
        gsap.fromTo(
          items,
          { autoAlpha: 0, y: 16 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.72,
            ease: 'power3.out',
            stagger: 0.075,
            clearProps: 'transform',
            scrollTrigger: {
              trigger: group,
              start: 'top 88%',
              once: true,
              invalidateOnRefresh: true,
              fastScrollEnd: true,
            },
          },
        )
      })

      q('[data-fade]').forEach((el) => {
        gsap.fromTo(
          el,
          { opacity: 0, y: 24 },
          {
            opacity: 1,
            y: 0,
            duration: 0.85,
            ease: 'power3.out',
            delay: Number(el.dataset.delay) || 0,
            clearProps: 'transform',
            scrollTrigger: { trigger: el, start: 'top 90%', once: true, invalidateOnRefresh: true, fastScrollEnd: true },
          },
        )
      })

      q('[data-line]').forEach((el) => {
        gsap.to(el, {
          scaleX: 1,
          duration: 1.05,
          ease: 'expo.out',
          scrollTrigger: { trigger: el, start: 'top 94%', once: true },
        })
      })

      // Masked panels: clip reveals while inner canvas settles cleanly.
      q('[data-mask]').forEach((el) => {
        gsap.to(el, {
          clipPath: 'inset(0% 0 0 0)',
          duration: 1.15,
          ease: 'expo.inOut',
          scrollTrigger: { trigger: el, start: 'top 86%', once: true },
        })
        const inner = el.querySelector<HTMLElement>('[data-mask-inner]')
        if (inner) {
          gsap.fromTo(
            inner,
            { scale: 1.12 },
            {
              scale: 1,
              ease: 'none',
              scrollTrigger: {
                trigger: el,
                start: 'top bottom',
                end: 'center center',
                scrub: 0.35,
                invalidateOnRefresh: true,
              },
            },
          )
        }
      })

      // Layered parallax
      q('[data-parallax]').forEach((el) => {
        const s = Number(el.dataset.parallax) || 0.14
        const travel = window.matchMedia('(min-width: 768px)').matches ? 52 : 18
        gsap.fromTo(
          el,
          { y: () => s * travel },
          {
            y: () => -s * travel,
            ease: 'none',
            scrollTrigger: {
              trigger: el,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.35,
              invalidateOnRefresh: true,
            },
          },
        )
      })

      // Hero subtle exit parallax
      const hero = document.getElementById('top')
      if (hero) {
        gsap.to('[data-hero-exit]', {
          yPercent: -14,
          opacity: 0.2,
          ease: 'none',
          scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: true },
        })
        gsap.to('[data-hero-bg]', {
          yPercent: 10,
          ease: 'none',
          scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: true },
        })
      }

      // Scroll progress hairline
      const bar = document.querySelector<HTMLElement>('[data-progress]')
      if (bar) {
        gsap.to(bar, {
          scaleX: 1,
          ease: 'none',
          scrollTrigger: { start: 0, end: 'max', scrub: 0.25 },
        })
      }
    })
    window.__saChoreo = true

    const refresh = () => ScrollTrigger.refresh()
    const rafRefresh = window.requestAnimationFrame(refresh)
    document.fonts?.ready.then(refresh)
    window.addEventListener('load', refresh)

    return () => {
      window.cancelAnimationFrame(rafRefresh)
      if (guard) window.clearTimeout(guard)
      if (heroFallback) window.clearTimeout(heroFallback)
      window.removeEventListener('sa:ready', onReady)
      window.removeEventListener('load', refresh)
      ctx.revert()
    }
  }, [pathname])

  return (
    <div
      data-progress
      aria-hidden="true"
      className="pointer-events-none fixed inset-x-0 top-0 z-[95] h-px origin-left bg-gradient-to-r from-dim via-text to-silver"
      style={{ transform: 'scaleX(0)' }}
    />
  )
}
