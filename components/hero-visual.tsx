'use client'

import { useEffect, useRef } from 'react'
import { canHover, prefersReduced } from '@/lib/gsap'

// Borderless mathematical field specimen: intersecting conic projections,
// orbital harmonic curves, coordinate ticks, and connected conceptual nodes.
const nodes = [
  { x: 320, y: 108, label: 'MAT', code: '01', primary: true },
  { x: 506, y: 224, label: 'AI', code: '02', primary: true },
  { x: 478, y: 422, label: 'SYS', code: '03', primary: false },
  { x: 288, y: 526, label: 'PHY', code: '04', primary: true },
  { x: 132, y: 392, label: 'WEB', code: '05', primary: false },
  { x: 162, y: 194, label: 'LAB', code: '06', primary: false },
] as const

const edges: Array<[number, number]> = [
  [0, 1],
  [1, 2],
  [2, 3],
  [3, 4],
  [4, 5],
  [5, 0],
  [0, 3],
  [1, 4],
  [2, 5],
  [0, 2],
]

export function HeroVisual() {
  const wrapRef = useRef<HTMLDivElement>(null)
  const driftRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const drift = driftRef.current
    if (!drift || !canHover() || prefersReduced()) return

    let raf = 0
    let tx = 0
    let ty = 0
    let cx = 0
    let cy = 0

    const tick = () => {
      cx += (tx - cx) * 0.06
      cy += (ty - cy) * 0.06
      drift.style.transform = `translate3d(${cx.toFixed(2)}px, ${cy.toFixed(2)}px, 0)`
      if (Math.abs(tx - cx) > 0.05 || Math.abs(ty - cy) > 0.05) {
        raf = requestAnimationFrame(tick)
      } else {
        raf = 0
      }
    }

    const onMove = (e: PointerEvent) => {
      const nx = (e.clientX / window.innerWidth - 0.5) * 2
      const ny = (e.clientY / window.innerHeight - 0.5) * 2
      tx = nx * 16
      ty = ny * 12
      if (!raf) raf = requestAnimationFrame(tick)
    }

    window.addEventListener('pointermove', onMove, { passive: true })
    return () => {
      if (raf) cancelAnimationFrame(raf)
      window.removeEventListener('pointermove', onMove)
    }
  }, [])

  return (
    <div ref={wrapRef} className="relative h-full w-full select-none" aria-hidden="true">
      <div ref={driftRef} className="relative h-full w-full">
        <svg viewBox="0 0 640 640" className="h-full w-full overflow-visible" fill="none">
          {/* Outer coordinate calibration frame */}
          <g stroke="#1E1E1E" strokeWidth="1">
            <line x1="16" y1="320" x2="624" y2="320" strokeDasharray="3 6" />
            <line x1="320" y1="16" x2="320" y2="624" strokeDasharray="3 6" />
            <circle cx="320" cy="320" r="272" strokeDasharray="2 9" />
            <circle cx="320" cy="320" r="218" stroke="#282828" />
            <circle cx="320" cy="320" r="144" stroke="#202020" strokeDasharray="4 6" />
          </g>

          {/* Precision degree tick marks along outer circle */}
          <g stroke="#444444" strokeWidth="1">
            {Array.from({ length: 36 }).map((_, i) => {
              const angle = i * 10
              const major = i % 3 === 0
              return (
                <line
                  key={angle}
                  x1="320"
                  y1={major ? 42 : 46}
                  x2="320"
                  y2={major ? 56 : 52}
                  transform={`rotate(${angle} 320 320)`}
                  stroke={major ? '#666666' : '#2E2E2E'}
                />
              )
            })}
          </g>

          {/* Geodesic sphere wireframe meridians & parallels */}
          <g stroke="#323232" strokeWidth="0.9">
            <ellipse cx="320" cy="320" rx="218" ry="64" />
            <ellipse cx="320" cy="320" rx="218" ry="132" stroke="#242424" />
            <ellipse cx="320" cy="320" rx="64" ry="218" />
            <ellipse cx="320" cy="320" rx="132" ry="218" stroke="#242424" />
          </g>

          {/* Slowly rotating harmonic orbital rings */}
          <g className="orbital-spin-slow">
            <ellipse
              cx="320"
              cy="320"
              rx="252"
              ry="86"
              transform="rotate(-24 320 320)"
              stroke="#686868"
              strokeWidth="1"
            />
            <ellipse
              cx="320"
              cy="320"
              rx="252"
              ry="32"
              transform="rotate(-24 320 320)"
              stroke="#2C2C2C"
              strokeWidth="0.8"
              strokeDasharray="4 6"
            />
            <circle cx="320" cy="68" r="3.5" fill="#F5F5F5" />
            <circle cx="320" cy="572" r="2.5" fill="#929292" />
          </g>

          <g className="orbital-spin-reverse">
            <ellipse
              cx="320"
              cy="320"
              rx="236"
              ry="72"
              transform="rotate(52 320 320)"
              stroke="#484848"
              strokeWidth="0.9"
              strokeDasharray="8 6"
            />
            <circle cx="556" cy="320" r="2.5" fill="#D4D4D4" />
          </g>

          {/* Connected node topology */}
          <g stroke="#4C4C4C" strokeWidth="0.85">
            {edges.map(([a, b]) => (
              <line
                key={`${a}-${b}`}
                x1={nodes[a].x}
                y1={nodes[a].y}
                x2={nodes[b].x}
                y2={nodes[b].y}
              />
            ))}
          </g>

          {/* Central mathematical origin */}
          <circle cx="320" cy="320" r="34" fill="#050505" stroke="#5A5A5A" strokeWidth="1" />
          <circle cx="320" cy="320" r="14" stroke="#F5F5F5" strokeWidth="1" />
          <circle cx="320" cy="320" r="2.5" fill="#F5F5F5" />

          {/* Node markers & monospaced specimen annotations */}
          {nodes.map((node, idx) => {
            const right = node.x >= 320
            return (
              <g key={node.label}>
                <circle
                  cx={node.x}
                  cy={node.y}
                  r={node.primary ? 12 : 9}
                  fill="#050505"
                  fillOpacity="0.6"
                  stroke="#3D3D3D"
                  strokeWidth="0.8"
                />
                <circle
                  cx={node.x}
                  cy={node.y}
                  r={node.primary ? 4.5 : 3.5}
                  fill={node.primary ? '#F5F5F5' : '#050505'}
                  stroke="#F5F5F5"
                  strokeWidth={node.primary ? 0 : 1}
                  className={idx % 2 === 0 ? 'orbital-pulse' : undefined}
                />
                <text
                  x={node.x + (right ? 18 : -18)}
                  y={node.y + 3}
                  textAnchor={right ? 'start' : 'end'}
                  fill={node.primary ? '#F5F5F5' : '#929292'}
                  fontSize="10"
                  fontFamily="var(--font-mono)"
                  letterSpacing="0.16em"
                >
                  {node.code} {node.label}
                </text>
              </g>
            )
          })}

          {/* Subtle specimen axis captions */}
          <text x="330" y="64" fill="#686868" fontSize="9" fontFamily="var(--font-mono)" letterSpacing="0.18em">
            90° / Y+
          </text>
          <text x="530" y="310" fill="#686868" fontSize="9" fontFamily="var(--font-mono)" letterSpacing="0.18em">
            0° / X+
          </text>
        </svg>
      </div>
    </div>
  )
}
