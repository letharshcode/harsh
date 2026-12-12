'use client'

import { useEffect, useRef, useState, type KeyboardEvent, type ReactNode } from 'react'
import {
  BookOpen,
  ChartNoAxesCombined,
  Check,
  ClipboardList,
  Clock3,
  Flag,
  LayoutDashboard,
  Lightbulb,
  ListChecks,
  Moon,
  Target,
  Layers3,
} from 'lucide-react'
import { Split } from '@/components/split'

const modules = [
  { id: 'today', label: 'Today', Icon: LayoutDashboard },
  { id: 'clock', label: 'Study clock', Icon: Clock3 },
  { id: 'syllabus', label: 'Syllabus', Icon: BookOpen },
  { id: 'tests', label: 'Tests', Icon: ClipboardList },
  { id: 'practice', label: 'Practice', Icon: Target },
  { id: 'todo', label: 'To Do', Icon: ListChecks },
  { id: 'backlog', label: 'Backlog', Icon: Layers3 },
  { id: 'stats', label: 'Stats', Icon: ChartNoAxesCombined },
  { id: 'sleep', label: 'Sleep', Icon: Moon },
  { id: 'insights', label: 'Insights', Icon: Lightbulb },
  { id: 'mistakes', label: 'Mistakes', Icon: Flag },
  { id: 'compare', label: 'Compare', Icon: ChartNoAxesCombined },
] as const

type ModuleId = (typeof modules)[number]['id']

function Surface({ title, meta, children, className = '' }: { title: string; meta?: string; children: ReactNode; className?: string }) {
  return (
    <section className={`jee-demo-surface min-w-0 border border-white/[0.08] bg-white/[0.02] p-4 md:p-5 ${className}`}>
      <div className="mb-4 flex flex-wrap items-baseline justify-between gap-2 border-b border-white/[0.07] pb-3">
        <h4 className="text-sm font-medium text-text">{title}</h4>
        {meta && <span className="mono-label text-dim">{meta}</span>}
      </div>
      {children}
    </section>
  )
}

function EmptyTrack({ label }: { label: string }) {
  return (
    <div className="flex items-center justify-between gap-3 border-b border-white/[0.06] py-3 last:border-0">
      <span className="text-sm text-silver/80">{label}</span>
      <span className="mono-label text-dim">—</span>
    </div>
  )
}

function Screen({ module }: { module: ModuleId }) {
  if (module === 'clock') {
    return (
      <div className="grid gap-4 lg:grid-cols-[1.2fr_.8fr]">
        <Surface title="Study clock" meta="ILLUSTRATIVE PAUSED STATE" className="flex min-h-64 flex-col justify-between">
          <div className="py-4 text-center">
            <p className="mono-label text-silver">Focus session</p>
            <p className="jee-timer chrome-text mt-4 tabular-nums text-4xl font-medium tracking-tight sm:text-5xl">00:00:00</p>
            <p className="mt-3 text-xs text-muted">Preview state · no account data</p>
          </div>
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.07] pt-4">
            <span className="text-sm text-muted">Subject <b className="ml-2 font-medium text-text">Physics</b></span>
            <span className="border border-white/20 bg-white/[0.05] px-3 py-2 text-xs text-silver">Session controls in app</span>
          </div>
        </Surface>
        <Surface title="Session details" meta="TRACKED BY SUBJECT">
          <EmptyTrack label="Daily goal" />
          <EmptyTrack label="Study duration" />
          <EmptyTrack label="Streak" />
          <p className="mt-4 text-xs leading-relaxed text-dim">The actual clock can log focused time into the selected subject.</p>
        </Surface>
      </div>
    )
  }

  if (module === 'syllabus') {
    const rows = [
      { subject: 'Physics', chapter: 'Electrostatics', qct: '6 QCTs' },
      { subject: 'Chemistry', chapter: 'Chemical Bonding', qct: '5 QCTs' },
      { subject: 'Mathematics', chapter: 'Definite Integration', qct: '5 QCTs' },
    ]
    return (
      <Surface title="Syllabus tracker" meta="CHAPTER VIEW">
        <div className="mb-3 hidden grid-cols-[minmax(0,1fr)_repeat(4,4.2rem)] gap-2 px-1 md:grid">
          <span className="mono-label text-dim">Chapter</span>
          {['Theory', 'Analysis', 'PYQs', 'Revision'].map((step) => <span key={step} className="mono-label text-center text-dim">{step}</span>)}
        </div>
        <div className="divide-y divide-white/[0.06]">
          {rows.map((row) => (
            <div key={row.chapter} className="grid gap-2 py-4 md:grid-cols-[minmax(0,1fr)_repeat(4,4.2rem)] md:items-center md:gap-2">
              <div className="min-w-0">
                <p className="mono-label text-silver">{row.subject}</p>
                <p className="mt-1 truncate text-sm text-text">{row.chapter}</p>
                <p className="mt-1 text-xs text-dim">{row.qct} · QCT counts from syllabus data</p>
              </div>
              {['Theory', 'Analysis', 'PYQs', 'Revision'].map((step) => (
                <div key={step} className="hidden justify-center md:flex" aria-hidden="true">
                  <span className="size-4 rounded-full border border-white/20" />
                </div>
              ))}
            </div>
          ))}
        </div>
        <p className="mt-3 text-xs leading-relaxed text-dim">Unmarked circles are a visual example only. No chapter progress is loaded.</p>
      </Surface>
    )
  }

  if (module === 'tests') {
    const tests = [
      ['QPT', 'JEE Main · part test'],
      ['QFT', 'JEE Main · full test'],
      ['QAPT', 'JEE Advanced · part test'],
      ['QAFT', 'JEE Advanced · full test'],
    ]
    return (
      <Surface title="Test planner" meta="JEE MAIN + ADVANCED">
        <div className="grid gap-3 sm:grid-cols-2">
          {tests.map(([code, label], index) => (
            <div key={code} className="group border border-white/[0.08] bg-black/30 p-4 transition-colors hover:border-white/25">
              <div className="flex items-center justify-between gap-3">
                <span className="mono-label text-silver">{code}</span>
                <span className="mono-label text-dim">0{index + 1}</span>
              </div>
              <p className="mt-4 text-sm text-text">{label}</p>
              <p className="mt-2 text-xs text-dim">Schedule and result entry</p>
            </div>
          ))}
        </div>
        <p className="mt-4 text-xs text-dim">Score values are intentionally omitted from this preview.</p>
      </Surface>
    )
  }

  if (module === 'practice') {
    return (
      <div className="grid gap-4 lg:grid-cols-[.8fr_1.2fr]">
        <Surface title="Practice log" meta="SUBJECT + CHAPTER">
          <EmptyTrack label="Questions attempted" />
          <EmptyTrack label="Correct answers" />
          <EmptyTrack label="Accuracy" />
          <p className="mt-4 text-xs leading-relaxed text-dim">An empty example of the practice summary; no personal records are displayed.</p>
        </Surface>
        <Surface title="Practice entries" meta="RECENT ACTIVITY">
          <div className="grid grid-cols-[1fr_auto_auto] gap-3 border-b border-white/[0.07] pb-3">
            <span className="mono-label text-dim">Subject · chapter</span>
            <span className="mono-label text-dim">Done</span>
            <span className="mono-label text-dim">Accuracy</span>
          </div>
          <EmptyTrack label="Physics · chapter" />
          <EmptyTrack label="Chemistry · chapter" />
          <EmptyTrack label="Mathematics · chapter" />
        </Surface>
      </div>
    )
  }

  if (module === 'todo' || module === 'backlog') {
    const backlog = module === 'backlog'
    return (
      <div className="grid gap-4 lg:grid-cols-2">
        <Surface title={backlog ? 'Backlog' : 'To Do'} meta={backlog ? 'OPEN ITEMS' : 'PLANNED TASKS'}>
          <EmptyTrack label={backlog ? 'Unfinished chapter' : 'Task'} />
          <EmptyTrack label={backlog ? 'Practice to revisit' : 'Due date'} />
          <EmptyTrack label="Completion" />
          <div className="mt-4 border-t border-white/[0.07] pt-4">
            <span className="border border-white/15 px-3 py-2 text-xs text-muted">List controls in app</span>
          </div>
        </Surface>
        <Surface title={backlog ? 'Review order' : 'Day planner'} meta="ILLUSTRATIVE EMPTY VIEW">
          <div className="grid gap-2">
            {['Physics', 'Chemistry', 'Mathematics'].map((subject, index) => (
              <div key={subject} className="flex items-center gap-3 border-b border-white/[0.06] py-3 last:border-0">
                <span className="mono-label text-dim">0{index + 1}</span>
                <span className="text-sm text-silver">{subject}</span>
                <span className="ml-auto h-px w-1/4 bg-white/15" aria-hidden="true" />
              </div>
            ))}
          </div>
        </Surface>
      </div>
    )
  }

  if (module === 'stats') {
    return (
      <div className="grid gap-4 lg:grid-cols-[1.35fr_.65fr]">
        <Surface title="Study & practice" meta="RECENT 14 DAYS">
          <div className="flex h-36 items-end gap-2 border-b border-l border-white/15 px-3 pb-3 pt-5 sm:gap-3" aria-hidden="true">
            {[28, 45, 37, 63, 50, 77, 46, 58, 34, 69, 48, 82, 57, 72].map((height, index) => (
              <span key={index} className="jee-demo__bar min-w-1 flex-1 opacity-65" style={{ height: `${height}%` }} />
            ))}
          </div>
          <p className="mt-3 text-xs leading-relaxed text-dim">Illustrative chart treatment · values are not personal statistics.</p>
        </Surface>
        <Surface title="Subject breakdown" meta="BY SUBJECT">
          <EmptyTrack label="Physics" />
          <EmptyTrack label="Chemistry" />
          <EmptyTrack label="Mathematics" />
        </Surface>
      </div>
    )
  }

  if (module === 'sleep') {
    return (
      <div className="grid gap-4 lg:grid-cols-[.8fr_1.2fr]">
        <Surface title="Sleep log" meta="DAILY RECORD">
          <EmptyTrack label="Bed time" />
          <EmptyTrack label="Wake time" />
          <EmptyTrack label="Sleep goal" />
        </Surface>
        <Surface title="Sleep history" meta="RECENT 14 DAYS">
          <div className="flex h-32 items-end gap-2 border-b border-l border-white/15 px-3 pb-3 pt-5 sm:gap-3" aria-hidden="true">
            {[34, 54, 62, 42, 72, 48, 66, 38, 58, 74, 50, 63, 43, 69].map((height, index) => (
              <span key={index} className="min-w-1 flex-1 bg-white/30" style={{ height: `${height}%` }} />
            ))}
          </div>
          <p className="mt-3 text-xs leading-relaxed text-dim">Illustrative chart treatment · values are not personal statistics.</p>
        </Surface>
      </div>
    )
  }

  if (module === 'insights') {
    return (
      <div className="grid gap-4 lg:grid-cols-[1fr_.7fr]">
        <Surface title="AI Insights" meta="WEEKLY REPORT">
          <div className="border-l border-white/30 py-2 pl-4">
            <p className="text-sm leading-relaxed text-silver">Report sections in the source include a weekly change, streak, test trend, weak chapters, mistake patterns, and a seven-day plan.</p>
          </div>
          <p className="mt-4 text-xs leading-relaxed text-dim">Gemini API setup is required. This preview contains no generated report or student data.</p>
        </Surface>
        <Surface title="Harsh AI" meta="STUDY MENTOR">
          <p className="text-sm leading-relaxed text-silver/85">A separate question-and-answer interface is present in the source.</p>
          <div className="mt-5 border border-white/[0.08] bg-black/30 px-3 py-3 text-xs text-dim">Gemini setup required</div>
        </Surface>
      </div>
    )
  }

  if (module === 'mistakes') {
    return (
      <div className="grid gap-4 lg:grid-cols-[.8fr_1.2fr]">
        <Surface title="Log a mistake" meta="REVIEW FLOW">
          <EmptyTrack label="Subject & chapter" />
          <EmptyTrack label="Reason marks were lost" />
          <EmptyTrack label="Correction note" />
        </Surface>
        <Surface title="Mistake review" meta="OPEN / REVISED">
          <div className="flex gap-3 border-b border-white/[0.06] py-3 text-sm text-silver/85">
            <span className="grid size-6 shrink-0 place-items-center border border-white/15 text-muted"><Check className="size-3" aria-hidden="true" /></span>
            <span>Mark an entry revised, reopen it, or remove it.</span>
          </div>
          <p className="mt-4 text-xs leading-relaxed text-dim">The current source includes mistake notes and correction fields. No real mistakes are shown here.</p>
        </Surface>
      </div>
    )
  }

  if (module === 'compare') {
    return (
      <Surface title="Compare tests" meta="JEE MAIN + ADVANCED">
        <div className="grid gap-3 sm:grid-cols-2">
          {['JEE Main', 'JEE Advanced'].map((exam) => (
            <div key={exam} className="border border-white/[0.08] p-4">
              <p className="mono-label text-silver">{exam}</p>
              <EmptyTrack label="Test scores" />
              <EmptyTrack label="Subject breakdown" />
              <EmptyTrack label="Trend" />
            </div>
          ))}
        </div>
        <p className="mt-4 text-xs text-dim">Comparison layout only · no score data is connected.</p>
      </Surface>
    )
  }

  return (
    <div className="grid gap-4 sm:grid-cols-2">
      <Surface title="Study clock" meta="FOCUS">
        <EmptyTrack label="Study duration" />
        <EmptyTrack label="Daily goal" />
      </Surface>
      <Surface title="Coming up" meta="TEST PLAN">
        <EmptyTrack label="JEE Main" />
        <EmptyTrack label="JEE Advanced" />
      </Surface>
      <Surface title="Syllabus" meta="CHAPTERS">
        <EmptyTrack label="Theory · Analysis · PYQs · Revision" />
      </Surface>
      <Surface title="Practice" meta="QUESTIONS">
        <EmptyTrack label="Subject and chapter log" />
      </Surface>
    </div>
  )
}

export function JeeInterfaceDemo() {
  const [active, setActive] = useState<ModuleId>('today')
  const [verticalTabs, setVerticalTabs] = useState(false)
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([])
  const current = modules.findIndex((item) => item.id === active)

  useEffect(() => {
    const query = window.matchMedia('(min-width: 48rem)')
    const update = () => setVerticalTabs(query.matches)
    update()
    query.addEventListener('change', update)
    return () => query.removeEventListener('change', update)
  }, [])

  const select = (index: number) => {
    const next = (index + modules.length) % modules.length
    setActive(modules[next].id)
    tabRefs.current[next]?.focus()
    tabRefs.current[next]?.scrollIntoView({ block: 'nearest', inline: 'nearest' })
  }

  const onTabKey = (event: KeyboardEvent<HTMLButtonElement>) => {
    if (event.key === 'ArrowRight' || event.key === 'ArrowDown') {
      event.preventDefault()
      select(current + 1)
    } else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') {
      event.preventDefault()
      select(current - 1)
    } else if (event.key === 'Home') {
      event.preventDefault()
      select(0)
    } else if (event.key === 'End') {
      event.preventDefault()
      select(modules.length - 1)
    }
  }

  return (
    <section aria-labelledby="interface-demo-title" className="case-demo py-12 md:py-20">
      <div className="mb-7 grid gap-5 md:grid-cols-12 md:items-end md:gap-8">
        <div className="md:col-span-7">
          <p data-label className="mono-label text-silver">Interface / source-based reconstruction</p>
          <Split as="h2" by="word" id="interface-demo-title" text="Inside the tracker" className="display mt-3 block text-3xl text-text md:text-5xl" />
        </div>
        <p data-blur-in className="max-w-lg text-sm leading-relaxed text-muted md:col-span-4 md:col-start-9">
          Select any module to explore a responsive reconstruction of the tracker’s 12 views. Illustrative charts are labeled; no account or personal tracker data is connected.
        </p>
      </div>

      <div className="jee-demo chrome-panel overflow-hidden">
        <div className="flex min-h-12 items-center justify-between gap-4 border-b border-white/[0.08] bg-white/[0.02] px-4 py-3 md:px-5">
          <div className="flex min-w-0 items-center gap-3">
            <span className="flex gap-1.5" aria-hidden="true">
              <i className="size-2 rounded-full bg-white/25" />
              <i className="size-2 rounded-full bg-white/15" />
              <i className="size-2 rounded-full bg-white/10" />
            </span>
            <span className="mono-label truncate text-silver">JEE 2027 / Study Tracker</span>
          </div>
          <span className="mono-label shrink-0 text-muted">Illustrative preview</span>
        </div>

        <div className="md:grid md:min-h-[31rem] md:grid-cols-[12rem_minmax(0,1fr)]">
          <div
            role="tablist"
            aria-label="JEE Tracker modules"
            aria-orientation={verticalTabs ? 'vertical' : 'horizontal'}
            className="jee-demo__tablist flex gap-1 overflow-x-auto border-b border-white/[0.08] p-2 md:flex-col md:overflow-y-auto md:border-b-0 md:border-r md:p-3"
          >
            {modules.map(({ id, label, Icon }, index) => (
              <button
                key={id}
                ref={(element) => { tabRefs.current[index] = element }}
                id={`jee-demo-tab-${id}`}
                type="button"
                role="tab"
                aria-selected={active === id}
                aria-controls="jee-demo-panel"
                tabIndex={current === index ? 0 : -1}
                onClick={() => setActive(id)}
                onKeyDown={onTabKey}
                className={`flex min-h-10 shrink-0 items-center gap-2.5 px-3 text-left text-xs transition-colors md:w-full ${
                  active === id
                    ? 'border border-white/15 bg-white/[0.08] text-text shadow-[inset_0_1px_0_rgba(255,255,255,0.14)]'
                    : 'border border-transparent text-muted hover:bg-white/[0.03] hover:text-silver'
                }`}
              >
                <Icon className="size-3.5 shrink-0" aria-hidden="true" />
                <span>{label}</span>
              </button>
            ))}
          </div>

          <div className="min-w-0 p-3 sm:p-5 md:p-6 lg:p-8">
            <div className="mb-4 flex flex-wrap items-end justify-between gap-3 border-b border-white/[0.08] pb-4">
              <div>
                <p className="mono-label text-dim">JEE workspace</p>
                <h3 className="mt-1 text-xl font-medium text-text">{modules[current].label}</h3>
              </div>
              <span className="mono-label text-dim">NO LIVE USER DATA</span>
            </div>
            <div
              key={active}
              id="jee-demo-panel"
              role="tabpanel"
              aria-labelledby={`jee-demo-tab-${active}`}
              tabIndex={0}
              className="jee-demo__screen min-w-0 outline-none focus-visible:ring-1 focus-visible:ring-white/50"
            >
              <Screen module={active} />
            </div>
          </div>
        </div>
      </div>

      <p className="mono-label mt-4 text-dim">Module names and chapter labels follow the public repository source. This visual preview is not the live application.</p>
    </section>
  )
}
