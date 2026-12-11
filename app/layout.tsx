import type { Metadata, Viewport } from 'next'
import { IBM_Plex_Mono, JetBrains_Mono } from 'next/font/google'
import './globals.css'
import { site } from '@/lib/config'
import { Nav } from '@/components/nav'
import { Preloader } from '@/components/preloader'
import { Cursor } from '@/components/cursor'
import { Choreography } from '@/components/choreography'

const plex = IBM_Plex_Mono({ subsets: ['latin'], weight: ['300', '400', '500'], variable: '--font-plex' })
const jb = JetBrains_Mono({ subsets: ['latin'], weight: ['400', '500', '700', '800'], variable: '--font-jb' })

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: site.title,
  description: site.description,
  authors: [{ name: 'Shriharsh Akka' }],
  robots: { index: true, follow: true },
  openGraph: { title: site.title, description: site.description, type: 'website', siteName: 'Shriharsh Akka' },
  twitter: { card: 'summary', title: site.title, description: site.description },
}

export const viewport: Viewport = { themeColor: '#080808', width: 'device-width', initialScale: 1 }

// Adds the "anim" class before first paint so hidden start states never flash, unless motion is reduced.
const animGate = `if(!matchMedia('(prefers-reduced-motion: reduce)').matches)document.documentElement.classList.add('anim')`

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`bg-bg ${plex.variable} ${jb.variable}`} suppressHydrationWarning>
      <head suppressHydrationWarning>
        <script suppressHydrationWarning dangerouslySetInnerHTML={{ __html: animGate }} />
        <noscript>
          <style>{`html.anim [data-split] .c{transform:none!important}html.anim [data-fade],html.anim [data-in]{opacity:1!important}html.anim [data-line]{transform:none!important}html.anim [data-mask]{clip-path:none!important}html.anim .lit{opacity:1!important}`}</style>
        </noscript>
      </head>
      <body className="font-sans">
        <a href="#about" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:bg-text focus:px-3 focus:py-2 focus:text-bg">
          Skip to content
        </a>
        <Preloader />
        <Cursor />
        <Nav />
        <Choreography />
        {children}
      </body>
    </html>
  )
}
