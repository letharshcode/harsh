import { Split } from '@/components/split'
import { about, academicHistory } from '@/lib/data'

export function About() {
  return (
    <section id="about" aria-labelledby="profile-heading" className="section-pad page-gutter">
      <div className="grid gap-12 md:grid-cols-12 md:gap-10">
        <div className="md:col-span-4">
          <p data-label className="mono-label text-muted">01 / Profile</p>
          <p data-fade className="mt-8 max-w-[18rem] text-sm leading-relaxed text-dim">
            A student, a notebook of open questions, and a habit of following them further than planned.
          </p>
        </div>

        <div className="md:col-span-7 md:col-start-6">
          <Split
            as="h2"
            by="word"
            text="How I think"
            className="display profile-title block text-text"
            id="profile-heading"
          />
          <p data-blur-in className="mt-8 max-w-2xl text-lg leading-relaxed text-silver/90 md:mt-11 md:text-2xl md:leading-relaxed">
            {about.paragraph}
          </p>
          <p data-blur-in data-delay="0.1" className="mt-6 max-w-2xl text-base leading-relaxed text-muted md:text-lg">
            {about.curiosity}
          </p>
        </div>
      </div>

      <div className="mt-20 border-t border-white/[0.08] pt-8 md:mt-28 md:pt-10">
        <div className="grid gap-7 md:grid-cols-12 md:gap-10">
          <div className="md:col-span-4">
            <p data-label className="mono-label text-muted">Academic journey</p>
            <p data-fade className="mt-4 max-w-xs text-sm leading-relaxed text-dim">
              Milestones and current focus.
            </p>
          </div>
          <ol data-reveal-stagger className="academic-trail grid gap-0 sm:grid-cols-2 lg:col-span-8 lg:grid-cols-4">
            {academicHistory.map((item) => (
              <li
                key={item.period}
                data-reveal-item
                className="relative border-t border-white/[0.08] py-5 pr-5 sm:pr-7 lg:border-l lg:border-t-0 lg:pl-5 lg:py-2"
              >
                <p className="mono-label text-silver">{item.period}</p>
                <p className="mt-4 text-base font-medium text-text md:text-lg">{item.title}</p>
                {item.detail && <p className="mt-1.5 text-sm leading-relaxed text-muted">{item.detail}</p>}
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
