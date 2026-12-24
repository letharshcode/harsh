import { ArrowDownRight, ArrowUpRight } from 'lucide-react'
import { Split } from '@/components/split'
import { HeroVisual } from '@/components/hero-visual'
import { hero, profile } from '@/lib/data'

export function Hero() {
  return (
    <section
      id="index"
      className="hero-surface relative flex min-h-[100svh] flex-col justify-between overflow-hidden pt-20 md:pt-24"
    >
      {/* Subtle full-bleed technical dot & grid field */}
      <div
        className="tech-grid pointer-events-none absolute inset-0 opacity-50 [mask-image:radial-gradient(ellipse_at_70%_40%,#000_20%,transparent_80%)]"
        aria-hidden="true"
      />
      <div
        className="hairline-cross pointer-events-none absolute inset-0 opacity-25 [mask-image:radial-gradient(ellipse_at_30%_75%,#000_10%,transparent_65%)]"
        aria-hidden="true"
      />

      {/* Borderless mathematical visualization floating right of headline */}
      <div
        data-in
        className="pointer-events-none relative mx-auto hidden aspect-square w-[27rem] max-w-[38vw] lg:absolute lg:right-[2vw] lg:top-[18vh] lg:block xl:w-[32rem]"
        aria-hidden="true"
      >
        <HeroVisual />
      </div>

      <div className="page-shell relative z-10 flex flex-1 flex-col justify-between gap-10 pb-8 md:pb-10">
        {/* Top ruled editorial metadata bar */}
        <div
          data-in
          className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-b border-border pb-4"
        >
          <span className="mono-meta inline-flex items-center gap-2.5 text-silver">
            <span className="size-1.5 bg-text" aria-hidden="true" />
            <span>{hero.eyebrow}</span>
          </span>
          <span className="mono-meta hidden text-dim sm:inline">
            {profile.name} · {profile.location} · 2027
          </span>
        </div>

        {/* Centerpiece monumental poster headline */}
        <div data-hero-exit className="my-auto py-8 sm:py-12 lg:py-16">
          <p data-in className="mono-meta mb-5 text-dim">
            Index // 00 — Research &amp; Engineering Monograph
          </p>

          <h1
            aria-label={hero.headline}
            className="display text-[clamp(3.15rem,8.4vw,8.25rem)] font-semibold leading-[0.9] tracking-[-0.055em] text-text"
          >
            <span aria-hidden="true" className="block">
              <Split text="I build to" hero by="word" className="block" stagger={0.05} />
            </span>
            <span
              aria-hidden="true"
              className="mt-1 flex items-baseline gap-4 sm:mt-2 md:pl-[5vw] lg:pl-[5.5vw]"
            >
              <span
                className="hidden h-px flex-1 max-w-[8vw] bg-line-strong sm:block"
                aria-hidden="true"
              />
              <Split
                text="understand."
                hero
                by="word"
                className="block"
                stagger={0.05}
                delay={0.08}
              />
            </span>
          </h1>

          {/* Compact mobile/tablet visual specimen beneath headline */}
          <div data-in className="mx-auto mt-10 aspect-square w-full max-w-[20rem] sm:max-w-[24rem] lg:hidden">
            <HeroVisual />
          </div>
        </div>

        {/* Bottom 12-column hairline-divided architectural ledger */}
        <div
          data-in
          className="grid gap-8 border-t border-border pt-7 lg:grid-cols-12 lg:items-end lg:gap-0"
        >
          {/* Copy column */}
          <div className="space-y-2.5 lg:col-span-5 lg:pr-8">
            <p className="text-lg font-medium tracking-[-0.02em] text-text sm:text-xl">
              {hero.tagline}
            </p>
            <p className="max-w-md text-sm leading-relaxed text-muted sm:text-[15px]">
              {hero.description}
            </p>
          </div>

          {/* Sharp metadata ledger */}
          <dl className="grid grid-cols-2 gap-x-6 gap-y-4 border-t border-border pt-6 sm:grid-cols-3 lg:col-span-4 lg:grid-cols-1 lg:gap-y-2.5 lg:border-l lg:border-t-0 lg:px-8 lg:pt-0">
            <div className="lg:flex lg:items-baseline lg:justify-between lg:gap-4">
              <dt className="mono-meta text-dim">Status</dt>
              <dd className="mt-1 text-sm text-silver lg:mt-0">Class 12 · Science (PCM)</dd>
            </div>
            <div className="lg:flex lg:items-baseline lg:justify-between lg:gap-4">
              <dt className="mono-meta text-dim">Focus</dt>
              <dd className="mt-1 text-sm text-silver lg:mt-0">{profile.target} · Building</dd>
            </div>
            <div className="col-span-2 sm:col-span-1 lg:col-span-1 lg:flex lg:items-baseline lg:justify-between lg:gap-4">
              <dt className="mono-meta text-dim">Location</dt>
              <dd className="mt-1 text-sm text-text lg:mt-0">{profile.location}</dd>
            </div>
          </dl>

          {/* Brutalist-editorial stacked actions */}
          <div className="flex flex-col gap-2.5 sm:flex-row lg:col-span-3 lg:flex-col lg:pl-8">
            <a href="#work" className="btn-primary w-full justify-between">
              <span>Explore my work</span>
              <ArrowDownRight className="size-3.5" aria-hidden="true" />
            </a>
            <a href="#about" className="btn-secondary w-full justify-between">
              <span>About me</span>
              <ArrowUpRight className="size-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
