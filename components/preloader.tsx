'use client'

import { useCallback, useEffect, useRef, useState } from 'react'

type BootStage = 'start' | 'boot' | 'done'

type BootLine = {
  text: string
  tag?: string
  tone?: 'bright' | 'normal' | 'dim' | 'ok'
  delay: number
  typed?: boolean
  moduleIndex?: number
}

const BOOT_SEQUENCE: BootLine[] = [
  { text: 'SA SYSTEM BIOS v2.7', tone: 'bright', delay: 140 },
  { text: 'SHRIHARSH PERSONAL COMPUTING ENVIRONMENT', tone: 'dim', delay: 130 },
  { text: '', delay: 80 },
  { text: 'Initializing system environment...', tone: 'normal', delay: 160, typed: true },
  { text: 'Checking interface modules...', tone: 'normal', delay: 150, typed: true },
  { text: 'Loading visual components...', tone: 'normal', delay: 150, typed: true },
  { text: 'Preparing graphics engine...', tone: 'normal', delay: 160, typed: true },
  { text: 'Initializing animation system...', tone: 'normal', delay: 150, typed: true },
  { text: 'Mounting personal workspace...', tone: 'normal', delay: 160, typed: true },
  { text: 'Optimizing portfolio experience...', tone: 'normal', delay: 170, typed: true },
  { text: '', delay: 90 },
  { text: 'CORE INITIALIZED', tag: '[ OK ]', tone: 'ok', delay: 160, moduleIndex: 0 },
  { text: 'INTERFACE READY', tag: '[ OK ]', tone: 'ok', delay: 160, moduleIndex: 1 },
  { text: 'VISUAL SYSTEM ONLINE', tag: '[ OK ]', tone: 'ok', delay: 160, moduleIndex: 2 },
  { text: 'PORTFOLIO ENVIRONMENT READY', tag: '[ OK ]', tone: 'ok', delay: 200, moduleIndex: 3 },
  { text: '', delay: 100 },
  { text: 'SHRIHARSH OS', tone: 'bright', delay: 190 },
  { text: 'BOOT SEQUENCE COMPLETE.', tone: 'bright', delay: 460 },
]

const SYSTEM_PROFILE = [
  { label: 'USER', value: 'SHRIHARSH' },
  { label: 'LOCATION', value: 'BANGALORE' },
  { label: 'DISPLAY', value: 'MONOCHROME' },
  { label: 'ENVIRONMENT', value: 'PERSONAL WORKSPACE' },
  { label: 'STATUS', value: 'STANDBY' },
] as const

const MODULES = [
  { id: 'CORE', label: 'Core Environment' },
  { id: 'UI', label: 'Editorial Interface' },
  { id: 'GFX', label: 'Visual / SVG Layer' },
  { id: 'APP', label: 'Portfolio Workspace' },
] as const

const TOTAL_SEGMENTS = 14
const EXIT_DURATION = 560

export function Preloader() {
  const [stage, setStage] = useState<BootStage>('start')
  const [completedLines, setCompletedLines] = useState<BootLine[]>([])
  const [typingLine, setTypingLine] = useState<BootLine | null>(null)
  const [typedText, setTypedText] = useState('')
  const [modulesReady, setModulesReady] = useState<number>(-1)
  const [bootFinished, setBootFinished] = useState(false)
  const [isDone, setIsDone] = useState(false)

  const startButton = useRef<HTMLButtonElement>(null)
  const stageRef = useRef<BootStage>('start')
  const startedRef = useRef(false)
  const finishRef = useRef<() => void>(() => {})
  const failTimer = useRef<number | undefined>(undefined)

  stageRef.current = stage

  const start = useCallback(() => {
    // Strictly one-shot activation; ignore repeat clicks/keystrokes.
    if (startedRef.current || stageRef.current !== 'start') return
    startedRef.current = true

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced) {
      setCompletedLines(BOOT_SEQUENCE)
      setTypingLine(null)
      setTypedText('')
      setModulesReady(MODULES.length - 1)
      setBootFinished(true)
      setStage('boot')
      failTimer.current = window.setTimeout(() => finishRef.current(), 600)
      return
    }

    // Fail-open guard so an unexpected timer stall can never lock the site.
    failTimer.current = window.setTimeout(() => finishRef.current(), 12000)
    setCompletedLines([])
    setTypingLine(null)
    setTypedText('')
    setModulesReady(-1)
    setBootFinished(false)
    setStage('boot')
  }, [])

  useEffect(() => {
    const root = document.documentElement
    const panel = document.getElementById('entry-screen')
    if (!panel || root.dataset.saEntry !== 'intro') {
      setIsDone(true)
      return
    }

    const previousRootOverflow = root.style.overflow
    const inertSiblings = [...document.body.children]
      .filter((el): el is HTMLElement => el instanceof HTMLElement && el !== panel)
      .map((el) => ({ el, inert: el.inert }))

    root.style.overflow = 'hidden'
    inertSiblings.forEach(({ el }) => {
      el.inert = true
    })
    startButton.current?.focus({ preventScroll: true })

    let finished = false
    let exitTimer: number | undefined
    let readyTimer: number | undefined

    const unlock = () => {
      root.style.overflow = previousRootOverflow
      inertSiblings.forEach(({ el, inert }) => {
        el.inert = inert
      })
      window.requestAnimationFrame(() => {
        document.querySelector<HTMLElement>('header a[data-brand]')?.focus({ preventScroll: true })
      })
    }

    const completeEntry = () => {
      if (finished) return
      finished = true
      if (failTimer.current) window.clearTimeout(failTimer.current)
      setStage('done')
      try {
        window.sessionStorage.setItem('sa-entry-v2', 'entered')
      } catch {}
      root.dataset.saEntry = 'exiting'

      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      const dispatchReady = () => {
        window.__saReady = true
        window.dispatchEvent(new Event('sa:ready'))
        window.setTimeout(() => {
          if (!window.__saChoreo) root.classList.remove('anim')
        }, 4000)
      }

      if (reduced) {
        dispatchReady()
        root.dataset.saEntry = 'done'
        setIsDone(true)
        unlock()
        return
      }

      // Reveal the hero shortly after the CRT aperture begins opening.
      readyTimer = window.setTimeout(dispatchReady, 150)
      exitTimer = window.setTimeout(() => {
        root.dataset.saEntry = 'done'
        setIsDone(true)
        unlock()
      }, EXIT_DURATION)
    }

    finishRef.current = completeEntry

    const onKeyDown = (event: KeyboardEvent) => {
      // Never allow Escape to bypass the BIOS start screen or active boot sequence.
      if (event.key === 'Escape') {
        event.preventDefault()
        return
      }

      // Trap keyboard focus strictly inside the entry dialog.
      if (event.key !== 'Tab') return
      const focusables = [...panel.querySelectorAll<HTMLElement>('button:not([disabled])')].filter(
        (btn) => btn.getClientRects().length > 0,
      )
      if (!focusables.length) {
        event.preventDefault()
        return
      }
      const first = focusables[0]
      const last = focusables.at(-1)!
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }

    document.addEventListener('keydown', onKeyDown)
    window.__saEntryControllerReady = true
    if (window.__saEntryFallbackTimer) window.clearTimeout(window.__saEntryFallbackTimer)

    return () => {
      document.removeEventListener('keydown', onKeyDown)
      if (exitTimer) window.clearTimeout(exitTimer)
      if (readyTimer) window.clearTimeout(readyTimer)
      if (failTimer.current) window.clearTimeout(failTimer.current)
      unlock()
      if (!finished) finishRef.current = () => {}
    }
  }, [])

  // Progressive BIOS POST initialization with restrained typing on active lines.
  useEffect(() => {
    if (stage !== 'boot' || bootFinished) return

    let cancelled = false
    let timer: number | undefined
    let index = 0
    const done: BootLine[] = []

    const advanceLine = () => {
      if (cancelled) return
      if (index >= BOOT_SEQUENCE.length) {
        setTypingLine(null)
        setTypedText('')
        setBootFinished(true)
        timer = window.setTimeout(() => {
          finishRef.current()
        }, 420)
        return
      }

      const line = BOOT_SEQUENCE[index]
      index += 1

      if (!line.typed || !line.text) {
        done.push(line)
        setCompletedLines([...done])
        setTypingLine(null)
        setTypedText('')
        if (typeof line.moduleIndex === 'number') {
          setModulesReady(line.moduleIndex)
        }
        timer = window.setTimeout(advanceLine, line.delay)
        return
      }

      // Restrained fast character typing (3 chars per tick).
      let charPos = 0
      setTypingLine(line)
      setTypedText('')

      const typeTick = () => {
        if (cancelled) return
        charPos = Math.min(line.text.length, charPos + 3)
        setTypedText(line.text.slice(0, charPos))
        if (charPos < line.text.length) {
          timer = window.setTimeout(typeTick, 16)
          return
        }
        done.push(line)
        setCompletedLines([...done])
        setTypingLine(null)
        setTypedText('')
        if (typeof line.moduleIndex === 'number') {
          setModulesReady(line.moduleIndex)
        }
        timer = window.setTimeout(advanceLine, line.delay)
      }

      timer = window.setTimeout(typeTick, 24)
    }

    timer = window.setTimeout(advanceLine, 140)
    return () => {
      cancelled = true
      if (timer) window.clearTimeout(timer)
    }
  }, [stage, bootFinished])

  const progressedCount = completedLines.length + (typingLine ? 0.5 : 0)
  const filledSegments =
    stage === 'start'
      ? 0
      : bootFinished || stage === 'done'
        ? TOTAL_SEGMENTS
        : Math.max(1, Math.min(TOTAL_SEGMENTS, Math.round((progressedCount / BOOT_SEQUENCE.length) * TOTAL_SEGMENTS)))

  const activeStageLabel =
    stage === 'start'
      ? 'STANDBY — AWAITING START'
      : bootFinished
        ? 'BOOT SEQUENCE COMPLETE — OPENING PORTFOLIO'
        : typingLine?.text || completedLines.at(-1)?.text || 'INITIALIZING SYSTEM ENVIRONMENT...'

  const statusBadge =
    stage === 'start' ? 'STANDBY' : bootFinished ? 'READY' : 'BOOTING'

  return (
    <section
      id="entry-screen"
      role="dialog"
      aria-modal="true"
      aria-hidden={isDone || undefined}
      aria-labelledby="entry-title"
      aria-describedby="entry-description"
      className="entry-screen fixed inset-0 z-[120] min-h-screen flex-col justify-between overflow-y-auto px-4 py-5 font-mono text-text sm:px-8 sm:py-7 lg:px-12"
    >
      {/* Subtle CRT scanlines, vignette, grid & active scan sweep during boot */}
      <div className="entry-crt-scanlines pointer-events-none fixed inset-0" aria-hidden="true" />
      <div className="entry-crt-vignette pointer-events-none fixed inset-0" aria-hidden="true" />
      <div
        className="tech-grid pointer-events-none fixed inset-0 opacity-35 [mask-image:radial-gradient(ellipse_at_center,#000_25%,transparent_88%)]"
        aria-hidden="true"
      />
      {stage === 'boot' && !bootFinished && (
        <div className="entry-scan-sweep pointer-events-none fixed inset-x-0 top-0" aria-hidden="true" />
      )}

      {/* Top BIOS header */}
      <header className="relative z-10 flex flex-wrap items-center justify-between gap-3 border-b border-border pb-3 text-[11px] uppercase tracking-[0.16em]">
        <div className="flex items-center gap-3">
          <span className="inline-flex h-5 items-center border border-line-strong bg-surface px-1.5 text-[10px] font-medium text-text">
            SA
          </span>
          <span className="text-text">SA SYSTEM BIOS</span>
          <span className="hidden text-border sm:inline">/</span>
          <span className="hidden text-silver sm:inline">SHRIHARSH</span>
        </div>
        <div className="flex items-center gap-4">
          <span className="hidden text-dim sm:inline">v2.7 · 2027 · BANGALORE</span>
          <span className="inline-flex items-center gap-2 border border-border bg-bg2 px-2 py-0.5 text-[10px] text-text">
            <span
              className={`inline-block size-1.5 ${
                bootFinished
                  ? 'bg-text'
                  : stage === 'boot'
                    ? 'bg-silver entry-pulse-dot'
                    : 'bg-dim'
              }`}
              aria-hidden="true"
            />
            {statusBadge}
          </span>
        </div>
      </header>

      {/* Main desktop technical workspace (stacks cleanly on mobile) */}
      <div className="relative z-10 mx-auto my-auto grid w-full max-w-[74rem] gap-4 py-6 lg:grid-cols-[minmax(0,1.45fr)_minmax(19rem,0.85fr)] lg:gap-5">
        <h1 id="entry-title" className="sr-only">
          Shriharsh Akka — SA System BIOS v2.7
        </h1>
        <p id="entry-description" className="sr-only">
          Activate the Start button to initialize the visual boot sequence and automatically enter the portfolio.
        </p>

        {/* Left panel: ASCII logo + Stage 1 welcome / Stage 3 POST logs */}
        <div className="corner-ticks flex min-h-[22rem] flex-col border border-line-strong bg-bg2 sm:min-h-[26rem]">
          <div className="flex items-center justify-between gap-3 border-b border-border bg-surface px-4 py-2 text-[10px] uppercase tracking-[0.16em]">
            <span className="text-silver">
              {stage === 'start' ? 'SYSTEM // WELCOME' : 'POST // CONSOLE'}
            </span>
            <span className="text-dim">BIOS v2.7</span>
          </div>

          <div className="flex flex-1 flex-col justify-between p-4 sm:p-6">
            {/* Compact monochrome ASCII-inspired SA emblem */}
            <pre
              className="mb-5 overflow-x-auto border-b border-border pb-4 text-[10px] leading-[1.2] text-silver sm:text-[11px]"
              aria-hidden="true"
            >{`┌────────────────────────────────────────┐
│  ███████╗ █████╗   SA SYSTEM BIOS v2.7 │
│  ██╔════╝██╔══██╗  SHRIHARSH           │
│  ███████╗███████║  PERSONAL COMPUTING  │
│  ╚════██║██╔══██║  ENVIRONMENT · 2027  │
│  ███████║██║  ██║  BANGALORE · MONO    │
└────────────────────────────────────────┘`}</pre>

            {stage === 'start' ? (
              <div className="flex flex-1 flex-col justify-between gap-6">
                <div className="space-y-4">
                  <p className="text-[11px] uppercase tracking-[0.18em] text-dim">
                    SYSTEM PROFILE
                  </p>
                  <dl className="grid gap-1.5 text-xs sm:text-[13px]">
                    {SYSTEM_PROFILE.map((row) => (
                      <div key={row.label} className="grid grid-cols-[7.5rem_auto_1fr] items-baseline gap-2">
                        <dt className="text-dim">{row.label}</dt>
                        <span className="text-dim" aria-hidden="true">:</span>
                        <dd className={row.label === 'STATUS' ? 'text-text' : 'text-silver'}>
                          {row.value}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>

                <div className="space-y-4 border-t border-border/70 pt-5">
                  <p className="text-xs text-silver sm:text-[13px]">
                    <span className="text-dim">C:\SHRIHARSH&gt;</span> awaiting start signal
                    <span className="entry-cursor" aria-hidden="true" />
                  </p>

                  <div className="flex flex-wrap items-center gap-4">
                    <button
                      ref={startButton}
                      type="button"
                      onClick={start}
                      className="entry-action"
                      aria-label="Start SA System BIOS boot sequence"
                    >
                      <span>[ START ]</span>
                      <span aria-hidden="true" className="text-xs">↵</span>
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <div
                className="flex-1 space-y-1 text-xs leading-relaxed sm:text-[13px]"
                aria-live="polite"
              >
                {completedLines.map((line, idx) => (
                  <div key={idx} className="entry-boot-line flex items-baseline gap-2.5">
                    {line.text === '' ? (
                      <span className="h-2" aria-hidden="true" />
                    ) : (
                      <>
                        {line.tag && (
                          <span className="shrink-0 text-[11px] font-medium text-text">
                            {line.tag}
                          </span>
                        )}
                        <span
                          className={
                            line.tone === 'bright'
                              ? 'font-medium tracking-[0.06em] text-text'
                              : line.tone === 'ok'
                                ? 'text-text'
                                : line.tone === 'dim'
                                  ? 'text-dim'
                                  : 'text-silver'
                          }
                        >
                          {line.text}
                        </span>
                      </>
                    )}
                  </div>
                ))}

                {typingLine && (
                  <div className="flex items-baseline gap-2.5 text-silver">
                    <span>{typedText}</span>
                    <span className="entry-cursor" aria-hidden="true" />
                  </div>
                )}

                {!typingLine && !bootFinished && (
                  <div className="pt-1 text-xs text-silver">
                    <span className="entry-cursor" aria-hidden="true" />
                  </div>
                )}

                {bootFinished && (
                  <div className="pt-2 text-xs text-text">
                    <span className="text-dim">SA&gt;</span> launching workspace...
                    <span className="entry-cursor" aria-hidden="true" />
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Right panel: hardware-style diagnostic cards & module states */}
        <aside className="flex flex-col gap-4">
          {/* Technical geometric schematic card */}
          <div className="hidden border border-border bg-bg2 p-4 lg:block" aria-hidden="true">
            <div className="mb-3 flex items-center justify-between text-[10px] uppercase tracking-[0.16em]">
              <span className="text-silver">DISPLAY // CRT</span>
              <span className="text-dim">SIMULATION</span>
            </div>
            <div className="flex items-center justify-between gap-4 border border-border bg-bg px-4 py-3">
              <svg viewBox="0 0 120 72" className="h-14 w-24 shrink-0" fill="none">
                <rect x="2" y="2" width="116" height="68" stroke="#3A3A3A" strokeWidth="1" />
                <line x1="2" y1="36" x2="118" y2="36" stroke="#242424" strokeDasharray="3 4" />
                <line x1="60" y1="2" x2="60" y2="70" stroke="#242424" strokeDasharray="3 4" />
                <circle cx="60" cy="36" r="22" stroke="#5A5A5A" strokeWidth="1" />
                <ellipse cx="60" cy="36" rx="22" ry="8" stroke="#929292" strokeWidth="1" />
                <circle cx="60" cy="36" r="2.5" fill="#F5F5F5" />
              </svg>
              <div className="space-y-1 text-right text-[10px] uppercase tracking-[0.14em]">
                <p className="text-text">MONO · 60HZ</p>
                <p className="text-muted">SA-2027</p>
                <p className="text-dim">{statusBadge}</p>
              </div>
            </div>
          </div>

          {/* Hardware-style diagnostic card */}
          <div className="border border-border bg-bg2">
            <div className="flex items-center justify-between border-b border-border bg-surface px-4 py-2 text-[10px] uppercase tracking-[0.16em]">
              <span className="text-silver">SYSTEM INFO</span>
              <span className="text-dim">SIM</span>
            </div>
            <dl className="divide-y divide-border/70 px-4 py-1.5 text-[11px] uppercase tracking-[0.12em]">
              <div className="flex justify-between gap-3 py-2">
                <dt className="text-dim">HOST</dt>
                <dd className="text-silver">SHRIHARSH-WS</dd>
              </div>
              <div className="flex justify-between gap-3 py-2">
                <dt className="text-dim">BIOS</dt>
                <dd className="text-silver">SA v2.7</dd>
              </div>
              <div className="flex justify-between gap-3 py-2">
                <dt className="text-dim">YEAR</dt>
                <dd className="text-silver">2027</dd>
              </div>
              <div className="flex justify-between gap-3 py-2">
                <dt className="text-dim">LOCATION</dt>
                <dd className="text-silver">Bangalore</dd>
              </div>
            </dl>
          </div>

          {/* Module initialization status */}
          <div className="flex-1 border border-border bg-bg2">
            <div className="flex items-center justify-between border-b border-border bg-surface px-4 py-2 text-[10px] uppercase tracking-[0.16em]">
              <span className="text-silver">MODULES</span>
              <span className="text-dim">
                {Math.max(0, modulesReady + 1)}/{MODULES.length}
              </span>
            </div>
            <ul className="divide-y divide-border/70 px-4 py-1.5 text-[11px]">
              {MODULES.map((mod, idx) => {
                const online = idx <= modulesReady
                return (
                  <li key={mod.id} className="flex items-center justify-between gap-3 py-2.5">
                    <div className="min-w-0">
                      <span className="font-medium tracking-[0.12em] text-silver">{mod.id}</span>
                      <span className="ml-2 hidden text-dim sm:inline">{mod.label}</span>
                    </div>
                    <span
                      className={`shrink-0 tracking-[0.1em] ${
                        online ? 'text-text' : stage === 'boot' ? 'text-muted' : 'text-dim'
                      }`}
                    >
                      {online ? '[ OK ]' : stage === 'boot' ? '[....]' : '[WAIT]'}
                    </span>
                  </li>
                )
              })}
            </ul>
          </div>
        </aside>

        {/* Bottom panel: segmented progress indicator & current boot stage */}
        <div className="border border-border bg-bg2 p-4 lg:col-span-2">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-3 text-[10px] uppercase tracking-[0.15em]">
            <span className="text-silver">{activeStageLabel}</span>
            <span className="text-dim">
              {statusBadge} · {filledSegments}/{TOTAL_SEGMENTS} SEG
            </span>
          </div>

          <div
            className="grid grid-cols-14 gap-1 sm:gap-1.5"
            role="progressbar"
            aria-label="BIOS initialization progress"
            aria-valuemin={0}
            aria-valuemax={TOTAL_SEGMENTS}
            aria-valuenow={filledSegments}
          >
            {Array.from({ length: TOTAL_SEGMENTS }).map((_, i) => (
              <span
                key={i}
                className={`h-2.5 border transition-colors duration-150 ${
                  i < filledSegments
                    ? 'border-text bg-text'
                    : 'border-border bg-bg'
                }`}
                aria-hidden="true"
              />
            ))}
          </div>
        </div>
      </div>

      {/* Footer — clear instructions, zero skip controls */}
      <footer className="relative z-10 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-3 text-[10px] uppercase tracking-[0.15em] text-dim">
        <span>
          {stage === 'start'
            ? 'ACTIVATE [ START ] OR PRESS ENTER TO BOOT'
            : bootFinished
              ? 'ENTERING PORTFOLIO ENVIRONMENT'
              : 'BOOT IN PROGRESS — PLEASE WAIT'}
        </span>
        <span>VISUAL SIMULATION · SHRIHARSH OS 2027</span>
      </footer>
    </section>
  )
}
