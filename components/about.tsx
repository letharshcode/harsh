import { Split } from '@/components/split'
import { about, games } from '@/lib/data'

const statement =
  'I take risks, mostly calculated ones. I am preparing for JEE, teaching myself to build software, and aiming to turn both into a company one day.'

export function About() {
  return (
    <section id="about">
      <div data-pin className="flex h-svh items-center px-5 md:px-10">
        <p className="display max-w-[18ch] text-[clamp(1.7rem,5.2vw,5.4rem)] text-text md:max-w-[20ch]">
          {statement.split(' ').map((w, i) => (
            <span key={i} className="lit inline-block pr-[0.22em]">
              {w}
            </span>
          ))}
        </p>
      </div>

      <div className="grid gap-16 px-5 py-28 md:grid-cols-12 md:gap-10 md:px-10 md:py-40">
        <div className="md:col-span-4">
          <p className="mono-label text-muted">(01) About</p>
          <div data-parallax="0.15" className="mt-10 hidden md:block">
            <div className="display outline text-[6vw]" aria-hidden="true">
              Nerd
            </div>
          </div>
        </div>

        <div className="md:col-span-7 md:col-start-6">
          <Split
            as="h2"
            by="word"
            text="Maths and physics are where I am strongest, calculus most of all."
            className="display text-[clamp(1.5rem,3vw,3.2rem)]"
          />
          <div className="mt-12 space-y-6 text-lg leading-relaxed text-muted md:text-xl">
            {about.paragraphs.map((p) => (
              <p key={p} data-fade>
                {p}
              </p>
            ))}
          </div>

          <ul className="mt-12 flex flex-wrap gap-2" data-fade>
            {about.interests.map((t) => (
              <li key={t} data-cursor="link" className="mono-label border border-border px-4 py-2 text-muted transition-colors duration-300 hover:bg-text hover:text-bg">
                {t}
              </li>
            ))}
          </ul>

          <div className="mt-24">
            <p className="mono-label text-muted">Where I am headed</p>
            <ul className="mt-6">
              {about.goals.map((g) => (
                <li key={g.label} className="relative grid gap-2 py-8 md:grid-cols-[10rem_1fr] md:gap-8">
                  <span data-line className="absolute inset-x-0 top-0 h-px bg-border" />
                  <span className="mono-label text-dim">{g.label}</span>
                  <span data-fade className="text-xl leading-snug md:text-2xl">
                    {g.text}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-24">
            <p className="mono-label text-muted">Off the clock</p>
            <ul className="mt-6">
              {games.map((g) => (
                <li key={g.name} className="relative grid gap-2 py-8 md:grid-cols-[10rem_1fr] md:gap-8">
                  <span data-line className="absolute inset-x-0 top-0 h-px bg-border" />
                  <span className="mono-label text-dim">{g.tag}</span>
                  <div data-fade>
                    <p className="display text-2xl md:text-3xl">{g.name}</p>
                    <p className="mt-2 max-w-md text-muted">{g.note}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
