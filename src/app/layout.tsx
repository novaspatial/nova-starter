import { type Metadata, type Viewport } from 'next'
import localFont from 'next/font/local'

import { SITE_NAME, SITE_URL } from '@/lib/site'
import {
  THEME_COLOR_DARK,
  THEME_COLOR_LIGHT,
  themeInitScript,
} from '@/lib/theme'
import '@/styles/tailwind.css'

const brandFont = localFont({
  src: '../fonts/Mona-Sans.var.woff2',
  display: 'swap',
  variable: '--font-brand',
  weight: '200 900',
  style: 'normal',
})

const defaultTitle = `${SITE_NAME} - The platform for teams who ship`
const defaultDescription =
  'A production-grade Next.js starter with a rebrandable, token-driven design system: light and dark themes, marketing sections, and accessible primitives.'

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    template: `%s - ${SITE_NAME}`,
    default: defaultTitle,
  },
  description: defaultDescription,
  applicationName: SITE_NAME,
  generator: 'Next.js',
  referrer: 'origin-when-cross-origin',
  authors: [{ name: SITE_NAME, url: SITE_URL }],
  creator: SITE_NAME,
  publisher: SITE_NAME,
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: SITE_URL,
    siteName: SITE_NAME,
    title: defaultTitle,
    description: defaultDescription,
  },
  twitter: {
    card: 'summary',
    title: defaultTitle,
    description: defaultDescription,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1,
    },
  },
  icons: {
    icon: '/favicon.svg',
  },
  manifest: '/site.webmanifest',
}

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: THEME_COLOR_LIGHT },
    { media: '(prefers-color-scheme: dark)', color: THEME_COLOR_DARK },
  ],
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`h-full text-base antialiased ${brandFont.variable}`}
      suppressHydrationWarning
    >
      <head>
        {/* Pre-paint theme resolution — must stay synchronous and inline.
            See src/lib/theme.ts for the CSP note. */}
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      {/* The canvas token lives on <body>, not <html>: a literal background
          on <html> would always win over the token layer. */}
      <body className="flex min-h-full flex-col bg-canvas text-ink">
        {children}
      </body>
    </html>
  )
}
