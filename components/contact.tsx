'use client'

import { useState } from 'react'
import { ArrowUpRight, Check, Copy, Mail } from 'lucide-react'
import { Split } from '@/components/split'
import { sections } from '@/lib/config'
import { profile } from '@/lib/data'

const links = [
  { code: '01', label: 'Email', href: `mailto:${profile.email}`, text: profile.email, icon: 'mail', meta: 'Direct' },
  { code: '02', label: 'GitHub', href: profile.github, text: `github.com/${profile.handle}`, icon: 'github', meta: 'Source' },
  { code: '03', label: 'Instagram', href: profile.instagram, text: profile.instagramHandle, icon: 'instagram', meta: 'Social' },
]

function ContactIcon({ name }: { name: string }) {
  if (name === 'instagram') {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="size-4"
        aria-hidden="true"
      >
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
  const [copied, setCopied] = useState(false)

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2200)
    } catch {
      window.location.href = `mailto:${profile.email}`
    }
  }

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="section-pad-top section-divider scroll-mt-16 bg-bg2 pb-10"
    >
      <div className="page-shell">
        {/* Monumental editorial closing statement */}
        <p data-label className="mono-meta text-muted">04 / Contact — Open channel</p>
        <h2
          id="contact-heading"
          aria-label="Have something interesting in mind?"
          className="display mt-6 text-[clamp(2.5rem,7.2vw,6.8rem)] font-semibold leading-[0.94] tracking-[-0.05em] text-text"
        >
          <span aria-hidden="true" className="block">
            <Split by="word" text="Have something" className="block" stagger={0.04} />
          </span>
          <span aria-hidden="true" className="mt-1 block md:pl-[8vw]">
            <Split
              by="word"
              text="interesting in mind?"
              className="block"
              stagger={0.04}
              delay={0.06}
            />
          </span>
        </h2>

        {/* Asymmetric CTA + invert-sweep directory */}
        <div className="mt-14 grid gap-12 border-t border-border pt-10 lg:mt-20 lg:grid-cols-12 lg:gap-12">
          <div data-fade className="flex flex-col justify-between gap-8 lg:col-span-5">
            <p className="max-w-sm text-base leading-relaxed text-muted">
              Always happy to talk about software, mathematics, AI, or small systems worth exploring. Based in {profile.location}.
            </p>
            <div className="flex flex-wrap gap-3">
              <a href={`mailto:${profile.email}`} className="btn-primary">
                <Mail className="size-3.5" aria-hidden="true" />
                <span>Send email</span>
              </a>
              <button
                type="button"
                onClick={copyEmail}
                className="btn-secondary"
                aria-label="Copy email address"
              >
                {copied ? (
                  <Check className="size-3.5" aria-hidden="true" />
                ) : (
                  <Copy className="size-3.5" aria-hidden="true" />
                )}
                <span>{copied ? 'Copied' : 'Copy address'}</span>
              </button>
            </div>
          </div>

          <ul data-reveal-stagger className="divide-y divide-border border-y border-border lg:col-span-7">
            {links.map((link) => (
              <li key={link.label} data-reveal-item>
                <a
                  href={link.href}
                  target={link.href.startsWith('mailto') ? undefined : '_blank'}
                  rel={link.href.startsWith('mailto') ? undefined : 'noreferrer'}
                  className="row-fill group grid items-center gap-3 px-3 py-6 sm:grid-cols-[8.5rem_1fr_auto] sm:px-5"
                >
                  <span className="flex items-center gap-3">
                    <span className="mono-meta row-invert-muted text-dim">{link.code}</span>
                    <ContactIcon name={link.icon} />
                    <span className="mono-meta">{link.label}</span>
                  </span>
                  <span className="break-all text-base font-medium sm:text-lg">
                    {link.text}
                  </span>
                  <span className="flex items-center gap-3">
                    <span className="mono-meta row-invert-muted hidden text-dim md:inline">
                      {link.meta}
                    </span>
                    <ArrowUpRight
                      className="size-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Architectural footer */}
        <footer className="mt-20 flex flex-col justify-between gap-6 border-t border-border pt-8 sm:mt-24 sm:flex-row sm:items-center">
          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex size-6 items-center justify-center border border-line-strong bg-surface font-mono text-[10px] font-medium text-text">
              {profile.initials}
            </span>
            <span className="mono-meta text-silver">&copy; 2027 {profile.name}</span>
            <span className="hidden text-border sm:inline">/</span>
            <span className="mono-meta text-dim">{profile.location}</span>
          </div>

          <nav aria-label="Footer" className="flex flex-wrap items-center gap-x-5 gap-y-2">
            {sections.slice(0, 4).map((s) => (
              <a
                key={s.id}
                href={`#${s.id}`}
                className="mono-meta text-dim transition-colors hover:text-text"
              >
                {s.label}
              </a>
            ))}
          </nav>

          <a
            href="#index"
            className="mono-meta link-u self-start text-muted transition-colors hover:text-text sm:self-auto"
          >
            Back to top ↑
          </a>
        </footer>
      </div>
    </section>
  )
}
