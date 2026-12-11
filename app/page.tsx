import { Hero } from '@/components/hero'
import { Marquee } from '@/components/marquee'
import { About } from '@/components/about'
import { Skills } from '@/components/subjects'
import { Projects } from '@/components/projects'
import { Achievements } from '@/components/achievements'
import { Exploring } from '@/components/now'
import { Contact } from '@/components/contact'

export default function Page() {
  return (
    <main className="relative">
      <Hero />
      <Marquee items={['JEE Aspirant', 'Developer', 'Risk Taker', 'Entrepreneur']} />
      <About />
      <Skills />
      <Projects />
      <Achievements />
      <Exploring />
      <Contact />
    </main>
  )
}
