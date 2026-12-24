import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowLeft, ArrowUpRight } from 'lucide-react'
import { getProject, projects } from '@/lib/projects'
import { Split } from '@/components/split'
import { JeeInterfaceDemo } from '@/components/jee-interface-demo'

export const dynamicParams = false

export const generateStaticParams = () => projects.map((project) => ({ slug: project.slug }))

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const project = getProject((await params).slug)
  return project
    ? { title: `${project.name} | Shriharsh Akka`, description: project.desc }
    : {}
}

function ChapterRow({
  number,
  title,
  children,
}: {
  number: string
  title: string
  children: React.ReactNode
}) {
  return (
    <section
      data-reveal-item
      className="relative grid gap-5 py-10 md:grid-cols-12 md:gap-8 md:py-14"
    >
      <span data-line className="absolute inset-x-0 top-0 h-px bg-border" />
      <div className="md:col-span-4">
        <p className="mono-meta text-dim">{number}</p>
        <h2 className="display mt-2 text-2xl uppercase tracking-[-0.03em] text-text md:text-3xl">
          {title}
        </h2>
      </div>
      <div className="space-y-4 text-base leading-relaxed text-silver md:col-span-8 md:text-lg">
        {children}
      </div>
    </section>
  )
}

const engineeringDecisions = [
  {
    code: '05.1',
    title: 'Single-file SPA architecture',
    detail:
      'The current repository ships its markup, styles, and JavaScript inside a single index.html file—keeping the project lightweight and straightforward to open, inspect, and iterate on without a heavy build step.',
  },
  {
    code: '05.2',
    title: 'Supabase sync paired with local recovery',
    detail:
      'Source code combines email-based Supabase account syncing with a local recovery copy for unsynced changes, plus JSON export and import controls in settings so data stays portable.',
  },
  {
    code: '05.3',
    title: 'Opt-in Gemini / Myno AI integration',
    detail:
      'AI Insights and Myno AI stay optional behind a user-configured Gemini API key. The source states only a summary of tracker data is sent to Google when asking a question.',
  },
]

const learnedPoints = [
  'Building directly for my own workflow clarifies which views actually matter—separating study tracking, tests, and mistake review keeps daily use focused.',
  'Shipping everything inside one index.html works well for speed of iteration, while making clear boundaries between modules helps as the app grows.',
  'Integrating external services (Supabase and Gemini) introduces real tradeoffs around local recovery, backup exports, and explicit API-key configuration.',
]

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const project = getProject((await params).slug)
  if (!project) notFound()

  return (
    <main id="main-content" className="page-shell pb-20 pt-24 md:pb-28 md:pt-32">
      <Link
        href="/#work"
        className="mono-meta inline-flex items-center gap-2 text-muted transition-colors hover:text-text"
      >
        <ArrowLeft className="size-3.5" aria-hidden="true" />
        <span>Back to selected work</span>
      </Link>

      {/* Oversized editorial masthead */}
      <header className="mt-10 border-y border-border py-12 md:mt-14 md:py-16">
        <div className="grid gap-10 md:grid-cols-12 md:items-end">
          <div className="md:col-span-9">
            <p data-in className="mono-meta text-muted">
              Engineering monograph // Case study {project.code}
            </p>
            <div className="mt-5 flex flex-wrap items-baseline gap-x-6 gap-y-2">
              <span
                className="outline-num font-display text-[clamp(3.6rem,9.5vw,7.5rem)] font-semibold leading-[0.82] tracking-[-0.06em]"
                aria-hidden="true"
              >
                {project.code}
              </span>
              <h1
                aria-label={project.name}
                className="display text-[clamp(2.85rem,7.5vw,6.5rem)] font-semibold uppercase leading-[0.88] tracking-[-0.05em] text-text"
              >
                <Split text={project.name} hero by="word" className="block" />
              </h1>
            </div>
            <p data-in className="mt-6 max-w-2xl text-lg leading-relaxed text-muted md:text-xl">
              {project.desc}
            </p>
          </div>

          <div
            data-in
            className="space-y-3 border-t border-border pt-5 md:col-span-3 md:border-l md:border-t-0 md:pl-6 md:pt-0"
          >
            <span className="inline-flex items-center gap-2 border border-line-strong bg-surface px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-text">
              <span className="size-1.5 bg-text" aria-hidden="true" />
              {project.status}
            </span>
            <p className="mono-meta text-muted">Personal tool</p>
            <p className="mono-meta text-dim">Source: letharshcode/jee</p>
            {project.repo && (
              <a
                href={project.repo}
                target="_blank"
                rel="noreferrer"
                className="btn-secondary mt-3 w-full justify-between"
              >
                <span>GitHub repo</span>
                <ArrowUpRight className="size-3.5" aria-hidden="true" />
              </a>
            )}
          </div>
        </div>
      </header>

      {/* Metadata ledger */}
      <dl
        data-reveal-stagger
        className="grid grid-cols-2 border-b border-border sm:grid-cols-4"
      >
        {[
          ['Stack', project.stack.join(' · ')],
          ['Format', 'Single-page web app'],
          ['Integrations', 'Supabase · Quizrr · Gemini'],
          ['App label', 'JEE 2027 (in source)'],
        ].map(([k, v], i) => (
          <div
            key={k}
            data-reveal-item
            className={`py-4 pr-4 ${i > 0 ? 'sm:border-l sm:border-border sm:pl-5' : ''} ${
              i >= 2 ? 'border-t border-border sm:border-t-0' : ''
            }`}
          >
            <dt className="mono-meta text-dim">{k}</dt>
            <dd className="mt-1 font-mono text-xs text-silver">{v}</dd>
          </div>
        ))}
      </dl>

      {/* Chapters 01 — 03 */}
      <div data-reveal-stagger className="pt-4">
        <ChapterRow number="01 — THE IDEA" title="The Idea">
          <p>
            JEE Tracker started as a personal study workspace built alongside my own preparation. Instead of juggling separate timers, spreadsheets, and notes, I wanted one minimal browser tool structured around how I actually study.
          </p>
        </ChapterRow>

        <ChapterRow number="02 — THE PROBLEM" title="The Problem">
          <p>
            {project.problem ?? 'I wanted one place to organize and review my own JEE preparation.'} Tracking chapter theory, analysis, PYQs, revision, test plans, practice accuracy, mistakes, and sleep across scattered tools made reviewing progress harder than it needed to be.
          </p>
        </ChapterRow>

        <ChapterRow number="03 — THE APPROACH" title="The Approach">
          <p>
            {project.contribution ?? 'Built and iterated on the tracker for personal JEE preparation.'} Everything lives inside a single <code className="border border-border bg-surface px-1.5 py-0.5 font-mono text-sm text-text">index.html</code> application organized into focused views across JEE, II PUC, and Overall areas.
          </p>
          {project.flow && (
            <ol className="mt-6 divide-y divide-border border-y border-border">
              {project.flow.map((step, index) => (
                <li
                  key={step}
                  className="grid gap-2 py-4 sm:grid-cols-[2.5rem_1fr]"
                >
                  <span className="mono-meta pt-1 text-dim">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <span className="text-sm leading-relaxed text-muted md:text-base">{step}</span>
                </li>
              ))}
            </ol>
          )}
        </ChapterRow>
      </div>

      {/* Chapter 04 — THE SYSTEM */}
      <section
        aria-labelledby="system-heading"
        className="relative border-t border-border py-12 md:py-16"
      >
        <div className="mb-10 grid gap-6 md:grid-cols-12 md:items-end">
          <div className="md:col-span-7">
            <p data-label className="mono-meta text-dim">04 — THE SYSTEM</p>
            <Split
              as="h2"
              by="word"
              id="system-heading"
              text="MODULES & ARCHITECTURE"
              className="display mt-2 block text-3xl uppercase text-text md:text-5xl"
            />
          </div>
          <p data-blur-in className="max-w-lg text-sm leading-relaxed text-muted md:col-span-5 md:justify-self-end md:text-right">
            Modules verified from the repository’s current <code className="text-silver">index.html</code>. External account and AI services are described from source code and have not been live-tested here.
          </p>
        </div>

        {project.featureGroups && (
          <div className="grid gap-px border border-border bg-border md:grid-cols-2">
            {project.featureGroups.map((group, groupIndex) => {
              const featureOffset = (project.featureGroups ?? [])
                .slice(0, groupIndex)
                .reduce((total, previousGroup) => total + previousGroup.features.length, 0)

              return (
                <section key={group.title} className="bg-bg2 p-6 md:p-8">
                  <div className="flex items-baseline justify-between gap-3 border-b border-border pb-4">
                    <h3 className="display text-xl text-text md:text-2xl">{group.title}</h3>
                    <span className="mono-meta text-dim">
                      {String(group.features.length).padStart(2, '0')} mod
                    </span>
                  </div>
                  <ul className="mt-2 divide-y divide-border">
                    {group.features.map((feature, featureIndex) => (
                      <li
                        key={feature.title}
                        className="grid gap-2 py-4 sm:grid-cols-[2rem_1fr]"
                      >
                        <span className="mono-meta pt-1 text-dim">
                          {String(featureOffset + featureIndex + 1).padStart(2, '0')}
                        </span>
                        <div>
                          <p className="text-base font-medium text-text">{feature.title}</p>
                          <p className="mt-1 text-sm leading-relaxed text-muted">
                            {feature.detail}
                          </p>
                          {feature.note && (
                            <p className="mono-meta mt-2 text-silver/80">{feature.note}</p>
                          )}
                        </div>
                      </li>
                    ))}
                  </ul>
                </section>
              )
            })}
          </div>
        )}

        {/* Interactive 12-module empty-state reconstruction */}
        <JeeInterfaceDemo />
      </section>

      {/* Chapter 05 — ENGINEERING DECISIONS */}
      <section
        aria-labelledby="decisions-heading"
        className="relative border-t border-border py-12 md:py-16"
      >
        <div className="grid gap-8 md:grid-cols-12 md:gap-10">
          <div className="md:col-span-4">
            <p data-label className="mono-meta text-dim">05 — ENGINEERING DECISIONS</p>
            <Split
              as="h2"
              by="word"
              id="decisions-heading"
              text="HOW IT IS BUILT"
              className="display mt-2 block text-3xl uppercase text-text md:text-4xl"
            />
          </div>

          <div className="md:col-span-8">
            <div data-reveal-stagger className="divide-y divide-border border-y border-border">
              {engineeringDecisions.map((decision) => (
                <article
                  key={decision.code}
                  data-reveal-item
                  className="grid gap-3 py-6 sm:grid-cols-[4rem_1fr]"
                >
                  <span className="mono-meta pt-1 text-dim">{decision.code}</span>
                  <div>
                    <h3 className="text-lg font-medium text-text">{decision.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted md:text-base">
                      {decision.detail}
                    </p>
                  </div>
                </article>
              ))}
            </div>

            {project.integrations && (
              <div className="mt-10">
                <p className="mono-meta text-dim">Integrations in source</p>
                <ul className="mt-3 divide-y divide-border border-y border-border">
                  {project.integrations.map((item) => (
                    <li
                      key={item.title}
                      className="grid gap-2 py-4 sm:grid-cols-[10rem_1fr]"
                    >
                      <span className="text-sm font-medium text-text">{item.title}</span>
                      <span className="text-sm leading-relaxed text-muted">{item.detail}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {project.developmentNote && (
              <aside className="mt-8 border-l border-line-strong bg-bg2 py-4 pl-5 pr-4 text-sm leading-relaxed text-muted">
                <span className="mono-meta mb-2 block text-silver">Source transparency note</span>
                {project.developmentNote}
              </aside>
            )}
          </div>
        </div>
      </section>

      {/* Chapter 06 — WHAT I LEARNED */}
      <section
        aria-labelledby="learned-heading"
        className="relative border-t border-border py-12 md:py-16"
      >
        <div className="grid gap-8 md:grid-cols-12 md:gap-10">
          <div className="md:col-span-4">
            <p data-label className="mono-meta text-dim">06 — WHAT I LEARNED</p>
            <Split
              as="h2"
              by="word"
              id="learned-heading"
              text="REFLECTION"
              className="display mt-2 block text-3xl uppercase text-text md:text-4xl"
            />
          </div>
          <ol
            data-reveal-stagger
            className="divide-y divide-border border-y border-border md:col-span-8"
          >
            {learnedPoints.map((point, index) => (
              <li
                key={point}
                data-reveal-item
                className="grid gap-3 py-5 sm:grid-cols-[3rem_1fr]"
              >
                <span className="mono-meta pt-1 text-silver">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <p className="text-base leading-relaxed text-silver">{point}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* FAQ */}
      {project.faq && (
        <section aria-labelledby="faq-title" className="border-t border-border py-12 md:py-16">
          <div className="grid gap-8 md:grid-cols-12 md:gap-10">
            <div className="md:col-span-4">
              <p data-label className="mono-meta text-dim">Reference // Source FAQ</p>
              <Split
                as="h2"
                by="word"
                id="faq-title"
                text="QUESTIONS"
                className="display mt-2 block text-3xl uppercase text-text md:text-4xl"
              />
            </div>
            <div data-reveal-stagger className="border-b border-border md:col-span-8">
              {project.faq.map((item, index) => (
                <details
                  key={item.question}
                  data-reveal-item
                  className="group border-t border-border py-5"
                >
                  <summary className="flex cursor-pointer list-none items-start justify-between gap-5 text-base font-medium text-text marker:hidden md:text-lg">
                    <span>
                      <span className="mono-meta mr-4 text-dim">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                      {item.question}
                    </span>
                    <span
                      className="mt-0.5 text-muted transition-transform duration-200 group-open:rotate-45 group-open:text-text"
                      aria-hidden="true"
                    >
                      +
                    </span>
                  </summary>
                  <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted sm:pl-11 md:text-base">
                    {item.answer}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Footer nav */}
      <footer className="mt-8 flex flex-wrap items-center justify-between gap-5 border-t border-border pt-6">
        <Link
          href="/#work"
          className="mono-meta inline-flex items-center gap-2 text-muted transition-colors hover:text-text"
        >
          <ArrowLeft className="size-3.5" aria-hidden="true" />
          <span>Back to selected work</span>
        </Link>
        {project.repo && (
          <a
            href={project.repo}
            target="_blank"
            rel="noreferrer"
            className="mono-meta inline-flex items-center gap-2 text-silver transition-colors hover:text-text"
          >
            <span>Open repository on GitHub</span>
            <ArrowUpRight className="size-3.5" aria-hidden="true" />
          </a>
        )}
      </footer>
    </main>
  )
}
