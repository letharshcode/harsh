'use client'

import { useCallback, useEffect, useRef, useState } from 'react'

type EntryStage = 'start' | 'boot' | 'reduced-boot' | 'complete'

type TokenKind = 'comment' | 'kw' | 'type' | 'str' | 'num' | 'id' | 'prop' | 'op' | 'plain'
type CodeToken = { text: string; kind: TokenKind }

// Adapted directly from the portfolio's entry bootstrap & ready dispatch implementation.
const codeLines: string[] = [
  "// lib/entry-controller.ts",
  "const KEY = 'sa-entry-v2';",
  "",
  "export async function boot(root: HTMLElement) {",
  "  const author = 'Shriharsh Akka';",
  "  const handle = 'letharshcode';",
  "  const routes = ['/', '/projects/jee-tracker/'];",
  "",
  "  root.dataset.saEntry = 'booting';",
  "  await document.fonts?.ready;",
  "",
  "  sessionStorage.setItem(KEY, 'entered');",
  "  window.__saReady = true;",
  "  window.dispatchEvent(new Event('sa:ready'));",
  "",
  "  return { author, handle, routes, ok: true };",
  "}",
]

const totalChars = codeLines.reduce((sum, line) => sum + line.length, 0)
const exitDuration = 680

const KEYWORDS = new Set(['const', 'export', 'async', 'function', 'await', 'new', 'return', 'true'])
const TYPES = new Set(['HTMLElement', 'Event'])

function tokenizeLine(line: string): CodeToken[] {
  if (!line) return []
  if (line.trimStart().startsWith('//')) {
    return [{ text: line, kind: 'comment' }]
  }

  const tokens: CodeToken[] = []
  let i = 0

  while (i < line.length) {
    const ch = line[i]

    if (ch === "'" || ch === '"') {
      const quote = ch
      let end = i + 1
      while (end < line.length && line[end] !== quote) end += 1
      if (end < line.length) end += 1
      tokens.push({ text: line.slice(i, end), kind: 'str' })
      i = end
      continue
    }

    if (/\s/.test(ch)) {
      let end = i + 1
      while (end < line.length && /\s/.test(line[end])) end += 1
      tokens.push({ text: line.slice(i, end), kind: 'plain' })
      i = end
      continue
    }

    if (/[0-9]/.test(ch)) {
      let end = i + 1
      while (end < line.length && /[0-9]/.test(line[end])) end += 1
      tokens.push({ text: line.slice(i, end), kind: 'num' })
      i = end
      continue
    }

    if (/[A-Za-z_$]/.test(ch)) {
      let end = i + 1
      while (end < line.length && /[A-Za-z0-9_$]/.test(line[end])) end += 1
      const word = line.slice(i, end)
      const prev = tokens[tokens.length - 1]?.text
      let kind: TokenKind = 'id'
      if (KEYWORDS.has(word)) kind = 'kw'
      else if (TYPES.has(word)) kind = 'type'
      else if (prev === '.') kind = 'prop'
      tokens.push({ text: word, kind })
      i = end
      continue
    }

    tokens.push({ text: ch, kind: 'op' })
    i += 1
  }

  return tokens
}

function HighlightedLine({ text }: { text: string }) {
  const tokens = tokenizeLine(text)
  return (
    <>
      {tokens.map((token, idx) =>
        token.kind === 'plain' ? (
          <span key={idx}>{token.text}</span>
        ) : (
          <span key={idx} className={`syn-${token.kind}`}>
            {token.text}
          </span>
        ),
      )}
    </>
  )
}

export function Preloader() {
  const [stage, setStage] = useState<EntryStage>('start')
  const [completedLines, setCompletedLines] = useState<string[]>([])
  const [currentLine, setCurrentLine] = useState('')
  const [progress, setProgress] = useState(0)
  const [isDone, setIsDone] = useState(false)

  const startButton = useRef<HTMLButtonElement>(null)
  const bootFallback = useRef<number | undefined>(undefined)
  const finishRef = useRef<() => void>(() => {})
  const startRef = useRef<() => void>(() => {})
  const stageRef = useRef(stage)
  stageRef.current = stage

  const finish = useCallback(() => finishRef.current(), [])

  useEffect(() => {
    const root = document.documentElement
    const panel = document.getElementById('entry-screen')
    if (!panel || root.dataset.saEntry !== 'intro') {
      setIsDone(true)
      return
    }

    const previousRootOverflow = root.style.overflow
    const inertSiblings = [...document.body.children]
      .filter((element): element is HTMLElement => element instanceof HTMLElement && element !== panel)
      .map((element) => ({ element, inert: element.inert }))

    root.style.overflow = 'hidden'
    inertSiblings.forEach(({ element }) => { element.inert = true })
    startButton.current?.focus({ preventScroll: true })

    let finished = false
    let exitTimer: number | undefined
    let readyTimer: number | undefined

    const unlock = () => {
      root.style.overflow = previousRootOverflow
      inertSiblings.forEach(({ element, inert }) => { element.inert = inert })
      window.requestAnimationFrame(() => {
        document.querySelector<HTMLElement>('header a[aria-label="Shriharsh Akka, home"]')?.focus({ preventScroll: true })
      })
    }

    const completeEntry = () => {
      if (finished) return
      finished = true
      if (bootFallback.current) window.clearTimeout(bootFallback.current)
      setStage('complete')
      try { window.sessionStorage.setItem('sa-entry-v2', 'entered') } catch {}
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

      // Trigger hero reveal slightly into the upward curtain wipe so the name settles as it unveils.
      readyTimer = window.setTimeout(dispatchReady, 140)
      exitTimer = window.setTimeout(() => {
        root.dataset.saEntry = 'done'
        setIsDone(true)
        unlock()
      }, exitDuration)
    }

    finishRef.current = completeEntry

    const onKeyDown = (event: KeyboardEvent) => {
      // Allow Enter or Space on the START screen to activate entry reliably.
      if (stageRef.current === 'start' && (event.key === 'Enter' || event.key === ' ')) {
        event.preventDefault()
        startRef.current()
        return
      }

      // No Escape bypass, no Tab escape out of the mandatory entry overlay.
      if (event.key === 'Escape') {
        event.preventDefault()
        return
      }

      if (event.key !== 'Tab') return
      const actions = [...panel.querySelectorAll<HTMLElement>('button:not([disabled])')]
        .filter((button) => button.getClientRects().length > 0)
      if (!actions.length) {
        event.preventDefault()
        return
      }
      const first = actions[0]
      const last = actions.at(-1)!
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
      if (bootFallback.current) window.clearTimeout(bootFallback.current)
      unlock()
      if (!finished) finishRef.current = () => {}
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  // Animated raw-code sequence
  useEffect(() => {
    if (stage !== 'boot') return

    let cancelled = false
    let timer: number | undefined
    let lineIndex = 0
    let charIndex = 0
    let typedTotal = 0
    const finished: string[] = []

    const step = () => {
      if (cancelled) return
      const line = codeLines[lineIndex]
      if (line === undefined) return

      if (line.length === 0) {
        finished.push('')
        setCompletedLines([...finished])
        setCurrentLine('')
        lineIndex += 1
        charIndex = 0
        timer = window.setTimeout(step, 55)
        return
      }

      // Type 2 characters per tick for crisp, rapid developer cadence.
      const increment = Math.min(2, line.length - charIndex)
      charIndex += increment
      typedTotal += increment
      setCurrentLine(line.slice(0, charIndex))
      setProgress(Math.min(99, Math.floor((typedTotal / Math.max(1, totalChars)) * 99)))

      if (charIndex < line.length) {
        timer = window.setTimeout(step, 14)
        return
      }

      finished.push(line)
      setCompletedLines([...finished])
      setCurrentLine('')
      lineIndex += 1
      charIndex = 0

      if (lineIndex >= codeLines.length) {
        setProgress(100)
        timer = window.setTimeout(() => finishRef.current(), 280)
        return
      }

      timer = window.setTimeout(step, 58)
    }

    timer = window.setTimeout(step, 120)
    return () => {
      cancelled = true
      if (timer) window.clearTimeout(timer)
    }
  }, [stage])

  // Static code sequence for reduced-motion preference
  useEffect(() => {
    if (stage !== 'reduced-boot') return
    const timer = window.setTimeout(() => {
      finishRef.current()
    }, 750)
    return () => window.clearTimeout(timer)
  }, [stage])

  // If reduced motion toggles mid-boot, snap cleanly to static code sequence
  useEffect(() => {
    if (stage !== 'boot') return
    const media = window.matchMedia('(prefers-reduced-motion: reduce)')
    const onChange = (event: MediaQueryListEvent) => {
      if (!event.matches) return
      setCompletedLines(codeLines)
      setCurrentLine('')
      setProgress(100)
      setStage('reduced-boot')
    }
    media.addEventListener('change', onChange)
    return () => media.removeEventListener('change', onChange)
  }, [stage])

  const start = useCallback(() => {
    if (stageRef.current !== 'start') return

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setCompletedLines(codeLines)
      setCurrentLine('')
      setProgress(100)
      setStage('reduced-boot')
      return
    }

    // Fail-open strictly for genuine timer/runtime failure after Start.
    bootFallback.current = window.setTimeout(() => finish(), 8500)
    setCompletedLines([])
    setCurrentLine('')
    setProgress(0)
    setStage('boot')
  }, [finish])

  startRef.current = start

  const activeLineNumber =
    stage === 'boot'
      ? Math.min(codeLines.length, completedLines.length + 1)
      : codeLines.length

  return (
    <section
      id="entry-screen"
      role="dialog"
      aria-modal="true"
      aria-hidden={isDone || undefined}
      aria-labelledby="entry-title"
      aria-describedby="entry-description"
      className="entry-screen fixed inset-0 z-[120] flex min-h-screen flex-col justify-between overflow-y-auto px-5 py-6 text-text sm:px-10 sm:py-8 lg:px-16 lg:py-10"
    >
      <header className="entry-topline flex items-center justify-between gap-4 border-b pb-4">
        <span className="entry-mono text-text">Shriharsh Akka</span>
        <span className="entry-mono hidden text-muted sm:inline">Portfolio · Entry 001</span>
        <span className="entry-mono text-muted sm:hidden">001</span>
      </header>

      <div className="entry-main grid w-full flex-1 items-center gap-10 py-10 lg:grid-cols-[minmax(0,1.1fr)_minmax(16rem,0.65fr)] lg:gap-14 lg:py-14">
        <h1 id="entry-title" className="sr-only">Shriharsh Akka portfolio entry</h1>
        <p id="entry-description" className="sr-only">Activate Start to execute the entry sequence and open the portfolio.</p>

        {stage === 'start' && (
          <div className="entry-start-content">
            <p className="entry-mono mb-6 text-muted">Personal Archive · 2026</p>
            <p className="entry-name" aria-hidden="true">SHRIHARSH<br className="sm:hidden" /> AKKA</p>
            <p className="mt-5 text-lg text-silver/80 sm:text-xl">The Creative Technologist</p>
            <div className="mt-8 flex items-center gap-3 text-muted">
              <span className="entry-status-dot" aria-hidden="true" />
              <span className="entry-mono">Standby</span>
            </div>
            <button
              ref={startButton}
              type="button"
              onClick={start}
              className="entry-action mt-9"
              aria-label="Start portfolio entry sequence"
            >
              <span>[ START ]</span>
              <span aria-hidden="true" className="entry-action-arrow">↗</span>
            </button>
            <p className="entry-mono mt-4 text-dim">Enter or Space</p>
          </div>
        )}

        {(stage === 'boot' || stage === 'reduced-boot') && (
          <div className="entry-boot-content min-w-0">
            <div className="entry-editor">
              <div className="entry-editor-head">
                <div className="flex items-center gap-3">
                  <span className="flex gap-1.5" aria-hidden="true">
                    <i className="size-2 rounded-full bg-white/25" />
                    <i className="size-2 rounded-full bg-white/15" />
                    <i className="size-2 rounded-full bg-white/10" />
                  </span>
                  <span className="entry-mono text-silver">entry-controller.ts</span>
                </div>
                <span className="entry-mono text-dim">
                  LN {String(activeLineNumber).padStart(2, '0')}/{String(codeLines.length).padStart(2, '0')} · TS
                </span>
              </div>

              <div className="entry-console" aria-hidden="true">
                {completedLines.map((line, index) => (
                  <div className="entry-console-line" key={index}>
                    <span className="entry-console-index">{String(index + 1).padStart(2, '0')}</span>
                    <span><HighlightedLine text={line} /></span>
                  </div>
                ))}

                {stage === 'boot' && (
                  <div className="entry-console-line entry-console-line--active">
                    <span className="entry-console-index">{String(completedLines.length + 1).padStart(2, '0')}</span>
                    <span>
                      <HighlightedLine text={currentLine} />
                      <span className="entry-cursor" />
                    </span>
                  </div>
                )}

                {stage === 'reduced-boot' && (
                  <div className="entry-console-line entry-console-line--active">
                    <span className="entry-console-index">{String(codeLines.length + 1).padStart(2, '0')}</span>
                    <span><span className="entry-cursor entry-cursor-static" /></span>
                  </div>
                )}
              </div>

              <div className="border-t border-white/[0.08] bg-white/[0.015] px-4 py-3">
                <div className="mb-2 flex items-center justify-between gap-4">
                  <span className="entry-mono text-dim">UTF-8 · LF</span>
                  <span className="entry-mono tabular-nums text-silver">{String(progress).padStart(3, '0')}%</span>
                </div>
                <div
                  className="entry-progress-track"
                  role="progressbar"
                  aria-label="Code sequence progress"
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-valuenow={progress}
                >
                  <span className="entry-progress-fill" style={{ width: `${progress}%` }} />
                </div>
              </div>
            </div>
          </div>
        )}

        <div className="entry-visual hidden lg:flex" aria-hidden="true">
          <div className="entry-visual-crosshair entry-visual-crosshair--top">+</div>
          <div className="entry-visual-rings"><i /><i /><i /><b /></div>
          <div className="entry-visual-crosshair entry-visual-crosshair--bottom">+</div>
          <span className="entry-visual-label entry-mono">001 / MONO</span>
          <span className="entry-visual-coordinate entry-mono">∴</span>
        </div>
      </div>

      <footer className="entry-bottomline flex flex-wrap items-center justify-between gap-3 border-t pt-4">
        <span className="entry-mono text-muted">Software · Mathematics · Experiments</span>
        <span className="entry-mono text-dim">Scroll locked until entry</span>
      </footer>
    </section>
  )
}
