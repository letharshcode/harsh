import { ArrowUpRight, Mail } from 'lucide-react'
import { Split } from '@/components/split'
import { Magnetic } from '@/components/magnetic'
import { profile } from '@/lib/data'

const links = [
  { label: 'Email', href: `mailto:${profile.email}`, text: profile.email, icon: 'mail' },
  { label: 'Instagram', href: profile.instagram, text: profile.instagramHandle, icon: 'instagram' },
  { label: 'GitHub', href: profile.github, text: 'letharshcode', icon: 'github' },
]

function ContactIcon({ name }: { name: string }) {
  if (name === 'instagram') {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className="size-4" aria-hidden="true">
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="18" cy="6" r="0.8" fill="currentColor" stroke="none" />
      </svg>
    )
  }

  if (name === 'github') {
    return (
      <svg viewBox="0 0 24 24" fill="currentColor" className="size-4" aria-hidden="true">
        <path d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.56.1.76-.24.76-.54v-2.06c-3.12.69-3.78-1.32-3.78-1.32-.51-1.3-1.25-1.65-1.25-1.65-1.02-.71.08-.7.08-.7 1.13.08 1.73 1.18 1.73 1.18 1 1.72 2.62 1.23 3.26.94.1-.73.39-1.23.71-1.52-2.49-.29-5.11-1.29-5.11-5.68 0-1.25.44-2.27 1.17-3.08-.12-.29-.51-1.46.11-3.04 0 0 .95-.3 3.11 1.17a10.82 10.82 0 0 1 5.66 0c2.16-1.47 3.11-1.17 3.11-1.17.62 1.58.23 2.75.11 3.04.73.81 1.17 1.83 1.17 3.08 0 4.4-2.62 5.38-5.12 5.67.4.35.76 1.04.76 2.1v3.12c0 .3.2.65.77.54A11.1 11.1 0 0 0 12 .9Z" />
      </svg>
    )
  }

  return <Mail className="size-4" aria-hidden="true" />
}

export function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-heading" className="section-pad-top page-gutter bg-bg2 pb-8">
      <p data-label className="mono-label text-muted">05 / Contact</p>
      <h2 id="contact-heading" className="display mt-8 text-[clamp(2.8rem,10vw,11rem)] text-text">
        <Split text="Let's" className="block" />
        <Split text="talk" className="block text-right" />
      </h2>

      <div data-reveal-stagger className="mt-14 grid gap-3 md:mt-20 md:grid-cols-3 md:gap-4">
        {links.map((link) => (
          <div key={link.label} data-reveal-item>
            <Magnetic className="w-full">
              <a
                href={link.href}
                target={link.href.startsWith('mailto') ? undefined : '_blank'}
                rel={link.href.startsWith('mailto') ? undefined : 'noreferrer'}
                aria-label={`${link.label}: ${link.text}`}
                className="chrome-panel group flex min-h-40 w-full flex-col justify-between gap-6 px-5 py-5 transition-colors duration-300 hover:border-white/30 md:px-6 md:py-6"
              >
                <span className="flex items-center justify-between">
                  <span className="grid size-10 place-items-center rounded-full border border-white/[0.12] bg-white/[0.02] text-muted transition-all duration-300 group-hover:border-white/40 group-hover:bg-white/[0.08] group-hover:text-text">
                    <ContactIcon name={link.icon} />
                  </span>
                  <ArrowUpRight className="size-4 text-dim transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-text" aria-hidden="true" />
                </span>
                <span>
                  <span className="mono-label block text-dim">{link.label}</span>
                  <span className="mt-2 block break-all text-base text-text md:text-lg">{link.text}</span>
                </span>
              </a>
            </Magnetic>
          </div>
        ))}
      </div>

      <footer className="mt-24 flex flex-wrap items-center justify-between gap-6 border-t border-white/[0.08] pt-6 md:mt-32">
        <span className="mono-label text-dim">&copy; 2026 Shriharsh Akka</span>
        <div className="flex items-center gap-3">
          {links.map(({ label, href, text, icon }) => (
            <a
              key={label}
              href={href}
              target={href.startsWith('mailto') ? undefined : '_blank'}
              rel={href.startsWith('mailto') ? undefined : 'noreferrer'}
              aria-label={`${label}: ${text}`}
              className="grid size-10 place-items-center rounded-full border border-white/[0.1] bg-white/[0.015] text-muted transition-colors hover:border-white/35 hover:text-text focus-visible:text-text"
            >
              <ContactIcon name={icon} />
            </a>
          ))}
        </div>
        <a href="#top" data-cursor="link" className="mono-label link-u text-muted hover:text-text">
          Back to top
        </a>
      </footer>
    </section>
  )
}
