import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { Split } from '@/components/split'
import { projects } from '@/lib/projects'

const sourceModules = [
  'Study Clock',
  'Syllabus',
  'QCT Links',
  'Tests',
  'Practice',
  'To-Do',
  'Backlog',
  'Mistake Log',
  'Stats',
  'Sleep',
  'AI Insights',
  'Myno AI',
]

function ArchitectureDiagram() {
  return (
    <svg
      viewBox="0 0 640 240"
      className="h-auto w-full"
      role="img"
      aria-label="JEE Tracker source architecture connecting study inputs to a single-page core with optional Supabase, Quizrr, and Gemini Myno AI integrations"
      fill="none"
    >
      {/* Subtle internal grid lines */}
      <g stroke="#1A1A1A" strokeWidth="1">
        <line x1="0" y1="60" x2="640" y2="60" strokeDasharray="3 6" />
        <line x1="0" y1="120" x2="640" y2="120" strokeDasharray="3 6" />
        <line x1="0" y1="180" x2="640" y2="180" strokeDasharray="3 6" />
      </g>

      {/* Connector lines */}
      <g stroke="#444444" strokeWidth="1">
        <path d="M174 52 H214 V120 H238" />
        <path d="M174 120 H238" />
        <path d="M174 188 H214 V120 H238" />
        <path d="M402 120 H426 V52 H466" />
        <path d="M402 120 H466" />
        <path d="M402 120 H426 V188 H466" />
      </g>

      {/* Junction dots */}
      <g fill="#F5F5F5">
        <circle cx="238" cy="120" r="2.5" />
        <circle cx="402" cy="120" r="2.5" />
      </g>

      {/* Left Column: Inputs */}
      {[
        { y: 26, title: 'SESSIONS & CLOCK', sub: 'Subject timers' },
        { y: 94, title: 'SYLLABUS & TESTS', sub: 'Chapters · QCTs' },
        { y: 162, title: 'REVIEW & LOGS', sub: 'Practice · Mistakes' },
      ].map((box) => (
        <g key={box.title}>
          <rect x="16" y={box.y} width="158" height="52" fill="#0B0B0B" stroke="#2C2C2C" />
          <text x="30" y={box.y + 22} fill="#F5F5F5" fontSize="9.5" fontFamily="var(--font-mono)" letterSpacing="0.12em">
            {box.title}
          </text>
          <text x="30" y={box.y + 39} fill="#828282" fontSize="9" fontFamily="var(--font-mono)">
            {box.sub}
          </text>
        </g>
      ))}

      {/* Center: Single-Page Core */}
      <rect x="238" y="42" width="164" height="156" fill="#111111" stroke="#F5F5F5" strokeWidth="1" />
      <rect x="238" y="42" width="164" height="24" fill="#F5F5F5" />
      <text x="320" y="57.5" textAnchor="middle" fill="#050505" fontSize="9" fontFamily="var(--font-mono)" fontWeight="500" letterSpacing="0.14em">
        INDEX.HTML CORE
      </text>
      <text x="320" y="96" textAnchor="middle" fill="#F5F5F5" fontSize="11" fontFamily="var(--font-display)" fontWeight="600">
        Single-Page App
      </text>
      <text x="320" y="116" textAnchor="middle" fill="#929292" fontSize="9" fontFamily="var(--font-mono)">
        HTML · CSS · JS
      </text>
      <line x1="262" y1="134" x2="378" y2="134" stroke="#2C2C2C" />
      <text x="320" y="155" textAnchor="middle" fill="#D4D4D4" fontSize="8.5" fontFamily="var(--font-mono)" letterSpacing="0.1em">
        LOCAL RECOVERY COPY
      </text>
      <text x="320" y="173" textAnchor="middle" fill="#777777" fontSize="8.5" fontFamily="var(--font-mono)" letterSpacing="0.1em">
        JSON EXPORT / IMPORT
      </text>

      {/* Right Column: Integrations in Source */}
      {[
        { y: 26, title: 'SUPABASE', sub: 'Auth & account sync' },
        { y: 94, title: 'QUIZRR', sub: 'External QCT links' },
        { y: 162, title: 'GEMINI / MYNO AI', sub: 'Optional API key' },
      ].map((box) => (
        <g key={box.title}>
          <rect x="466" y={box.y} width="158" height="52" fill="#0B0B0B" stroke="#2C2C2C" strokeDasharray={box.title.includes('MYNO') ? '4 3' : undefined} />
          <text x="480" y={box.y + 22} fill="#F5F5F5" fontSize="9.5" fontFamily="var(--font-mono)" letterSpacing="0.12em">
            {box.title}
          </text>
          <text x="480" y={box.y + 39} fill="#828282" fontSize="9" fontFamily="var(--font-mono)">
            {box.sub}
          </text>
        </g>
      ))}
    </svg>
  )
}

export function Projects() {
  const jee = projects[0]

  return (
    <section
      id="work"
      aria-labelledby="work-heading"
      className="section-pad section-divider scroll-mt-16 bg-bg"
    >
      <div className="page-shell">
        {/* Dramatic broadsheet masthead */}
        <div className="grid gap-6 md:grid-cols-12 md:items-end">
          <div className="md:col-span-9">
            <p data-label className="mono-meta text-muted">01 / Selected work — Flagship project</p>
            <div className="mt-4 flex flex-wrap items-baseline gap-x-6 gap-y-2">
              <span
                className="outline-num font-display text-[clamp(3.6rem,9.5vw,7.5rem)] font-semibold leading-[0.82] tracking-[-0.06em]"
                aria-hidden="true"
              >
                {jee.code}
              </span>
              <Split
                as="h2"
                by="word"
                id="work-heading"
                text={jee.name.toUpperCase()}
                className="display block text-[clamp(2.8rem,7.2vw,6.4rem)] font-semibold leading-[0.88] tracking-[-0.05em] text-text"
              />
            </div>
          </div>

          <div data-fade className="flex flex-col items-start gap-2 md:col-span-3 md:items-end">
            <span className="inline-flex items-center gap-2 border border-line-strong bg-surface px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-text">
              <span className="size-1.5 bg-text" aria-hidden="true" />
              {jee.status}
            </span>
            <span className="mono-meta text-dim">Confirmed personal build</span>
          </div>
        </div>

        {/* Full-width technical spec ribbon */}
        <dl
          data-reveal-stagger
          className="mt-10 grid grid-cols-2 border-y border-border sm:grid-cols-4"
        >
          {[
            ['Stack', jee.stack.join(' · ')],
            ['Architecture', 'Single-page web app'],
            ['Purpose', 'Personal preparation'],
            ['Repository', 'letharshcode/jee'],
          ].map(([k, v], i) => (
            <div
              key={k}
              data-reveal-item
              className={`py-4 pr-4 ${
                i > 0 ? 'sm:border-l sm:border-border sm:pl-5' : ''
              } ${i >= 2 ? 'border-t border-border sm:border-t-0' : ''}`}
            >
              <dt className="mono-meta text-dim">{k}</dt>
              <dd className="mt-1 font-mono text-xs text-silver">{v}</dd>
            </div>
          ))}
        </dl>

        {/* Full-width art-directed software engineering blueprint showcase */}
        <article
          data-mask
          className="corner-ticks work-blueprint mt-8 border border-line-strong"
        >
          {/* Blueprint window chrome */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border bg-surface px-4 py-3 sm:px-6">
            <div className="flex items-center gap-3">
              <span className="flex gap-1.5" aria-hidden="true">
                <i className="size-2 border border-line-strong bg-bg" />
                <i className="size-2 border border-line-strong bg-bg" />
                <i className="size-2 border border-line-strong bg-bg" />
              </span>
              <span className="mono-meta text-silver">letharshcode/jee — index.html</span>
            </div>
            <div className="flex items-center gap-4">
              <span className="mono-meta hidden text-dim sm:inline">ARCH // 12 MODULES</span>
              <span className="mono-meta text-muted">No live stats</span>
            </div>
          </div>

          {/* Asymmetric 3-pane blueprint body */}
          <div
            data-cursor="view"
            data-cursor-label="Case study"
            className="relative grid lg:grid-cols-12"
          >
            <Link
              href={`/projects/${jee.slug}/`}
              aria-label={`Open the ${jee.name} case study`}
              className="absolute inset-0 z-10 focus-visible:outline-offset-[-4px]"
            />

            {/* Left rail: study areas + module roster */}
            <div className="border-b border-border p-5 sm:p-6 lg:col-span-3 lg:border-b-0 lg:border-r">
              <p className="mono-meta text-dim">Study areas</p>
              <ul className="mt-3 divide-y divide-border border-y border-border font-mono text-[11px] text-silver">
                {[
                  ['01', 'JEE'],
                  ['02', 'II PUC'],
                  ['03', 'Overall'],
                ].map(([n, label]) => (
                  <li key={label} className="flex items-center justify-between py-2">
                    <span>{label}</span>
                    <span className="text-dim">{n}</span>
                  </li>
                ))}
              </ul>

              <p className="mono-meta mt-6 text-dim">Modules in source</p>
              <ul className="mt-3 grid grid-cols-2 gap-1.5 font-mono text-[10px] uppercase tracking-[0.08em] text-muted">
                {sourceModules.map((mod) => (
                  <li
                    key={mod}
                    className={`truncate border px-2 py-1.5 ${
                      mod === 'Myno AI'
                        ? 'border-line-strong bg-surface text-text'
                        : 'border-border bg-bg'
                    }`}
                  >
                    {mod}
                  </li>
                ))}
              </ul>
            </div>

            {/* Centerpiece: SVG source architecture diagram */}
            <div className="flex flex-col justify-between border-b border-border bg-bg/60 p-5 sm:p-8 lg:col-span-6 lg:border-b-0 lg:border-r">
              <div className="mb-4 flex items-center justify-between">
                <span className="mono-meta text-silver">System architecture</span>
                <span className="mono-meta text-dim">Verified from source</span>
              </div>

              <ArchitectureDiagram />

              <p className="mono-meta mt-5 text-dim">
                Sign-in, cloud sync, and Gemini connections exist in source code; not live-tested here.
              </p>
            </div>

            {/* Right rail: paused state + honest notes */}
            <div className="flex flex-col justify-between gap-6 p-5 sm:p-6 lg:col-span-3">
              <div className="space-y-5">
                <div className="border border-border bg-bg p-4">
                  <div className="flex items-center justify-between">
                    <span className="mono-meta text-dim">Study clock</span>
                    <span className="mono-meta text-muted">Paused</span>
                  </div>
                  <p className="mt-3 font-mono text-2xl font-medium tracking-tight text-text">
                    00:00:00
                  </p>
                  <div className="mt-3 h-px w-full bg-border" />
                </div>

                <div>
                  <p className="mono-meta text-dim">Integrations in source</p>
                  <ul className="mt-2.5 space-y-2 text-xs text-silver">
                    {jee.integrations?.map((item) => (
                      <li key={item.title} className="flex items-baseline justify-between gap-2 border-b border-border/70 pb-1.5">
                        <span>{item.title}</span>
                        <span className="mono-meta text-dim">Source</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="border-t border-border pt-4">
                <p className="mono-meta text-dim">Source label</p>
                <p className="mt-1.5 text-xs leading-relaxed text-muted">
                  App source retains &ldquo;JEE 2027&rdquo;; no live deployment URL listed.
                </p>
              </div>
            </div>
          </div>

          {/* Editorial footer action bar */}
          <div className="grid gap-6 border-t border-border bg-surface p-6 sm:p-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <p className="text-base leading-relaxed text-silver sm:text-lg">
                {jee.desc} Organizes timed focus sessions, syllabus &amp; QCT tracking, test planning, practice logs, mistakes, sleep records, and optional Gemini AI tools in one personal workspace.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 lg:col-span-5 lg:justify-end">
              <Link href={`/projects/${jee.slug}/`} className="btn-primary flex-1 sm:flex-none">
                <span>Read case study</span>
                <ArrowUpRight className="size-3.5" aria-hidden="true" />
              </Link>
              {jee.repo && (
                <a
                  href={jee.repo}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-secondary flex-1 sm:flex-none"
                >
                  <span>GitHub</span>
                  <ArrowUpRight className="size-3.5" aria-hidden="true" />
                </a>
              )}
            </div>
          </div>
        </article>
      </div>
    </section>
  )
}
