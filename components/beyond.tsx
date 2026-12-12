import { Split } from '@/components/split'
import { games } from '@/lib/data'

const outsideTech = [
  {
    index: '01',
    title: 'Adventure & exploration',
    copy: 'Drawn to unfamiliar places and situations that stretch my sense of scale outside a desk.',
  },
  {
    index: '02',
    title: 'Consciousness & near-death accounts',
    copy: 'I read these with genuine curiosity—not claiming answers, just drawn to how much remains unexplained.',
  },
  {
    index: '03',
    title: 'Technology & unusual ideas',
    copy: 'I enjoy pulling threads on how things actually work and seeing where an unexpected idea leads.',
  },
]

export function Beyond() {
  return (
    <section id="beyond" aria-labelledby="beyond-heading" className="section-pad page-gutter">
      {/* FIRST: Personal identity outside technology */}
      <div className="grid gap-12 md:grid-cols-12 md:gap-10">
        <div className="md:col-span-4">
          <p data-label className="mono-label text-muted">04 / Beyond the screen</p>
          <Split as="h2" by="word" text="Other worlds." className="display beyond-title mt-8 block max-w-[10ch] text-text" id="beyond-heading" />
          <p data-blur-in className="mt-6 max-w-xs text-sm leading-relaxed text-muted">
            Outside equations and code, I gravitate toward open questions, unfamiliar territory, and stories that stay unresolved.
          </p>
        </div>

        <div className="md:col-span-7 md:col-start-6">
          <div className="flex items-baseline justify-between border-t border-white/[0.08] pt-5">
            <p data-label className="mono-label text-silver">Outside technology</p>
            <span className="mono-label text-dim">Mindset &amp; curiosity</span>
          </div>

          <ul data-reveal-stagger className="mt-4 divide-y divide-white/[0.08]">
            {outsideTech.map((item) => (
              <li key={item.index} data-reveal-item className="grid gap-3 py-6 sm:grid-cols-[3rem_1fr] sm:gap-5">
                <span className="mono-label pt-1 text-dim">{item.index}</span>
                <div>
                  <h3 className="text-lg font-medium text-text">{item.title}</h3>
                  <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted md:text-base">{item.copy}</p>
                </div>
              </li>
            ))}
          </ul>

          {/* SECOND: Transition into games and gaming interests */}
          <div className="mt-14 border-t border-white/[0.08] pt-8">
            <div className="flex flex-wrap items-baseline justify-between gap-3">
              <p data-label className="mono-label text-silver">Games &amp; virtual worlds</p>
              <span className="mono-label text-dim">Where I unwind</span>
            </div>
            <p data-blur-in className="mt-3 max-w-xl text-sm leading-relaxed text-muted">
              That same pull toward exploration carries over into games—open cities, sandbox building, and worlds you can get lost in.
            </p>
            <ul data-reveal-stagger className="mt-6 grid gap-3 sm:grid-cols-3">
              {games.map((game, index) => (
                <li
                  key={game.name}
                  data-reveal-item
                  className="chrome-panel flex flex-col justify-between gap-6 p-5 transition-colors hover:border-white/25"
                >
                  <span className="mono-label text-dim">{String(index + 1).padStart(2, '0')}</span>
                  <span className="display text-xl text-text md:text-2xl">{game.name}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
