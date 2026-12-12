import { Split } from '@/components/split'
import { HeroCanvas } from '@/components/hero-canvas'
import { profile } from '@/lib/data'

export function Hero() {
  return (
    <section id="top" className="relative flex min-h-svh flex-col justify-between overflow-hidden page-gutter pb-8 pt-24 md:pb-10 md:pt-28">
      <div data-hero-bg className="absolute inset-0" aria-hidden="true">
        <HeroCanvas />
        <div className="tech-grid pointer-events-none absolute inset-0 opacity-60 [mask-image:radial-gradient(ellipse_at_55%_45%,#000_18%,transparent_76%)]" />
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_76%_46%,rgb(255_255_255_/_0.045),transparent_36%),radial-gradient(ellipse_at_50%_100%,#040404_10%,rgb(4_4_4_/_0.76)_48%,transparent_82%)]" />
      </div>

      <div data-in className="relative z-10 flex items-start justify-between gap-4 border-b border-white/[0.08] pb-4 text-muted">
        <span className="mono-label">Creative technologist / 001</span>
        <span className="mono-label hidden text-right sm:inline">Curiosity → experiments</span>
      </div>

      <div className="relative z-10 grid items-center gap-8 py-12 sm:py-16 md:grid-cols-12 md:gap-4">
        <div data-hero-exit className="relative z-10 md:col-span-9">
          <p data-in className="mono-label mb-5 text-muted">The Creative Technologist</p>
          <h1 className="display text-[clamp(2.7rem,9.6vw,11.6rem)] text-text">
            <Split text={profile.firstName} hero className="block" stagger={0.024} />
            <Split text={profile.lastName} hero className="block text-right md:pr-[4vw]" stagger={0.024} />
          </h1>
          <p data-in className="mt-8 max-w-xl text-base leading-relaxed text-muted md:mt-10 md:text-lg">
            Exploring software, mathematics, AI, and interactive systems. Building as I learn.
          </p>
        </div>

        <div className="hero-orbit relative mx-auto hidden aspect-square w-full max-w-[19rem] md:col-span-3 md:block" aria-hidden="true">
          <span className="hero-orbit__ring hero-orbit__ring--one" />
          <span className="hero-orbit__ring hero-orbit__ring--two" />
          <span className="hero-orbit__core" />
          <span className="hero-orbit__node hero-orbit__node--a" />
          <span className="hero-orbit__node hero-orbit__node--b" />
          <span className="hero-orbit__cross">∑<br />01</span>
        </div>
      </div>

      <div data-in className="relative z-10 flex items-end justify-between gap-8 border-t border-white/[0.08] pt-5 md:pt-6">
        <p className="max-w-md text-sm leading-relaxed text-muted md:text-base">
          Class 12 · Science (PCM) · <span className="text-silver">{profile.target}</span>
        </p>
        <a href="#about" data-cursor="link" className="mono-label flex shrink-0 items-center gap-4 text-muted transition-colors hover:text-text">
          <span className="hidden sm:inline">Scroll</span>
          <span className="relative block h-12 w-px overflow-hidden bg-border md:h-14" aria-hidden="true">
            <span className="scroll-cue absolute inset-0 bg-silver" />
          </span>
        </a>
      </div>
    </section>
  )
}
