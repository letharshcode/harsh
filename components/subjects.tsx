import { Split } from '@/components/split'
import { subjects } from '@/lib/data'

const tech = [
  { name: 'Next.js', note: 'React framework, static export' },
  { name: 'TypeScript', note: 'Typed JavaScript' },
  { name: 'Tailwind CSS', note: 'Utility-first styling' },
  { name: 'GSAP', note: 'Animation and ScrollTrigger' },
  { name: 'Git and GitHub', note: 'Version control' },
  { name: 'Vercel', note: 'Deployment' },
]

export function Skills() {
  return (
    <section id="skills" className="bg-bg2 px-5 py-28 md:px-10 md:py-40">
      <p className="mono-label text-muted">(02) Skills and technologies</p>
      <Split as="h2" text="What I study. What I build with." className="display mt-8 block text-[clamp(2rem,6vw,6.4rem)]" />

      <div className="mt-20 grid gap-20 lg:grid-cols-2 lg:gap-10">
        <div>
          <p className="mono-label mb-4 text-dim">Subjects</p>
          <ul>
            {subjects.map((s) => (
              <li key={s.code} className="relative">
                <span data-line className="absolute inset-x-0 top-0 h-px bg-border" />
                <div data-cursor="link" className="row-fill flex flex-col gap-3 px-2 py-8 transition-colors duration-300 md:px-4">
                  <div className="flex items-baseline justify-between gap-4">
                    <span className="display text-4xl md:text-5xl">{s.name}</span>
                    <span className="mono-label row-muted text-muted">{s.code}</span>
                  </div>
                  <p className="row-muted max-w-md text-muted">{s.desc}</p>
                  <p className="mono-label row-muted text-dim">{s.topics.join(' / ')}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="mono-label mb-4 text-dim">Technologies</p>
          <ul>
            {tech.map((t, i) => (
              <li key={t.name} className="relative">
                <span data-line className="absolute inset-x-0 top-0 h-px bg-border" />
                <div data-cursor="link" className="row-fill flex items-baseline justify-between gap-4 px-2 py-6 transition-colors duration-300 md:px-4">
                  <span className="mono-label row-muted text-dim">{String(i + 1).padStart(2, '0')}</span>
                  <span className="display flex-1 text-2xl md:text-3xl">{t.name}</span>
                  <span className="row-muted hidden text-sm text-muted sm:block">{t.note}</span>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
