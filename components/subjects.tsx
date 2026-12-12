import { Split } from '@/components/split'
import { personalInterests, subjects } from '@/lib/data'

const tools = ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'GSAP']
const exploration = ['Web development', 'Interactive experiences', 'AI']

export function Skills() {
  return (
    <section id="skills" aria-labelledby="universe-heading" className="section-pad page-gutter bg-bg2">
      <div className="grid gap-12 md:grid-cols-12 md:gap-10">
        <div className="md:col-span-4 md:sticky md:top-28 md:self-start">
          <p data-label className="mono-label text-muted">02 / Technical universe</p>
          <Split
            as="h2"
            by="word"
            text="What I study. What I explore."
            className="display universe-title mt-8 block max-w-[13ch] text-text"
            id="universe-heading"
          />
          <p data-blur-in className="mt-6 max-w-sm text-sm leading-relaxed text-muted">
            Academic subjects, active curiosity, and the tools behind this portfolio—kept distinct. Places I spend time, not claims of mastery.
          </p>
        </div>

        <div className="space-y-10 md:col-span-7 md:col-start-6">
          {/* Academic subjects — structured editorial list with verified topics */}
          <div className="border-t border-white/[0.08] pt-6">
            <div className="flex items-baseline justify-between gap-4">
              <h3 data-label className="mono-label text-silver">Academic subjects</h3>
              <span className="mono-label text-dim">Class 12 · PCM</span>
            </div>
            <ul data-reveal-stagger className="mt-5 divide-y divide-white/[0.08]">
              {subjects.map((subject) => (
                <li key={subject.code} data-reveal-item className="grid gap-3 py-5 sm:grid-cols-[4rem_1fr] sm:gap-5">
                  <span className="mono-label pt-1 text-dim">{subject.code}</span>
                  <div>
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <span className="display text-2xl text-text md:text-3xl">{subject.name}</span>
                    </div>
                    <p className="mt-1.5 text-sm leading-relaxed text-muted">{subject.desc}</p>
                    <ul className="mt-3 flex flex-wrap gap-2" aria-label={`${subject.name} topics`}>
                      {subject.topics.map((topic) => (
                        <li
                          key={topic}
                          className="border border-white/[0.08] bg-white/[0.02] px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-silver/80"
                        >
                          {topic}
                        </li>
                      ))}
                    </ul>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          {/* Asymmetric 2-column chrome panels */}
          <div data-reveal-stagger className="grid gap-4 sm:grid-cols-2">
            <div data-reveal-item className="chrome-panel p-6">
              <h3 className="mono-label text-silver">Currently exploring</h3>
              <ul className="mt-5 divide-y divide-white/[0.07]">
                {exploration.map((item, index) => (
                  <li key={item} className="flex items-baseline gap-4 py-3 first:pt-0 last:pb-0">
                    <span className="mono-label text-dim">{String(index + 1).padStart(2, '0')}</span>
                    <span className="text-base text-text">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div data-reveal-item className="chrome-panel p-6">
              <h3 className="mono-label text-silver">Built this site with</h3>
              <ul className="mt-5 divide-y divide-white/[0.07]">
                {tools.map((tool, index) => (
                  <li key={tool} className="flex items-baseline gap-4 py-2.5 first:pt-0 last:pb-0">
                    <span className="mono-label text-dim">{String(index + 1).padStart(2, '0')}</span>
                    <span className="text-sm text-silver">{tool}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Core interests horizontal strip */}
          <div className="border-t border-white/[0.08] pt-6">
            <h3 data-label className="mono-label text-muted">Personal interests</h3>
            <ul data-reveal-stagger className="mt-4 flex flex-wrap gap-2.5">
              {personalInterests.map((interest, index) => (
                <li
                  key={interest}
                  data-reveal-item
                  className="flex items-center gap-2.5 border border-white/[0.09] bg-white/[0.02] px-3.5 py-2 transition-colors hover:border-white/25"
                >
                  <span className="mono-label text-dim">{String(index + 1).padStart(2, '0')}</span>
                  <span className="text-sm text-text">{interest}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
