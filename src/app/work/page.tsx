import { Metadata } from 'next'
import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { BreadcrumbJsonLd, CollectionPageJsonLd } from '@/components/structured-data'
import { WorkList } from '@/components/work-list'
import { OssTable } from '@/components/oss-table'
import { CASE_STUDIES, PROJECTS } from '@/data/work'
import { UPSTREAM, UPSTREAM_MERGES, UPSTREAM_REPOS } from '@/data/oss'
import { SITE_URL } from '@/lib/site'

export const metadata: Metadata = {
  title: { absolute: 'Projects and open source | Tuhin Chakrabarty' },
  description:
    'Nine projects by Tuhin Chakrabarty with the stack behind each, its real status, a case study where one exists, and the open-source work merged upstream.',
  alternates: { canonical: '/work' },
  openGraph: {
    type: 'website',
    siteName: 'Tuhin Chakrabarty',
    locale: 'en_US',
    url: `${SITE_URL}/work`,
    title: 'Projects and open source | Tuhin Chakrabarty',
    description:
      'Nine projects with the stack behind each, their real status, and the open-source work merged upstream.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Projects and open source | Tuhin Chakrabarty',
    description:
      'Nine projects with the stack behind each, their real status, and the open-source work merged upstream.',
  },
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
      <CollectionPageJsonLd
        name="Work by Tuhin Chakrabarty"
        description="Every project by Tuhin Chakrabarty, plus the open-source work merged upstream, with a case study for each project that has one."
        path="/work"
        items={CASE_STUDIES.map((study) => ({ name: study.name, path: `/work/${study.slug}` }))}
      />
      <div className="section-shell">
        <header className="border-b-[3px] border-foreground pb-8">
          <p className="label text-accent">Selected work</p>
          <h1 className="mt-4 font-display text-[clamp(2.6rem,6vw,4.5rem)] font-extrabold uppercase leading-[0.88] tracking-[-0.04em]">
            Every project.
          </h1>
          <p className="mt-5 max-w-2xl text-[1.02rem] leading-8 text-muted-foreground">
            Nine projects, each written up the way its repository describes it. Four have a full case study; two of
            those are design records with no code yet, and they say so.
          </p>
        </header>

        <section className="mt-12">
          <div className="flex flex-wrap items-baseline justify-between gap-3 border-b-2 border-foreground/30 pb-3">
            <h2 className="section-heading">All nine</h2>
            <p className="label text-muted-foreground">Open any entry in place</p>
          </div>
          <div className="mt-8">
            <WorkList projects={PROJECTS} />
          </div>
        </section>

        <section id="open-source" className="mt-16 scroll-mt-[7.5rem]">
          <div className="flex flex-wrap items-baseline justify-between gap-3 border-b-2 border-foreground/30 pb-3">
            <h2 className="section-heading">Open source</h2>
            <p className="label text-muted-foreground">
              {UPSTREAM_MERGES} merged pull requests in {UPSTREAM_REPOS} repositories
            </p>
          </div>
          <p className="mt-5 max-w-2xl text-[1.02rem] leading-8 text-muted-foreground">
            One entry per repository, not one per pull request: what the merged work changes technically, and why anyone
            outside that codebase would care. Merged code only.
          </p>
          <div className="mt-8">
            <OssTable contributions={UPSTREAM} />
          </div>
        </section>

        <section className="mt-16">
          <div className="flex flex-wrap items-baseline justify-between gap-3 border-b-2 border-foreground/30 pb-3">
            <h2 className="section-heading">Case studies</h2>
            <p className="label text-muted-foreground">The long version</p>
          </div>
          <div className="mt-8 grid gap-5 sm:grid-cols-2">
            {CASE_STUDIES.map((study) => (
              <Link
                key={study.slug}
                href={`/work/${study.slug}`}
                className="brut group flex flex-col justify-between gap-4 bg-card p-5 transition-shadow hover:shadow-hard"
              >
                <div>
                  <span className="label text-muted-foreground">{study.kind}</span>
                  <h3 className="mt-2 font-display text-[1.35rem] font-extrabold uppercase leading-none tracking-[-0.02em]">
                    {study.name}
                  </h3>
                  <p className="mt-2 text-[0.92rem] leading-6 text-muted-foreground">{study.tagline}</p>
                </div>
                <span className="label inline-flex items-center gap-2 text-accent">
                  Read the case study <ArrowUpRight className="h-4 w-4" />
                </span>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </main>
  )
}
