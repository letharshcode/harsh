import { ArrowUpRight } from 'lucide-react'
import { Split } from '@/components/split'
import { Magnetic } from '@/components/magnetic'
import { profile } from '@/lib/data'

const links = [
  { label: 'Email', href: `mailto:${profile.email}`, text: profile.email },
  { label: 'Instagram', href: profile.instagram, text: profile.instagramHandle },
  { label: 'GitHub', href: profile.github, text: 'letharshcode' },
]

export function Contact() {
  return (
    <section id="contact" className="bg-bg2 px-5 pb-8 pt-28 md:px-10 md:pt-40">
      <p className="mono-label text-muted">(06) Contact</p>
      <h2 className="display mt-8 text-[clamp(2.4rem,10vw,11rem)]">
        <Split text="Let's" className="block" />
        <Split text="talk" className="block text-right" />
      </h2>

      <div className="mt-20 flex flex-wrap gap-4">
        {links.map((l) => (
          <Magnetic key={l.label}>
            <a
              href={l.href}
              target={l.href.startsWith('mailto') ? undefined : '_blank'}
              rel="noreferrer"
              className="group flex min-w-64 flex-col gap-6 border border-border px-6 py-5 transition-colors duration-500 hover:bg-text hover:text-bg"
            >
              <span className="mono-label flex items-center justify-between text-muted group-hover:text-bg">
                {l.label}
                <ArrowUpRight className="size-4" aria-hidden="true" />
              </span>
              <span className="text-lg">{l.text}</span>
            </a>
          </Magnetic>
        ))}
      </div>

      <footer className="mono-label mt-32 flex flex-wrap justify-between gap-4 border-t border-border pt-6 text-dim">
        <span>&copy; 2026 Shriharsh Akka</span>
        <a href="#top" data-cursor="link" className="link-u text-muted hover:text-text">
          Back to top
        </a>
      </footer>
    </section>
  )
}
