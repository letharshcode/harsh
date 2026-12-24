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

// Owns crisp, restrained entrance and scroll-driven choreography across pages.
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
        }, 3200)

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
              visibleHeight < rect.height * 0.75
            )
          })
          const hiddenCopy = [...document.querySelectorAll<HTMLElement>('[data-in]')].some((el) => {
            const style = getComputedStyle(el)
            return style.visibility === 'hidden' || Number(style.opacity) < 0.99
          })
          if (hidden || hiddenCopy) revealHeroWithoutMotion()
        }, Math.min(3500, Math.ceil((heroTl.duration() + 0.9) * 1000)))
      } catch {
        revealHeroWithoutMotion()
      }
    }

    const ctx = gsap.context(() => {
      // Hero entrance synchronized with preloader exit.
      const heroChars = q('[data-hero] .c')
      if (heroChars.length) {
        heroTl.fromTo(
          heroChars,
          { yPercent: 105, y: 0, autoAlpha: 0 },
          {
            yPercent: 0,
            y: 0,
            autoAlpha: 1,
            duration: 0.78,
            ease: 'expo.out',
            stagger: 0.045,
          },
          0,
        )
      }
      const heroIn = q('[data-in]')
      if (heroIn.length) {
        heroTl.fromTo(
          heroIn,
          { autoAlpha: 0, y: 12 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.56,
            ease: 'power3.out',
            stagger: 0.06,
          },
          0.12,
        )
      }

      if (window.__saReady) onReady()
      else window.addEventListener('sa:ready', onReady, { once: true })

      // Section labels
      q('[data-label]').forEach((el) => {
        gsap.fromTo(
          el,
          { opacity: 0, y: 6 },
          {
            opacity: 1,
            y: 0,
            duration: 0.52,
            ease: 'power2.out',
            scrollTrigger: { trigger: el, start: 'top 92%', once: true, fastScrollEnd: true },
          },
        )
      })

      // Split-text reveals on scroll
      q('[data-split]:not([data-hero])').forEach((el) => {
        const chars = el.querySelectorAll('.c')
        if (!chars.length) return
        gsap.fromTo(
          chars,
          { yPercent: 105, y: 0 },
          {
            yPercent: 0,
            y: 0,
            duration: 0.72,
            ease: 'expo.out',
            delay: Number(el.dataset.delay) || 0,
            stagger: Number(el.dataset.stagger) || (chars.length > 24 ? 0.015 : 0.032),
            scrollTrigger: {
              trigger: el,
              start: 'top 92%',
              once: true,
              invalidateOnRefresh: true,
              fastScrollEnd: true,
            },
          },
        )
      })

      // Clean opacity + slight vertical reveal (no GPU-heavy blur filter)
      q('[data-blur-in]').forEach((el) => {
        gsap.fromTo(
          el,
          { opacity: 0, y: 10 },
          {
            opacity: 1,
            y: 0,
            duration: 0.58,
            ease: 'power2.out',
            delay: Number(el.dataset.delay) || 0,
            scrollTrigger: { trigger: el, start: 'top 94%', once: true, invalidateOnRefresh: true, fastScrollEnd: true },
          },
        )
      })

      // Sequential group reveals
      q('[data-reveal-stagger]').forEach((group) => {
        const items = group.querySelectorAll<HTMLElement>('[data-reveal-item]')
        if (!items.length) return
        gsap.fromTo(
          items,
          { autoAlpha: 0, y: 12 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.56,
            ease: 'power2.out',
            stagger: 0.055,
            scrollTrigger: {
              trigger: group,
              start: 'top 92%',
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
          { opacity: 0, y: 14 },
          {
            opacity: 1,
            y: 0,
            duration: 0.62,
            ease: 'power2.out',
            delay: Number(el.dataset.delay) || 0,
            scrollTrigger: { trigger: el, start: 'top 92%', once: true, invalidateOnRefresh: true, fastScrollEnd: true },
          },
        )
      })

      q('[data-line]').forEach((el) => {
        gsap.to(el, {
          scaleX: 1,
          duration: 0.78,
          ease: 'expo.out',
          scrollTrigger: { trigger: el, start: 'top 94%', once: true },
        })
      })

      // Subtle masked panel reveals
      q('[data-mask]').forEach((el) => {
        gsap.to(el, {
          clipPath: 'inset(0% 0 0 0)',
          duration: 0.85,
          ease: 'expo.inOut',
          scrollTrigger: { trigger: el, start: 'top 88%', once: true },
        })
      })

      // Gentle hero scroll exit (very subtle, no heavy hijacking)
      const hero = document.getElementById('index')
      if (hero) {
        gsap.to('[data-hero-exit]', {
          yPercent: -6,
          opacity: 0.35,
          ease: 'none',
          scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: true },
        })
      }

      // Top hairline scroll progress bar
      const bar = document.querySelector<HTMLElement>('[data-progress]')
      if (bar) {
        gsap.to(bar, {
          scaleX: 1,
          ease: 'none',
          scrollTrigger: { start: 0, end: 'max', scrub: 0.2 },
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
      className="pointer-events-none fixed inset-x-0 top-0 z-[95] h-px origin-left bg-text"
      style={{ transform: 'scaleX(0)' }}
    />
  )
}
