import type { Metadata, Viewport } from 'next'
import { Archivo, Inter, JetBrains_Mono } from 'next/font/google'
import './globals.css'
import { ThemeProvider } from '@/components/theme-provider'
import { Toaster } from '@/components/ui/toaster'
import { Analytics } from '@/components/analytics'
import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import { WebsiteJsonLd } from '@/components/structured-data'
import {
  BING_SITE_VERIFICATION,
  GOOGLE_SITE_VERIFICATION,
  PERSON,
  SITE_DESCRIPTION,
  SITE_KEYWORDS,
  SITE_NAME,
  SITE_TITLE,
  SITE_URL,
  absoluteUrl,
} from '@/lib/site'

const display = Archivo({ subsets: ['latin'], variable: '--font-display', display: 'swap' })
const body = Inter({ subsets: ['latin'], variable: '--font-body', display: 'swap' })
const mono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '700'],
  variable: '--font-mono',
  display: 'swap',
})

const verification: NonNullable<Metadata['verification']> = {
  ...(GOOGLE_SITE_VERIFICATION ? { google: GOOGLE_SITE_VERIFICATION } : {}),
  ...(BING_SITE_VERIFICATION ? { other: { 'msvalidate.01': BING_SITE_VERIFICATION } } : {}),
}

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: SITE_TITLE,
    template: '%s | Tuhin Chakrabarty',
  },
  description: SITE_DESCRIPTION,
  applicationName: SITE_NAME,
  keywords: SITE_KEYWORDS,
  authors: [{ name: PERSON.name, url: SITE_URL }],
  creator: PERSON.name,
  publisher: PERSON.name,
  category: 'technology',
  openGraph: {
    type: 'profile',
    firstName: PERSON.givenName,
    lastName: PERSON.familyName,
    username: 'Tuhin-SnapD',
    locale: 'en_US',
    url: SITE_URL,
    siteName: SITE_NAME,
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
  },
  twitter: {
    card: 'summary_large_image',
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: Object.keys(verification).length > 0 ? verification : undefined,
  icons: {
    icon: [{ url: '/icon.svg', type: 'image/svg+xml' }],
    shortcut: '/icon.svg',
  },
  manifest: '/manifest.webmanifest',
  formatDetection: { telephone: false, address: false, email: false },
  other: {
    'profile:first_name': PERSON.givenName,
    'profile:last_name': PERSON.familyName,
    'profile:username': 'Tuhin-SnapD',
  },
}

export const viewport: Viewport = {
  themeColor: [{ media: '(prefers-color-scheme: dark)', color: '#0B1220' }],
  colorScheme: 'dark',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable} ${mono.variable}`} suppressHydrationWarning>
      <head>
        {/* Identity signals: connect this site to the profiles that mention Tuhin. */}
        <link rel="me" href={PERSON.github} />
        <link rel="me" href={PERSON.linkedin} />
        <link rel="me" href={PERSON.hackerrank} />
        <link rel="author" href={SITE_URL} />
        <link
          rel="alternate"
          type="application/pdf"
          href={absoluteUrl(PERSON.resume)}
          title="Tuhin Chakrabarty - Resume (PDF)"
        />
      </head>
      <body className="overflow-x-hidden bg-background text-foreground">
        <WebsiteJsonLd />
        <ThemeProvider attribute="class" forcedTheme="dark" enableSystem={false} disableTransitionOnChange>
          <div className="relative min-h-screen overflow-x-hidden bg-background">
            <Header />
            <main className="flex-1">{children}</main>
            <Footer />
          </div>
          <Toaster />
          <Analytics />
        </ThemeProvider>
      </body>
    </html>
  )
}
