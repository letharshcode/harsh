import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ScrollToPlugin } from 'gsap/ScrollToPlugin'

if (typeof window !== 'undefined') gsap.registerPlugin(ScrollTrigger, ScrollToPlugin)

export { gsap, ScrollTrigger }

export const prefersReduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches
export const canHover = () => window.matchMedia('(hover: hover) and (pointer: fine)').matches

export function scrollToId(id: string) {
  const el = document.getElementById(id)
  if (!el) return
  gsap.killTweensOf(window)
  if (prefersReduced()) {
    window.scrollTo(0, el.getBoundingClientRect().top + window.scrollY)
    return
  }
  gsap.to(window, { scrollTo: { y: el, autoKill: true }, duration: 1.4, ease: 'power3.inOut' })
}
