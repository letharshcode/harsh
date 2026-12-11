import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowLeft, ArrowUpRight } from 'lucide-react'
import { getProject, projects } from '@/lib/projects'
import { Split } from '@/components/split'

export const dynamicParams = false

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const p = getProject((await params).slug)
  return p ? { title: `${p.name} | Shriharsh Akka`, description: p.desc } : {}
}

function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="relative grid gap-3 py-8 md:grid-cols-[12rem_1fr] md:gap-8">
      <span data-line className="absolute inset-x-0 top-0 h-px bg-border" />
      <h2 className="mono-label text-muted">{title}</h2>
      <div data-fade className="max-w-xl text-lg leading-relaxed">{children}</div>
    </div>
  )
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const p = getProject((await params).slug)
  if (!p) notFound()
  const next = projects[(projects.indexOf(p) + 1) % projects.length]

  return (
    <main className="mx-auto max-w-6xl px-5 pb-32 pt-32 md:px-10">
      <Link href="/#projects" className="mono-label inline-flex items-center gap-2 text-muted hover:text-text">
        <ArrowLeft className="size-3" aria-hidden="true" /> Projects
      </Link>

      <header className="mt-12">
        <p data-in className="mono-label text-muted">{p.code} / {p.status}</p>
        <Split as="h1" hero text={p.name} className="display mt-4 block text-[clamp(2.2rem,8vw,8rem)]" />
        <p data-in className="mt-8 max-w-xl text-lg leading-relaxed text-muted">{p.desc}</p>
        <div data-in className="mt-8 flex flex-wrap gap-3">
          {p.live && (
            <a href={p.live} target="_blank" rel="noreferrer" className="mono-label inline-flex items-center gap-2 bg-text px-6 py-4 text-bg">
              Live site <ArrowUpRight className="size-3" aria-hidden="true" />
            </a>
          )}
          {p.repo && (
            <a href={p.repo} target="_blank" rel="noreferrer" className="mono-label inline-flex items-center gap-2 border border-border px-6 py-4 transition-colors hover:border-text">
              Source <ArrowUpRight className="size-3" aria-hidden="true" />
            </a>
          )}
        </div>
      </header>

      <div className="mt-20">
        {p.problem && <Block title="Problem">{p.problem}</Block>}
        {p.contribution && <Block title="My contribution">{p.contribution}</Block>}
        {p.stack.length > 0 && (
          <Block title="Stack">
            <ul className="mono-label flex flex-wrap gap-2">
              {p.stack.map((s) => (
                <li key={s} className="border border-border px-3 py-1">{s}</li>
              ))}
            </ul>
          </Block>
        )}
        {p.details.length > 0 && (
          <Block title="Implementation">
            <ul className="list-disc space-y-2 pl-4">{p.details.map((d) => <li key={d}>{d}</li>)}</ul>
          </Block>
        )}
        {p.lessons.length > 0 && (
          <Block title="Lessons">
            <ul className="list-disc space-y-2 pl-4">{p.lessons.map((d) => <li key={d}>{d}</li>)}</ul>
          </Block>
        )}
      </div>

      <Link href={`/projects/${next.slug}/`} className="row-fill mt-24 flex items-baseline justify-between gap-4 border-y border-border px-2 py-10 md:px-4">
        <span className="mono-label row-muted text-muted">Next project</span>
        <span className="display text-[clamp(1.6rem,5vw,4.6rem)]">{next.name}</span>
      </Link>
    </main>
  )
}
