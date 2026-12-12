import { Hero } from '@/components/hero'
import { About } from '@/components/about'
import { Skills } from '@/components/subjects'
import { Projects } from '@/components/projects'
import { Beyond } from '@/components/beyond'
import { Contact } from '@/components/contact'

export default function Page() {
  return (
    <main id="main-content" className="relative">
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Beyond />
      <Contact />
    </main>
  )
}
