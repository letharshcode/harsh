'use client'

import { useState } from 'react'
import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { Split } from '@/components/split'
import { labEntries } from '@/lib/data'

const FILTERS = [
  { id: 'ALL', label: 'All' },
  { id: 'Web development', label: 'Web' },
  { id: 'Software engineering', label: 'Software' },
  { id: 'Artificial intelligence', label: 'AI' },
  { id: 'Mathematics', label: 'Math' },
  { id: 'Interactive experiences', label: 'Interactive' },
  { id: 'Technical experiments', label: 'Experiments' },
] as const

const SPAN_MAP: Record<string, string> = {
  'L—01': 'lg:col-span-7',
  'L—02': 'lg:col-span-5',
  'L—03': 'lg:col-span-6',
  'L—04': 'lg:col-span-6',
  'L—05': 'lg:col-span-8',
  'L—06': 'lg:col-span-4',
}

function LabGraphic({ code }: { code: string }) {
  if (code === 'L—01') {
    return (
      <div className="mt-5 flex items-center justify-between gap-4 border border-border bg-bg px-4 py-3 font-mono text-[10px] text-silver">
        <span className="truncate">
          <span className="text-dim">&gt;</span> next.js / react / typescript / tailwind
        </span>
        <span className="hidden shrink-0 text-dim sm:inline">APP ROUTER</span>
      </div>
    )
  }

  if (code === 'L—02') {
    return (
      <div
        className="mt-5 flex items-center justify-between gap-2 border border-border bg-bg px-3.5 py-3 font-mono text-[10px] uppercase tracking-[0.1em] text-silver"
        aria-hidden="true"
      >
        <span>Local</span>
        <span className="h-px flex-1 bg-line-strong" />
        <span className="border border-line-strong px-1.5 py-0.5 text-text">Recovery</span>
        <span className="h-px flex-1 bg-line-strong" />
        <span>Supabase</span>
      </div>
    )
  }

  if (code === 'L—03') {
    return (
      <div
        className="mt-5 grid grid-cols-[1fr_auto_1fr_auto_1fr] items-center gap-2 border border-border bg-bg px-3.5 py-3 text-center font-mono text-[9.5px] uppercase tracking-[0.1em] text-muted"
        aria-hidden="true"
      >
        <span className="border border-border py-1 text-silver">Summary</span>
        <span className="text-dim">→</span>
        <span className="border border-line-strong py-1 text-text">Gemini</span>
        <span className="text-dim">→</span>
        <span className="border border-border py-1 text-silver">Myno AI</span>
      </div>
    )
  }

  if (code === 'L—04') {
    return (
      <div className="mt-5 border border-border bg-bg p-3" aria-hidden="true">
        <svg viewBox="0 0 360 72" className="h-14 w-full" fill="none">
          <line x1="0" y1="54" x2="360" y2="54" stroke="#242424" />
          <line x1="40" y1="6" x2="40" y2="66" stroke="#242424" />
          <path
            d="M10 58 C 70 52, 110 12, 175 26 C 235 40, 280 8, 350 16"
            stroke="#929292"
            strokeWidth="1.25"
          />
          <circle cx="175" cy="26" r="3" fill="#F5F5F5" />
          <line x1="175" y1="26" x2="175" y2="54" stroke="#444444" strokeDasharray="3 3" />
          <text x="184" y="16" fill="#929292" fontSize="9" fontFamily="var(--font-mono)" letterSpacing="0.12em">
            dy/dx
          </text>
          <text x="296" y="66" fill="#5E5E5E" fontSize="8.5" fontFamily="var(--font-mono)" letterSpacing="0.12em">
            ∫ f(x) dx
          </text>
        </svg>
      </div>
    )
  }

  if (code === 'L—05') {
    return (
      <div className="mt-5 flex items-center gap-3 border border-border bg-bg px-4 py-3" aria-hidden="true">
        {[0, 1, 2, 3, 4].map((dot) => (
          <span key={dot} className="flex flex-1 items-center gap-3 last:flex-none">
            <span
              className={`size-2 ${dot === 2 ? 'bg-text' : 'border border-line-strong bg-bg'}`}
            />
            {dot < 4 && <span className="h-px flex-1 bg-border" />}
          </span>
        ))}
        <span className="ml-2 font-mono text-[9.5px] uppercase tracking-[0.14em] text-dim">
          MOTION / SVG
        </span>
      </div>
    )
  }

  return (
    <div className="mt-5 border border-dashed border-line-strong bg-bg px-4 py-3 font-mono text-[10px] uppercase tracking-[0.14em] text-dim">
      [ + ] Reserved for future builds
    </div>
  )
}

export function Lab() {
  const [filter, setFilter] = useState<string>('ALL')

  const filtered =
    filter === 'ALL'
      ? labEntries
      : labEntries.filter((entry) => entry.category === filter)

  return (
    <section
      id="lab"
      aria-labelledby="lab-heading"
      className="section-pad section-divider scroll-mt-16 bg-bg2"
    >
      <div className="page-shell">
        {/* Bold research-archive header */}
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p data-label className="mono-meta text-muted">02 / Experimental research archive</p>
            <div className="mt-3 flex flex-wrap items-baseline gap-x-5 gap-y-2">
              <Split
                as="h2"
                by="word"
                id="lab-heading"
                text="THE LAB"
                className="display block text-[clamp(2.8rem,7vw,6rem)] font-semibold leading-[0.88] tracking-[-0.05em] text-text"
              />
              <span className="outline-num font-mono text-lg tracking-wider" aria-hidden="true">
                [{String(labEntries.length).padStart(2, '0')}]
              </span>
            </div>
          </div>

          <div data-blur-in className="space-y-2 lg:col-span-5 lg:text-right">
            <p className="text-sm leading-relaxed text-muted sm:text-[15px]">
              Curiosity logged as structured notes and active explorations—kept strictly separate from completed work.
            </p>
            <p className="mono-meta text-dim">
              Expandable archive · No unbuilt prototypes claimed as done
            </p>
          </div>
        </div>

        {/* Filter bar + compact status key */}
        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-y border-border py-3">
          <div
            role="tablist"
            aria-label="Filter Lab categories"
            className="flex flex-wrap items-center gap-1"
          >
            {FILTERS.map((item) => {
              const selected = filter === item.id
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setFilter(item.id)}
                  className={`mono-meta px-3 py-1.5 transition-colors ${
                    selected
                      ? 'bg-text text-bg'
                      : 'text-muted hover:bg-surface hover:text-text'
                  }`}
                >
                  {item.label}
                </button>
              )
            })}
          </div>

          <div className="hidden items-center gap-4 xl:flex">
            <span className="inline-flex items-center gap-1.5 font-mono text-[9.5px] uppercase tracking-[0.14em] text-silver">
              <span className="size-1.5 bg-text" aria-hidden="true" />
              Active
            </span>
            <span className="inline-flex items-center gap-1.5 font-mono text-[9.5px] uppercase tracking-[0.14em] text-muted">
              <span className="size-1.5 border border-silver" aria-hidden="true" />
              Ongoing / Integrated
            </span>
            <span className="inline-flex items-center gap-1.5 font-mono text-[9.5px] uppercase tracking-[0.14em] text-dim">
              <span className="size-1.5 border border-dashed border-dim" aria-hidden="true" />
              Open
            </span>
          </div>
        </div>

        {/* Asymmetric editorial research archive grid */}
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-12">
          {filtered.map((entry) => {
            const isActive = entry.status === 'Active exploration'
            const isOpen = entry.status === 'Open notebook'
            const spanClass = filter === 'ALL' ? SPAN_MAP[entry.code] ?? 'lg:col-span-6' : 'lg:col-span-6'

            return (
              <article
                key={entry.code}
                className={`jee-demo__screen group flex flex-col justify-between p-6 transition-colors duration-200 sm:p-7 ${spanClass} ${
                  isOpen
                    ? 'border border-dashed border-line-strong bg-bg hover:border-muted'
                    : 'border border-border bg-surface hover:border-line-strong'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-3 border-b border-border pb-3.5">
                    <div className="flex items-center gap-3">
                      <span className="mono-meta text-silver">{entry.code}</span>
                      <span className="h-3 w-px bg-border" aria-hidden="true" />
                      <span className="mono-meta text-dim">{entry.category}</span>
                    </div>

                    <span
                      className={`inline-flex items-center gap-2 font-mono text-[9.5px] uppercase tracking-[0.12em] ${
                        isActive ? 'text-text' : isOpen ? 'text-dim' : 'text-muted'
                      }`}
                    >
                      <span
                        className={`size-1.5 ${
                          isActive
                            ? 'bg-text'
                            : isOpen
                              ? 'border border-dashed border-dim'
                              : 'border border-silver'
                        }`}
                        aria-hidden="true"
                      />
                      <span className="hidden sm:inline">{entry.status}</span>
                    </span>
                  </div>

                  <h3 className="display mt-5 text-[clamp(1.35rem,2.2vw,1.85rem)] text-text">
                    {entry.title}
                  </h3>
                  <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted sm:text-[15px]">
                    {entry.summary}
                  </p>

                  <LabGraphic code={entry.code} />
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-4">
                  <ul className="flex flex-wrap gap-1.5">
                    {entry.tags.map((tag) => (
                      <li
                        key={tag}
                        className="border border-border bg-bg2 px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.1em] text-silver/85"
                      >
                        {tag}
                      </li>
                    ))}
                  </ul>

                  {entry.href && entry.hrefLabel && (
                    <Link
                      href={entry.href}
                      className="mono-meta inline-flex items-center gap-1.5 text-text transition-opacity hover:opacity-75"
                    >
                      <span className="link-u">{entry.hrefLabel}</span>
                      <ArrowUpRight className="size-3" aria-hidden="true" />
                    </Link>
                  )}
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
