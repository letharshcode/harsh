'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { Split } from '@/components/split'
import { Magnetic } from '@/components/magnetic'
import { gsap, canHover } from '@/lib/gsap'
import { projects } from '@/lib/projects'

const subjectsGrid = ['MAT', 'PHY', 'CHE']

// Concept illustration of topic coverage across the three subjects. Not real data.
function TrackerVisual() {
  return (
    <div data-scrub-group className="grid h-full grid-cols-3 gap-3 p-5 md:p-8" aria-hidden="true">
      {subjectsGrid.map((s, c) => (
        <div key={s} className="flex flex-col gap-2">
          <span className="mono-label text-dim">{s}</span>
          {Array.from({ length: 14 }).map((_, r) => {
            const level = ((r * 7 + c * 5) % 10) / 10 > 0.45 ? 1 : 0.35
            return (
              <span
                key={r}
                data-cell
                data-level={level}
                className="block flex-1 border border-border bg-text transition-transform duration-300 hover:scale-[1.04]"
                style={{ opacity: level }}
              />
            )
          })}
        </div>
      ))}
    </div>
  )
}

export function Projects() {
  const preview = useRef<HTMLDivElement>(null)
  const [hover, setHover] = useState<number | null>(null)

  useEffect(() => {
    const p = preview.current
    if (!p || !canHover()) return
    const x = gsap.quickTo(p, 'x', { duration: 0.6, ease: 'power3.out' })
    const y = gsap.quickTo(p, 'y', { duration: 0.6, ease: 'power3.out' })
    const move = (e: PointerEvent) => {
      x(e.clientX + 24)
      y(e.clientY - 80)
    }
    window.addEventListener('pointermove', move, { passive: true })
    return () => window.removeEventListener('pointermove', move)
  }, [])

  useEffect(() => {
    const p = preview.current
    if (!p) return
    gsap.to(p, {
      clipPath: hover === null ? 'inset(0 0 100% 0)' : 'inset(0 0 0% 0)',
      scale: hover === null ? 0.9 : 1,
      duration: 0.5,
      ease: 'expo.out',
      overwrite: 'auto',
    })
  }, [hover])

  const panel = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = panel.current
    const inner = el?.querySelector<HTMLElement>('[data-pan]')
    if (!el || !inner || !canHover()) return
    const x = gsap.quickTo(inner, 'x', { duration: 0.8, ease: 'power3.out' })
    const y = gsap.quickTo(inner, 'y', { duration: 0.8, ease: 'power3.out' })
    const enter = () => gsap.to(inner, { scale: 1.06, duration: 1.1, ease: 'expo.out', overwrite: 'auto' })
    const move = (e: PointerEvent) => {
      const r = el.getBoundingClientRect()
      x(((e.clientX - r.left) / r.width - 0.5) * -24)
      y(((e.clientY - r.top) / r.height - 0.5) * -24)
    }
    const leave = () => {
      x(0)
      y(0)
      gsap.to(inner, { scale: 1, duration: 1.1, ease: 'expo.out', overwrite: 'auto' })
    }
    el.addEventListener('pointerenter', enter)
    el.addEventListener('pointermove', move)
    el.addEventListener('pointerleave', leave)
    return () => {
      el.removeEventListener('pointerenter', enter)
      el.removeEventListener('pointermove', move)
      el.removeEventListener('pointerleave', leave)
    }
  }, [])

  const jee = projects[0]
  const shown = hover === null ? null : projects[hover]

  return (
    <section id="projects" className="px-5 py-28 md:px-10 md:py-40">
      <p className="mono-label text-muted">(03) Projects</p>

      <div className="mt-8 grid gap-10 md:grid-cols-12">
        <div className="md:col-span-7">
          <Split as="h2" text="JEE Tracker" className="display block text-[clamp(2.4rem,8vw,8.6rem)]" />
          <p className="mono-label mt-4 text-muted">Featured / {jee.status}</p>
        </div>
        <div className="flex items-end md:col-span-4 md:col-start-9">
          <p data-fade className="text-lg leading-relaxed text-muted">
            {jee.desc}
          </p>
        </div>
      </div>

      <div className="mt-16 grid gap-10 md:grid-cols-12">
        <div ref={panel} data-mask data-cursor="view" data-cursor-label="Open" className="relative aspect-[4/5] overflow-hidden border border-border bg-surface md:col-span-6 md:aspect-[5/6]">
          <Link href="/projects/jee-tracker/" aria-label="Read the JEE Tracker case study" className="absolute inset-0 z-10" />
          <div data-mask-inner className="h-full">
            <div data-pan className="h-full">
              <TrackerVisual />
            </div>
          </div>
          <span className="mono-label absolute bottom-3 left-5 text-dim">Concept illustration, not real data</span>
        </div>

        <div className="flex flex-col justify-between gap-12 md:col-span-5 md:col-start-8">
          <dl data-parallax="0.08" className="space-y-0">
            {[
              ['Status', jee.status],
              ['Role', 'Designer and developer'],
              ['Built for', 'My own JEE preparation'],
            ].map(([k, v]) => (
              <div key={k} className="relative grid grid-cols-[8rem_1fr] py-5">
                <span data-line className="absolute inset-x-0 top-0 h-px bg-border" />
                <dt className="mono-label text-dim">{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>

          <div>
            <p className="mono-label text-dim">The problem</p>
            <p data-fade className="mt-4 text-xl leading-snug md:text-2xl">
              {jee.problem}
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              {jee.repo && (
                <Magnetic>
                  <a href={jee.repo} target="_blank" rel="noreferrer" className="mono-label flex items-center gap-3 bg-text px-6 py-4 text-bg">
                    Repository <ArrowUpRight className="size-4" aria-hidden="true" />
                  </a>
                </Magnetic>
              )}
              <Magnetic>
                <Link href="/projects/jee-tracker/" className="mono-label flex items-center gap-3 border border-border px-6 py-4 transition-colors hover:border-text">
                  Case study
                </Link>
              </Magnetic>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-32">
        <p className="mono-label mb-4 text-dim">Index</p>
        <ul onPointerLeave={() => setHover(null)}>
          {projects.map((p, i) => (
            <li key={p.slug} className="relative" onPointerEnter={() => setHover(i)}>
              <span data-line className="absolute inset-x-0 top-0 h-px bg-border" />
              <Link href={`/projects/${p.slug}/`} className="row-fill flex items-baseline justify-between gap-4 px-2 py-8 md:px-4">
                <span className="mono-label row-muted text-dim">{String(i + 1).padStart(2, '0')}</span>
                <span className="display flex-1 text-[clamp(1.5rem,4.2vw,3.8rem)]">{p.name}</span>
                <span className="mono-label row-muted text-muted">{p.status}</span>
              </Link>
            </li>
          ))}
          <li className="h-px bg-border" aria-hidden="true" />
        </ul>
      </div>

      <div
        ref={preview}
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[70] hidden w-64 border border-border bg-surface p-5 md:block"
        style={{ clipPath: 'inset(0 0 100% 0)' }}
      >
        {shown && (
          <>
            <p className="mono-label text-muted">{shown.code}</p>
            <p className="display mt-3 text-3xl text-text">{shown.name}</p>
            <p className="mt-3 text-sm text-muted">{shown.desc}</p>
          </>
        )}
      </div>
    </section>
  )
}
