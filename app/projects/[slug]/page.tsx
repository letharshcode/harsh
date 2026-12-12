import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowLeft, ArrowUpRight } from 'lucide-react'
import { getProject, projects } from '@/lib/projects'
import { Split } from '@/components/split'
import { JeeInterfaceDemo } from '@/components/jee-interface-demo'

export const dynamicParams = false

export const generateStaticParams = () => projects.map((project) => ({ slug: project.slug }))

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const project = getProject((await params).slug)
  return project ? { title: `${project.name} | Shriharsh Akka`, description: project.desc } : {}
}

function StoryBlock({ number, title, children }: { number: string; title: string; children: React.ReactNode }) {
  return (
    <section data-reveal-item className="case-row relative grid gap-4 py-8 md:grid-cols-12 md:gap-8 md:py-10">
      <span data-line className="absolute inset-x-0 top-0 h-px bg-white/[0.08]" />
      <p className="mono-label text-dim md:col-span-3">{number} / {title}</p>
      <div className="max-w-3xl text-base leading-relaxed text-silver/85 md:col-span-8 md:text-lg">{children}</div>
    </section>
  )
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const project = getProject((await params).slug)
  if (!project) notFound()

  return (
    <main id="main-content" className="case-study page-gutter mx-auto max-w-[88rem] pb-20 pt-28 md:pb-32 md:pt-36">
      <Link href="/#projects" data-cursor="link" className="mono-label inline-flex items-center gap-2 text-muted transition-colors hover:text-text">
        <ArrowLeft className="size-3" aria-hidden="true" /> Selected work
      </Link>

      <header className="case-hero relative mt-12 overflow-hidden border-y border-white/[0.09] py-12 md:mt-20 md:py-20">
        <div className="case-hero__glow" aria-hidden="true" />
        <div className="relative z-10 grid gap-10 md:grid-cols-12 md:items-end">
          <div className="md:col-span-8">
            <p data-in className="mono-label text-silver">Selected work / {project.code}</p>
            <Split as="h1" hero text={project.name} className="display mt-6 block text-[clamp(3rem,8.5vw,8rem)] text-text" />
            <p data-in className="mt-7 max-w-2xl text-lg leading-relaxed text-muted md:text-2xl">{project.desc}</p>
          </div>
          <div data-in className="mono-label space-y-2 text-muted md:col-span-3 md:col-start-10">
            <p className="text-silver">{project.status} / personal project</p>
            <p>Built for my JEE preparation</p>
          </div>
        </div>
      </header>

      <div data-reveal-stagger className="case-meta grid gap-4 border-b border-white/[0.08] py-5 sm:grid-cols-3">
        <p data-reveal-item className="mono-label text-dim">Purpose <span className="text-silver">Personal preparation</span></p>
        <p data-reveal-item className="mono-label text-dim">Format <span className="text-silver">Single-page web app</span></p>
        {project.repo && (
          <a data-reveal-item href={project.repo} target="_blank" rel="noreferrer" className="mono-label inline-flex items-center gap-2 text-muted transition-colors hover:text-text">
            Repository <ArrowUpRight className="size-3" aria-hidden="true" />
          </a>
        )}
      </div>

      <div data-reveal-stagger className="py-10 md:py-16">
        <StoryBlock number="01" title="Overview">{project.desc} The current source brings a study clock, syllabus, test plan, practice records, and review tools into one workspace.</StoryBlock>
        {project.problem && <StoryBlock number="02" title="Why I started">{project.problem}</StoryBlock>}
        {project.contribution && <StoryBlock number="03" title="My contribution">{project.contribution}</StoryBlock>}
      </div>

      {project.featureGroups && (
        <section aria-labelledby="features-title" className="case-features border-y border-white/[0.08] py-10 md:py-16">
          <div className="mb-8 grid gap-5 md:grid-cols-12 md:items-end md:gap-8">
            <div className="md:col-span-7">
              <p data-label className="mono-label text-silver">Function / in current source</p>
              <Split as="h2" by="word" id="features-title" text="What it includes" className="display mt-3 block text-3xl text-text md:text-5xl" />
            </div>
            <p data-blur-in className="max-w-xl text-sm leading-relaxed text-muted md:col-span-4 md:col-start-9">
              The modules below are present in the repository’s current <code className="text-silver">index.html</code>. External account and AI services are described from source code; they have not been live-tested here.
            </p>
          </div>

          <div className="grid gap-x-10 md:grid-cols-2">
            {project.featureGroups.map((group, groupIndex) => {
              const featureOffset = (project.featureGroups ?? [])
                .slice(0, groupIndex)
                .reduce((total, previousGroup) => total + previousGroup.features.length, 0)

              return (
                <section key={group.title} className="border-t border-white/[0.08] py-6 md:py-8">
                  <h3 className="display text-xl text-text md:text-2xl">{group.title}</h3>
                  <ul data-reveal-stagger className="mt-4 divide-y divide-white/[0.07]">
                    {group.features.map((feature, featureIndex) => (
                      <li key={feature.title} data-reveal-item className="grid gap-3 py-4 sm:grid-cols-[2rem_1fr]">
                        <span className="mono-label pt-1 text-dim">{String(featureOffset + featureIndex + 1).padStart(2, '0')}</span>
                        <div>
                          <p className="text-base text-text">{feature.title}</p>
                          <p className="mt-1 text-sm leading-relaxed text-muted">{feature.detail}</p>
                          {feature.note && <p className="mono-label mt-2 text-silver/75">{feature.note}</p>}
                        </div>
                      </li>
                    ))}
                  </ul>
                </section>
              )
            })}
          </div>
        </section>
      )}

      {project.flow && (
        <section aria-labelledby="flow-title" className="py-12 md:py-20">
          <div className="grid gap-7 md:grid-cols-12 md:gap-10">
            <div className="md:col-span-4">
              <p data-label className="mono-label text-silver">Flow / from the repository</p>
              <Split as="h2" by="word" id="flow-title" text="How it works" className="display mt-4 block text-3xl text-text md:text-5xl" />
            </div>
            <ol data-reveal-stagger className="divide-y divide-white/[0.08] border-t border-white/[0.08] md:col-span-7 md:col-start-6">
              {project.flow.map((step, index) => (
                <li key={step} data-reveal-item className="grid gap-3 py-5 sm:grid-cols-[3rem_1fr] sm:gap-5">
                  <span className="mono-label text-silver">{String(index + 1).padStart(2, '0')}</span>
                  <p className="max-w-2xl text-sm leading-relaxed text-muted md:text-base">{step}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>
      )}

      <JeeInterfaceDemo />

      <section aria-labelledby="development-title" className="grid gap-7 border-y border-white/[0.08] py-10 md:grid-cols-12 md:gap-10 md:py-16">
        <div className="md:col-span-4">
          <p data-label className="mono-label text-silver">Development / verified details</p>
          <Split as="h2" by="word" id="development-title" text="Under the hood" className="display mt-4 block text-3xl text-text md:text-5xl" />
        </div>
        <div className="md:col-span-7 md:col-start-6">
          <h3 className="mono-label text-muted">Built with</h3>
          <ul data-reveal-stagger className="mt-4 flex flex-wrap gap-3 border-b border-white/[0.08] pb-6">
            {project.stack.map((item) => (
              <li key={item} data-reveal-item className="border border-white/[0.1] bg-white/[0.025] px-4 py-2 text-base text-text">
                {item}
              </li>
            ))}
          </ul>

          {project.integrations && (
            <>
              <h3 className="mono-label mt-7 text-muted">Integrations in source</h3>
              <ul data-reveal-stagger className="mt-3 divide-y divide-white/[0.08] border-t border-white/[0.08]">
                {project.integrations.map((item) => (
                  <li key={item.title} data-reveal-item className="grid gap-2 py-4 sm:grid-cols-[9rem_1fr] sm:gap-5">
                    <span className="text-sm text-text">{item.title}</span>
                    <span className="text-sm leading-relaxed text-muted">{item.detail}</span>
                  </li>
                ))}
              </ul>
            </>
          )}

          {project.developmentNote && (
            <aside data-blur-in className="mt-7 border-l border-white/25 pl-4 text-sm leading-relaxed text-muted">
              {project.developmentNote}
            </aside>
          )}
        </div>
      </section>

      {project.faq && (
        <section aria-labelledby="faq-title" className="py-12 md:py-20">
          <div className="grid gap-7 md:grid-cols-12 md:gap-10">
            <div className="md:col-span-4">
              <p data-label className="mono-label text-silver">Help / verified from source</p>
              <Split as="h2" by="word" id="faq-title" text="Questions" className="display mt-4 block text-3xl text-text md:text-5xl" />
            </div>
            <div data-reveal-stagger className="md:col-span-7 md:col-start-6">
              {project.faq.map((item, index) => (
                <details key={item.question} data-reveal-item className="group border-t border-white/[0.08] py-5">
                  <summary className="flex cursor-pointer list-none items-start justify-between gap-5 text-base text-text marker:hidden focus-visible:outline focus-visible:outline-1 focus-visible:outline-white/80 focus-visible:outline-offset-4 md:text-lg">
                    <span><span className="mono-label mr-4 text-dim">{String(index + 1).padStart(2, '0')}</span>{item.question}</span>
                    <span className="faq-mark mt-1 text-silver transition-transform group-open:rotate-45" aria-hidden="true">+</span>
                  </summary>
                  <p className="mt-4 max-w-2xl pl-0 text-sm leading-relaxed text-muted sm:pl-12 md:text-base">{item.answer}</p>
                </details>
              ))}
              <div className="h-px bg-white/[0.08]" />
            </div>
          </div>
        </section>
      )}

      <section aria-labelledby="about-project-title" className="case-about chrome-panel relative overflow-hidden p-8 md:p-12">
        <div className="case-hero__glow" aria-hidden="true" />
        <div className="relative z-10 grid gap-6 md:grid-cols-12 md:gap-10">
          <div className="md:col-span-5">
            <p data-label className="mono-label text-silver">About the project</p>
            <Split as="h2" by="word" id="about-project-title" text="Built around my own preparation." className="display mt-4 block text-3xl text-text md:text-4xl" />
          </div>
          <div className="md:col-span-6 md:col-start-7">
            <p data-blur-in className="text-base leading-relaxed text-muted md:text-lg">
              JEE Tracker began as a personal study tool. The current repository has grown to bring study sessions, syllabus work, tests, practice, and review into one place, grounded in how I prepare.
            </p>
            {project.repo && (
              <a href={project.repo} target="_blank" rel="noreferrer" className="chrome-btn-secondary mono-label mt-7 inline-flex items-center gap-3 px-5 py-4">
                Open the repository <ArrowUpRight className="size-4" aria-hidden="true" />
              </a>
            )}
          </div>
        </div>
      </section>

      <footer className="mt-12 flex flex-wrap items-center justify-between gap-5 border-t border-white/[0.08] pt-6">
        <Link href="/#projects" className="mono-label inline-flex items-center gap-2 text-muted transition-colors hover:text-text">
          <ArrowLeft className="size-3" aria-hidden="true" /> Back to selected work
        </Link>
        {project.repo && (
          <a href={project.repo} target="_blank" rel="noreferrer" className="mono-label inline-flex items-center gap-2 text-muted transition-colors hover:text-text">
            GitHub repository <ArrowUpRight className="size-3" aria-hidden="true" />
          </a>
        )}
      </footer>
    </main>
  )
}
