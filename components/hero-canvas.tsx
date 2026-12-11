'use client'

import { useEffect, useRef } from 'react'
import { prefersReduced } from '@/lib/gsap'

// Monochrome dot field. Dots swell and scatter around the pointer on top of a slow drifting wave.
export function HeroCanvas() {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas?.getContext('2d')
    if (!canvas || !ctx) return
    const still = prefersReduced()
    const gap = 30
    let w = 0
    let h = 0
    let dpr = 1
    let raf = 0
    let visible = true
    const mouse = { x: -9999, y: -9999, sx: -9999, sy: -9999 }

    const resize = () => {
      const r = canvas.getBoundingClientRect()
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      w = r.width
      h = r.height
      canvas.width = w * dpr
      canvas.height = h * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      if (still) draw(0)
    }

    const draw = (t: number) => {
      ctx.clearRect(0, 0, w, h)
      mouse.sx += (mouse.x - mouse.sx) * 0.12
      mouse.sy += (mouse.y - mouse.sy) * 0.12
      const R = 190
      for (let y = gap / 2; y < h; y += gap) {
        for (let x = gap / 2; x < w; x += gap) {
          const wave = Math.sin(x * 0.012 + t * 0.0006) * Math.cos(y * 0.014 - t * 0.0005)
          const dx = x - mouse.sx
          const dy = y - mouse.sy
          const d = Math.hypot(dx, dy)
          const near = d < R ? 1 - d / R : 0
          const push = near * near * 14
          const px = x + (d > 0 ? (dx / d) * push : 0)
          const py = y + (d > 0 ? (dy / d) * push : 0)
          const size = 1 + (wave + 1) * 0.35 + near * 2.4
          const a = 0.12 + (wave + 1) * 0.07 + near * 0.8
          ctx.fillStyle = `rgba(241,241,241,${a.toFixed(3)})`
          ctx.fillRect(px - size / 2, py - size / 2, size, size)
        }
      }
    }

    const loop = (t: number) => {
      if (visible && !document.hidden) draw(t)
      raf = requestAnimationFrame(loop)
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
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting))
    io.observe(canvas)
    if (!still) {
      raf = requestAnimationFrame(loop)
      window.addEventListener('pointermove', move, { passive: true })
      document.documentElement.addEventListener('pointerleave', leave)
    }
    return () => {
      cancelAnimationFrame(raf)
      ro.disconnect()
      io.disconnect()
      window.removeEventListener('pointermove', move)
      document.documentElement.removeEventListener('pointerleave', leave)
    }
  }, [])

  return <canvas ref={ref} aria-hidden="true" className="absolute inset-0 h-full w-full" />
}
