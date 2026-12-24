import { Hero } from '@/components/hero'
import { Projects } from '@/components/projects'
import { Lab } from '@/components/lab'
import { About } from '@/components/about'
import { Contact } from '@/components/contact'

export default function Page() {
  return (
    <main id="main-content" className="relative">
      <Hero />
      <Projects />
      <Lab />
      <About />
      <Contact />
    </main>
  )
}
