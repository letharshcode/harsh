import { Split } from '@/components/split'
import { academics } from '@/lib/data'

export function Achievements() {
  return (
    <section id="achievements" className="bg-bg2 px-5 py-28 md:px-10 md:py-40">
      <p className="mono-label text-muted">(04) Achievements</p>

      <div className="mt-10 grid items-end gap-10 md:grid-cols-12">
        <div className="md:col-span-8">
          <div className="display flex items-baseline text-[clamp(4.5rem,19vw,21rem)] leading-[0.8]">
            <span data-count="95.52" data-dec="2">95.52</span>
            <span className="outline-light text-[0.4em]">%</span>
          </div>
        </div>
        <div className="md:col-span-4">
          <Split as="p" by="word" text="Class 10, SSLC" className="display block text-3xl md:text-4xl" />
          <p data-fade className="mt-4 text-muted">
            589 out of 625 marks, Karnataka Secondary Education Examination Board.
          </p>
        </div>
      </div>

      <ol className="mt-28">
        {academics.map((a, i) => (
          <li key={a.title} className="relative grid gap-4 py-10 md:grid-cols-12 md:gap-8">
            <span data-line className="absolute inset-x-0 top-0 h-px bg-border" />
            <span className="mono-label text-dim md:col-span-2">
              {String(i + 1).padStart(2, '0')} / {a.tag}
            </span>
            <div className="md:col-span-6">
              <h3 data-fade className="display text-3xl md:text-5xl">
                {a.title}
              </h3>
              <p className="mono-label mt-3 text-muted">{a.place}</p>
            </div>
            <p data-fade className="text-muted md:col-span-4">
              {a.detail}
            </p>
          </li>
        ))}
      </ol>
    </section>
  )
}
