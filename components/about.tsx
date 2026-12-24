import { Split } from '@/components/split'
import {
  about,
  academicHistory,
  games,
  outsideTech,
  personalInterests,
  portfolioStack,
  profile,
  subjects,
} from '@/lib/data'

export function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="section-pad section-divider scroll-mt-16 bg-bg"
    >
      <div className="page-shell">
        {/* Giant editorial pull-quote header */}
        <div className="grid gap-6 border-b border-border pb-12 lg:grid-cols-12 lg:items-end lg:pb-16">
          <div className="lg:col-span-3">
            <p data-label className="mono-meta text-muted">03 / About the builder</p>
            <p data-fade className="mono-meta mt-3 text-dim">
              {profile.name} · {profile.location}
            </p>
          </div>
          <div className="lg:col-span-9">
            <h2
              id="about-heading"
              aria-label="Drawn to how systems work underneath—and what I can build on top of them."
              className="display text-[clamp(2rem,4.6vw,4.15rem)] font-semibold leading-[1.04] tracking-[-0.04em] text-text"
            >
              <Split
                by="word"
                text="Drawn to how systems work underneath—and what I can build on top of them."
                className="block"
                stagger={0.025}
              />
            </h2>
          </div>
        </div>

        {/* Asymmetric editorial narrative */}
        <div className="mt-12 grid gap-10 lg:mt-16 lg:grid-cols-12 lg:gap-12">
          {/* Left sticky profile dossier */}
          <aside className="lg:col-span-4 lg:sticky lg:top-24 lg:self-start">
            <dl className="divide-y divide-border border-y border-border">
              {[
                ['Identity', profile.name],
                ['Location', profile.location],
                ['Academic', 'Class 12 · Science (PCM)'],
                ['Target', profile.target],
                ['Handle', `@${profile.handle}`],
              ].map(([k, v]) => (
                <div key={k} className="flex items-baseline justify-between gap-4 py-3">
                  <dt className="mono-meta text-dim">{k}</dt>
                  <dd className="text-right font-mono text-xs text-silver">{v}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-5 text-sm leading-relaxed text-dim">
              A student, a notebook of open questions, and a habit of following them further than planned.
            </p>
          </aside>

          {/* Right narrative + focus ledger */}
          <div className="space-y-8 lg:col-span-8">
            <p data-blur-in className="max-w-2xl text-lg leading-relaxed text-silver sm:text-xl md:leading-[1.6]">
              {about.paragraph}
            </p>
            <p data-blur-in data-delay="0.06" className="max-w-2xl text-base leading-relaxed text-muted">
              {about.curiosity}
            </p>

            {/* Hairline focus rows (no generic boxed cards) */}
            <div className="border-t border-border pt-8">
              <p className="mono-meta text-dim">Current focus &amp; learning</p>
              <ol data-reveal-stagger className="mt-4 divide-y divide-border border-b border-border">
                {about.currentFocus.map((item, idx) => (
                  <li
                    key={item}
                    data-reveal-item
                    className="grid gap-2 py-4 sm:grid-cols-[3rem_1fr] sm:items-baseline"
                  >
                    <span className="mono-meta text-dim">0{idx + 1}</span>
                    <span className="text-base text-text">{item}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>

        {/* Continuous horizontal precision axis — Academic Journey */}
        <div className="mt-20 border-t border-border pt-12 lg:mt-28">
          <div className="flex flex-wrap items-baseline justify-between gap-4">
            <p data-label className="mono-meta text-silver">Academic trajectory</p>
            <span className="mono-meta text-dim">{about.education}</span>
          </div>

          <ol
            data-reveal-stagger
            className="relative mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-0"
          >
            {/* Continuous horizontal axis rule on desktop */}
            <span
              className="pointer-events-none absolute inset-x-0 top-[7px] hidden h-px bg-border lg:block"
              aria-hidden="true"
            />

            {academicHistory.map((item, index) => (
              <li
                key={item.period}
                data-reveal-item
                className="relative lg:pr-8"
              >
                <div className="mb-5 flex items-center gap-3">
                  <span
                    className={`relative z-10 size-3.5 shrink-0 border ${
                      index === academicHistory.length - 1
                        ? 'border-text bg-text'
                        : 'border-line-strong bg-bg'
                    }`}
                    aria-hidden="true"
                  />
                  <span className="mono-meta relative z-10 bg-bg pr-3 text-silver">{item.period}</span>
                </div>
                <p className="text-lg font-medium tracking-[-0.015em] text-text">
                  {item.title}
                </p>
                {item.detail && (
                  <p className="mt-1.5 text-sm leading-relaxed text-muted">{item.detail}</p>
                )}
              </li>
            ))}
          </ol>
        </div>

        {/* Editorial split index: PCM Subjects vs. Beyond the screen */}
        <div className="mt-20 grid gap-12 border-t border-border pt-12 lg:mt-28 lg:grid-cols-12 lg:gap-16">
          {/* Left: Mathematics & Science index */}
          <div className="lg:col-span-6">
            <div className="flex items-baseline justify-between gap-4 pb-4">
              <p data-label className="mono-meta text-silver">Foundations // Math &amp; Science</p>
              <span className="mono-meta text-dim">PCM</span>
            </div>
            <ul data-reveal-stagger className="divide-y divide-border border-y border-border">
              {subjects.map((subject) => (
                <li
                  key={subject.code}
                  data-reveal-item
                  className="grid gap-3 py-5 sm:grid-cols-[3.5rem_1fr]"
                >
                  <span className="mono-meta pt-1 text-dim">{subject.code}</span>
                  <div>
                    <h3 className="text-lg font-medium text-text">{subject.name}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-muted">{subject.desc}</p>
                    <p className="mt-2.5 font-mono text-[10px] uppercase tracking-[0.12em] text-silver/75">
                      {subject.topics.join(' · ')}
                    </p>
                  </div>
                </li>
              ))}
            </ul>

            <div className="mt-6 grid grid-cols-1 gap-4 border-b border-border pb-6 sm:grid-cols-2">
              <div>
                <p className="mono-meta text-dim">Interests</p>
                <p className="mt-2 text-sm text-silver">{personalInterests.join(' · ')}</p>
              </div>
              <div>
                <p className="mono-meta text-dim">Portfolio stack</p>
                <p className="mt-2 font-mono text-xs text-silver">{portfolioStack.join(' · ')}</p>
              </div>
            </div>
          </div>

          {/* Right: Beyond the screen archival index */}
          <div className="lg:col-span-6">
            <div className="flex items-baseline justify-between gap-4 pb-4">
              <p data-label className="mono-meta text-silver">Beyond the screen</p>
              <span className="mono-meta text-dim">Off-keyboard</span>
            </div>
            <ul data-reveal-stagger className="divide-y divide-border border-y border-border">
              {outsideTech.map((item) => (
                <li
                  key={item.index}
                  data-reveal-item
                  className="grid gap-3 py-5 sm:grid-cols-[3.5rem_1fr]"
                >
                  <span className="mono-meta pt-1 text-dim">{item.index}</span>
                  <div>
                    <h3 className="text-lg font-medium text-text">{item.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-muted">{item.copy}</p>
                  </div>
                </li>
              ))}
            </ul>

            <div className="mt-6">
              <p className="mono-meta text-dim">Open worlds &amp; games</p>
              <ul data-reveal-stagger className="mt-3 divide-y divide-border border-y border-border">
                {games.map((game, index) => (
                  <li
                    key={game.name}
                    data-reveal-item
                    className="flex items-baseline justify-between gap-4 py-3"
                  >
                    <span className="text-sm font-medium text-text">{game.name}</span>
                    <span className="mono-meta text-dim">0{index + 1}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
