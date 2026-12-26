import Link from 'next/link'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Page not found',
  robots: { index: false, follow: true },
}

export default function NotFound() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-background">
      <div className="text-center space-y-6 px-6">
        <h1 className="text-6xl font-bold text-foreground">404</h1>
        <h2 className="text-2xl font-semibold text-muted-foreground">Page Not Found</h2>
        <p className="text-muted-foreground max-w-md">
          The page you&apos;re looking for doesn&apos;t exist or has been moved.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/"
            className="inline-flex min-h-11 items-center px-4 py-2 bg-primary text-primary-foreground rounded-md hover:bg-primary/90 transition-colors"
          >
            Go back home
          </Link>
          <Link
            href="/work"
            className="inline-flex min-h-11 items-center px-4 py-2 bg-card text-foreground rounded-md hover:bg-accent hover:text-background transition-colors"
          >
            See the work
          </Link>
          <Link
            href="/blog"
            className="inline-flex min-h-11 items-center px-4 py-2 bg-card text-foreground rounded-md hover:bg-accent hover:text-background transition-colors"
          >
            Read the notes
          </Link>
        </div>
      </div>
    </main>
  )
}
