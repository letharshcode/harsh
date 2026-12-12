'use client'

import { useEffect, useRef } from 'react'
import { canHover, prefersReduced } from '@/lib/gsap'

// Monochrome micro-dot matrix. Dots drift subtly and part gently around the pointer.
export function HeroCanvas() {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas?.getContext('2d')
    if (!canvas || !ctx) return
    const still = prefersReduced()
    let compact = window.matchMedia('(max-width: 767px)').matches
    let gap = compact ? 42 : 32
    let w = 0
    let h = 0
    let dpr = 1
    let raf = 0
    let visible = false
    const mouse = { x: -9999, y: -9999, sx: -9999, sy: -9999 }

    const resize = () => {
      const r = canvas.getBoundingClientRect()
      compact = window.matchMedia('(max-width: 767px)').matches
      gap = compact ? 42 : 32
      dpr = Math.min(window.devicePixelRatio || 1, compact ? 1.25 : 1.75)
      w = r.width
      h = r.height
      canvas.width = w * dpr
      canvas.height = h * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      if (still) draw(0)
    }

    const draw = (t: number) => {
      ctx.clearRect(0, 0, w, h)
      mouse.sx += (mouse.x - mouse.sx) * 0.14
      mouse.sy += (mouse.y - mouse.sy) * 0.14
      const R = 175
      for (let y = gap / 2; y < h; y += gap) {
        for (let x = gap / 2; x < w; x += gap) {
          const wave = Math.sin(x * 0.011 + t * 0.00055) * Math.cos(y * 0.013 - t * 0.00045)
          const dx = x - mouse.sx
          const dy = y - mouse.sy
          const d = Math.hypot(dx, dy)
          const near = d < R ? 1 - d / R : 0
          const push = near * near * 12
          const px = x + (d > 0 ? (dx / d) * push : 0)
          const py = y + (d > 0 ? (dy / d) * push : 0)
          const size = 0.9 + (wave + 1) * 0.28 + near * 1.9
          const a = 0.075 + (wave + 1) * 0.05 + near * 0.58
          ctx.fillStyle = `rgba(242,242,242,${a.toFixed(3)})`
          ctx.fillRect(px - size / 2, py - size / 2, size, size)
        }
      }
    }

    const stop = () => {
      cancelAnimationFrame(raf)
      raf = 0
    }
    const loop = (t: number) => {
      if (!visible || document.hidden || still) {
        stop()
        return
      }
      draw(t)
      raf = requestAnimationFrame(loop)
    }
    const syncLoop = () => {
      if (visible && !document.hidden && !still && !raf) raf = requestAnimationFrame(loop)
      else if ((!visible || document.hidden || still) && raf) stop()
    }

    const move = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect()
      mouse.x = e.clientX - r.left
      mouse.y = e.clientY - r.top
    }
    const leave = () => {
      mouse.x = mouse.y = -9999
    }

    resize()
    const ro = new ResizeObserver(resize)
    ro.observe(canvas)
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting
      syncLoop()
    })
    io.observe(canvas)
    document.addEventListener('visibilitychange', syncLoop)
    if (!still && canHover()) {
      window.addEventListener('pointermove', move, { passive: true })
      document.documentElement.addEventListener('pointerleave', leave)
    }
    return () => {
      stop()
      ro.disconnect()
      io.disconnect()
      document.removeEventListener('visibilitychange', syncLoop)
      window.removeEventListener('pointermove', move)
      document.documentElement.removeEventListener('pointerleave', leave)
    }
  }, [])

  return <canvas ref={ref} aria-hidden="true" className="absolute inset-0 h-full w-full" />
}
