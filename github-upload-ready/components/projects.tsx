'use client'

import { useEffect, useRef } from 'react'
import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { Split } from '@/components/split'
import { Magnetic } from '@/components/magnetic'
import { gsap, canHover, prefersReduced } from '@/lib/gsap'
import { projects } from '@/lib/projects'

function TrackerVisual() {
  return (
    <div className="project-mark flex h-full flex-col justify-between p-6 md:p-8" aria-hidden="true">
      <div className="flex items-center justify-between border-b border-white/[0.1] pb-3">
        <span className="mono-label text-silver">JEE 2027</span>
        <span className="mono-label text-dim">Personal study workspace</span>
      </div>
      <div className="relative py-10">
        <span className="project-mark__light" />
        <p className="display project-mark__title chrome-text relative z-10 leading-[0.78]">JEE</p>
        <p className="mono-label relative z-10 mt-5 text-silver/80">Preparation tracker</p>
      </div>
      <div className="flex items-center justify-between border-t border-white/[0.1] pt-3">
        <span className="flex items-center gap-3">
          <span className="size-1.5 rounded-full bg-silver shadow-[0_0_8px_rgba(255,255,255,0.45)]" />
          <span className="mono-label text-muted">Built for my own preparation</span>
        </span>
        <span className="mono-label text-dim">01</span>
      </div>
    </div>
  )
}

export function Projects() {
  const panel = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = panel.current
    const inner = el?.querySelector<HTMLElement>('[data-pan]')
    if (!el || !inner || !canHover() || prefersReduced()) return
    const x = gsap.quickTo(inner, 'x', { duration: 0.75, ease: 'power3.out' })
    const y = gsap.quickTo(inner, 'y', { duration: 0.75, ease: 'power3.out' })
    let scaleTween: gsap.core.Tween | undefined
    const enter = () => {
      scaleTween?.kill()
      scaleTween = gsap.to(inner, { scale: 1.03, duration: 0.85, ease: 'expo.out', overwrite: 'auto' })
    }
    const move = (e: PointerEvent) => {
      const r = el.getBoundingClientRect()
      x(((e.clientX - r.left) / r.width - 0.5) * -18)
      y(((e.clientY - r.top) / r.height - 0.5) * -18)
    }
    const leave = () => {
      x(0)
      y(0)
      scaleTween?.kill()
      scaleTween = gsap.to(inner, { scale: 1, duration: 0.85, ease: 'expo.out', overwrite: 'auto' })
    }
    el.addEventListener('pointerenter', enter)
    el.addEventListener('pointermove', move)
    el.addEventListener('pointerleave', leave)
    return () => {
      el.removeEventListener('pointerenter', enter)
      el.removeEventListener('pointermove', move)
      el.removeEventListener('pointerleave', leave)
      x.tween.kill()
      y.tween.kill()
      scaleTween?.kill()
      gsap.set(inner, { clearProps: 'transform' })
    }
  }, [])

  const jee = projects[0]

  return (
    <section id="projects" aria-labelledby="projects-heading" className="section-pad page-gutter">
      <p data-label className="mono-label text-muted">03 / Selected work</p>

      <div className="mt-8 grid gap-8 md:grid-cols-12 md:gap-10">
        <div className="md:col-span-7">
          <Split
            as="h2"
            text={jee.name}
            className="display block text-[clamp(2.8rem,7.8vw,8.2rem)] text-text"
            id="projects-heading"
          />
          <p data-fade className="mono-label mt-4 text-muted">Confirmed project · {jee.status}</p>
        </div>
        <div className="flex items-end md:col-span-4 md:col-start-9">
          <p data-blur-in className="text-lg leading-relaxed text-silver/90">
            {jee.desc}
          </p>
        </div>
      </div>

      <div className="mt-12 grid gap-8 md:mt-16 md:grid-cols-12 md:gap-10">
        <div
          ref={panel}
          data-mask
          data-cursor="view"
          data-cursor-label="Open"
          className="chrome-panel relative aspect-[4/5] overflow-hidden md:col-span-6 md:aspect-[5/6]"
        >
          <Link href="/projects/jee-tracker/" aria-label="Read the JEE Tracker case study" className="absolute inset-0 z-10" />
          <div data-mask-inner className="h-full">
            <div data-pan className="h-full">
              <TrackerVisual />
            </div>
          </div>
        </div>

        <div className="flex flex-col justify-between gap-10 md:col-span-5 md:col-start-8 md:gap-12">
          <dl data-parallax="0.08" data-reveal-stagger className="space-y-0">
            {[
              ['Status', jee.status],
              ['Role', 'Designed and built by me'],
              ['Purpose', 'Personal JEE preparation'],
              ['Stack', jee.stack.join(' · ')],
            ].map(([k, v]) => (
              <div key={k} data-reveal-item className="relative grid grid-cols-[7.5rem_1fr] gap-3 py-5">
                <span data-line className="absolute inset-x-0 top-0 h-px bg-white/[0.09]" />
                <dt className="mono-label text-dim">{k}</dt>
                <dd className="text-sm text-text sm:text-base">{v}</dd>
              </div>
            ))}
          </dl>

          <div>
            <p data-label className="mono-label text-dim">The problem</p>
            <p data-blur-in className="mt-4 max-w-xl text-lg leading-relaxed text-silver md:text-2xl md:leading-snug">
              {jee.problem}
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <Magnetic>
                <Link
                  href="/projects/jee-tracker/"
                  className="chrome-btn-primary mono-label inline-flex items-center gap-3 px-6 py-4"
                >
                  Open case study <ArrowUpRight className="size-4" aria-hidden="true" />
                </Link>
              </Magnetic>
              {jee.repo && (
                <Magnetic>
                  <a
                    href={jee.repo}
                    target="_blank"
                    rel="noreferrer"
                    className="chrome-btn-secondary mono-label inline-flex items-center gap-3 px-6 py-4"
                  >
                    Repository <ArrowUpRight className="size-4" aria-hidden="true" />
                  </a>
                </Magnetic>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
