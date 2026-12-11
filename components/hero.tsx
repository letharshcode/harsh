import { Split } from '@/components/split'
import { HeroCanvas } from '@/components/hero-canvas'
import { profile } from '@/lib/data'

export function Hero() {
  return (
    <section id="top" className="relative flex min-h-svh flex-col justify-between overflow-hidden px-5 pb-8 pt-24 md:px-10">
      <div data-hero-bg className="absolute inset-0">
        <HeroCanvas />
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_100%,#080808_10%,transparent_70%)]" />
        <div className="display outline pointer-events-none absolute -right-[4vw] top-[14vh] select-none text-[30vw] leading-none opacity-70" aria-hidden="true">
          XII
        </div>
      </div>

      <div data-in className="mono-label relative z-10 flex justify-between text-muted">
        <span>Class 12 / Science</span>
        <span className="hidden sm:inline">Student developer</span>
        <span>{profile.target}</span>
      </div>

      <div data-hero-exit className="relative z-10">
        <p data-in className="mono-label mb-5 max-w-sm text-muted">
          Hi, I am a JEE aspirant who builds software and takes calculated risks.
        </p>
        <h1 className="display text-[clamp(2.4rem,11.5vw,13rem)] text-text">
          <Split text={profile.firstName} hero className="block" />
          <Split text={profile.lastName} hero className="block text-right md:pr-[4vw]" />
        </h1>
      </div>

      <div data-in className="relative z-10 flex items-end justify-between">
        <p className="max-w-xs text-sm leading-relaxed text-muted">
          Preparing for JEE. Learning to build for the web. Aiming for a B.Tech in Computer Science, then a company of my own.
        </p>
        <a href="#about" data-cursor="link" className="mono-label flex items-center gap-4 text-muted transition-colors hover:text-text">
          <span className="hidden sm:inline">Scroll</span>
          <span className="relative block h-14 w-px overflow-hidden bg-border" aria-hidden="true">
            <span className="scroll-cue absolute inset-0 bg-text" />
          </span>
        </a>
      </div>
    </section>
  )
}
