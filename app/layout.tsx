import type { Metadata, Viewport } from 'next'
import { IBM_Plex_Mono, Space_Grotesk } from 'next/font/google'
import './globals.css'
import { site } from '@/lib/config'
import { Nav } from '@/components/nav'
import { Preloader } from '@/components/preloader'
import { Cursor } from '@/components/cursor'
import { Choreography } from '@/components/choreography'
import { entryBootstrap } from '@/lib/entry-bootstrap'

const plex = IBM_Plex_Mono({
  subsets: ['latin'],
  weight: ['300', '400', '500'],
  variable: '--font-plex',
  display: 'swap',
})
const space = Space_Grotesk({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-space',
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: site.title,
  description: site.description,
  authors: [{ name: 'Shriharsh Akka' }],
  robots: { index: true, follow: true },
  openGraph: {
    title: site.title,
    description: site.description,
    type: 'website',
    siteName: 'Shriharsh Akka',
  },
  twitter: {
    card: 'summary',
    title: site.title,
    description: site.description,
  },
}

export const viewport: Viewport = {
  themeColor: '#050505',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`bg-bg ${plex.variable} ${space.variable}`} suppressHydrationWarning>
      <head suppressHydrationWarning>
        <script suppressHydrationWarning dangerouslySetInnerHTML={{ __html: entryBootstrap }} />
        <noscript>
          <style>{`html.anim [data-split] .c{transform:none!important}html.anim [data-fade],html.anim [data-in],html.anim [data-reveal-item],html.anim [data-label],html.anim [data-blur-in]{opacity:1!important;filter:none!important;transform:none!important}html.anim [data-line]{transform:none!important}html.anim [data-mask]{clip-path:none!important}`}</style>
        </noscript>
      </head>
      <body className="font-sans">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[130] focus:border focus:border-line-strong focus:bg-surface focus:px-3 focus:py-2 focus:font-mono focus:text-xs focus:uppercase focus:tracking-widest focus:text-text"
        >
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
