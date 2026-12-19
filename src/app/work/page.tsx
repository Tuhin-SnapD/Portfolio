import { Metadata } from 'next'
import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { BreadcrumbJsonLd } from '@/components/structured-data'
import { CASE_STUDIES } from '@/data/work'
import { SITE_URL } from '@/lib/site'

export const metadata: Metadata = {
  title: { absolute: 'Work — case studies | Tuhin Chakrabarty' },
  description:
    'Case studies for four projects by Tuhin Chakrabarty: CodeMind, Conductor, Groundline and ModelMesh, including what each one does, how it works and its honest status.',
  alternates: { canonical: '/work' },
  openGraph: {
    type: 'website',
    url: `${SITE_URL}/work`,
    title: 'Work — case studies | Tuhin Chakrabarty',
    description:
      'Case studies for CodeMind, Conductor, Groundline and ModelMesh: what each does, how it works and its honest status.',
  },
}

const toneClass: Record<string, string> = {
  live: 'bg-primary text-background',
  build: 'bg-accent text-background',
  design: 'bg-foreground text-background',
}

export default function WorkIndexPage() {
  return (
    <main className="min-h-screen pt-[8rem] pb-20 sm:pt-[9rem]">
      <BreadcrumbJsonLd
        trail={[
          { name: 'Home', path: '/' },
          { name: 'Work', path: '/work' },
        ]}
      />
      <div className="section-shell">
        <header className="border-b-[3px] border-foreground pb-8">
          <p className="label text-accent">Selected work</p>
          <h1 className="section-heading mt-4">Case studies.</h1>
          <p className="mt-5 max-w-2xl text-[1.02rem] leading-8 text-muted-foreground">
            Four projects, written up the way the repositories describe them. Two are design records with no code yet,
            and they say so.
          </p>
        </header>

        <div className="mt-10 flex flex-col gap-5">
          {CASE_STUDIES.map((study) => (
            <Link
              key={study.slug}
              href={`/work/${study.slug}`}
              className="brut group flex flex-col gap-4 bg-card p-5 transition-shadow hover:shadow-hard sm:flex-row sm:items-center sm:justify-between sm:p-6"
            >
              <div>
                <div className="flex flex-wrap items-center gap-3">
                  <span className={`label border-2 border-foreground px-1.5 py-0.5 text-[0.6rem] ${toneClass[study.status.tone]}`}>
                    {study.status.label}
                  </span>
                  <span className="label text-muted-foreground">{study.kind}</span>
                </div>
                <h2 className="mt-2 font-display text-[1.8rem] font-extrabold uppercase leading-none tracking-[-0.03em]">
                  {study.name}
                </h2>
                <p className="mt-2 max-w-xl text-[0.95rem] leading-7 text-muted-foreground">{study.tagline}</p>
              </div>
              <span className="label inline-flex shrink-0 items-center gap-2 border-[3px] border-foreground bg-background px-3 py-2 transition-colors group-hover:bg-primary group-hover:text-background">
                Case study <ArrowUpRight className="h-4 w-4" />
              </span>
            </Link>
          ))}
        </div>

        <p className="mt-10 label text-muted-foreground">
          Older work lives on the{' '}
          <Link href="/#projects" className="text-accent underline decoration-2 underline-offset-4">
            home page
          </Link>
          .
        </p>
      </div>
    </main>
  )
}
