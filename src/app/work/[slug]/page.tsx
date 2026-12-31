import { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowLeft, ArrowUpRight, ExternalLink } from 'lucide-react'
import { BreadcrumbJsonLd, CaseStudyJsonLd } from '@/components/structured-data'
import { GithubIcon } from '@/components/icons'
import { Mechanism } from '@/components/mechanism'
import { CASE_STUDIES, getCaseStudy } from '@/data/work'
import { SITE_URL } from '@/lib/site'

type Params = { params: Promise<{ slug: string }> }

export function generateStaticParams() {
  return CASE_STUDIES.map((study) => ({ slug: study.slug }))
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params
  const study = getCaseStudy(slug)
  if (!study) return { title: 'Case study not found' }
  const title = `${study.name} · ${study.kind}`
  return {
    title,
    description: study.oneLine,
    alternates: { canonical: `/work/${study.slug}` },
    openGraph: {
      type: 'article',
      siteName: 'Tuhin Chakrabarty',
      locale: 'en_US',
      url: `${SITE_URL}/work/${study.slug}`,
      title: `${title} | Tuhin Chakrabarty`,
      description: study.oneLine,
    },
    twitter: {
      card: 'summary_large_image',
      title: `${title} | Tuhin Chakrabarty`,
      description: study.oneLine,
    },
  }
}

const toneClass: Record<string, string> = {
  live: 'bg-primary text-background',
  build: 'bg-accent text-background',
  design: 'bg-foreground text-background',
}

export default async function CaseStudyPage({ params }: Params) {
  const { slug } = await params
  const study = getCaseStudy(slug)
  if (!study) notFound()

  const index = CASE_STUDIES.findIndex((item) => item.slug === study.slug)
  const next = CASE_STUDIES[(index + 1) % CASE_STUDIES.length]

  return (
    <main className="min-h-screen pt-[8rem] pb-20 sm:pt-[9rem]">
      <BreadcrumbJsonLd
        trail={[
          { name: 'Home', path: '/' },
          { name: 'Work', path: '/work' },
          { name: study.name, path: `/work/${study.slug}` },
        ]}
      />
      <CaseStudyJsonLd study={study} />
      <div className="section-shell">
        <Link
          href="/work"
          className="label inline-flex min-h-11 items-center gap-2 text-muted-foreground transition-colors hover:text-accent"
        >
          <ArrowLeft className="h-4 w-4" /> All case studies
        </Link>

        <header className="mt-4 border-b-[3px] border-foreground pb-8">
          <div className="flex flex-wrap items-center gap-3">
            <span className={`label border-2 border-foreground px-2 py-0.5 ${toneClass[study.status.tone]}`}>
              {study.status.label}
            </span>
            <span className="label text-muted-foreground">{study.kind}</span>
          </div>

          <h1 className="mt-4 font-display text-[clamp(2.4rem,6vw,4.5rem)] font-extrabold uppercase leading-[0.88] tracking-[-0.04em]">
            {study.name}
          </h1>
          <p className="mt-3 max-w-2xl font-display text-[clamp(1.1rem,2vw,1.5rem)] font-bold leading-[1.2] tracking-[-0.02em] text-accent">
            {study.tagline}
          </p>
          <p className="mt-4 max-w-2xl text-[1.02rem] leading-8 text-muted-foreground">{study.oneLine}</p>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            {study.demo ? (
              <a
                href={study.demo}
                target="_blank"
                rel="noopener noreferrer"
                className="push brut inline-flex min-h-12 items-center gap-2 bg-primary px-5 label text-background"
              >
                <ExternalLink className="h-4 w-4" /> Open the live app
              </a>
            ) : (
              <span className="brut inline-flex min-h-12 items-center gap-2 bg-card px-4 label text-muted-foreground">
                No hosted demo yet
              </span>
            )}
            <a
              href={study.repo}
              target="_blank"
              rel="noopener noreferrer"
              className="push brut inline-flex min-h-12 items-center gap-2 bg-card px-5 label text-foreground transition-colors hover:bg-accent hover:text-background"
            >
              <GithubIcon className="h-4 w-4" /> View the source
            </a>
          </div>

          {study.demo ? (
            <p className="mt-3 font-mono text-[0.72rem] leading-5 text-muted-foreground">
              Live app: <span className="text-foreground">{study.demo}</span>
              {study.demoNote ? ` · ${study.demoNote}` : ''}
            </p>
          ) : (
            <p className="mt-3 max-w-2xl text-[0.9rem] leading-6 text-muted-foreground">
              {study.status.tone === 'design'
                ? 'There is nothing to host: this repository holds architecture documents and decision records, not running code.'
                : 'This milestone has no deployed app. Run it locally from the repository with the steps in its README.'}
            </p>
          )}

          {study.image && (
            <figure className="brut mt-8 bg-card p-2.5 shadow-hard">
              {study.imageMobile ? (
                <div className="relative aspect-[3/4] overflow-hidden bg-secondary sm:hidden">
                  <Image
                    src={study.imageMobile.src}
                    alt={study.imageMobile.alt}
                    fill
                    sizes="92vw"
                    className="object-cover object-top"
                  />
                </div>
              ) : null}
              <div
                className={
                  study.imageMobile
                    ? 'relative hidden aspect-[16/10] overflow-hidden bg-secondary sm:block'
                    : 'relative aspect-[16/10] overflow-hidden bg-secondary'
                }
              >
                <Image
                  src={study.image.src}
                  alt={study.image.alt}
                  fill
                  sizes="(max-width: 1024px) 92vw, 1100px"
                  className="object-cover object-top"
                />
              </div>
              <figcaption className="mt-2.5 flex items-center justify-between gap-3 border-t-[3px] border-foreground pt-2.5 font-mono text-[0.68rem] leading-5 tracking-[0.06em] text-muted-foreground">
                <span className="uppercase tracking-[0.16em] text-foreground">{study.name}, running</span>
                <span className="hidden truncate sm:inline">{study.demo?.replace('https://', '')}</span>
                <span className="uppercase tracking-[0.16em] sm:hidden">Live</span>
              </figcaption>
            </figure>
          )}

          <dl className="mt-8 grid gap-0 border-t-2 border-foreground/30 sm:grid-cols-3">
            {[
              { term: 'Status', value: study.status.note },
              { term: 'Repository', value: study.repo.replace('https://github.com/', '') },
              { term: 'Hosted app', value: study.demo ? 'Yes, see above' : 'None yet' },
            ].map((row) => (
              <div
                key={row.term}
                className="border-b-2 border-foreground/30 py-3 sm:border-b-0 sm:border-r-2 sm:px-4 sm:first:pl-0 sm:last:border-r-0"
              >
                <dt className="label text-muted-foreground">{row.term}</dt>
                <dd className="mt-1 font-mono text-[0.78rem] leading-5">{row.value}</dd>
              </div>
            ))}
          </dl>
        </header>

        <section className="mt-14 grid gap-10 lg:grid-cols-[0.4fr_1fr] lg:gap-14">
          <div>
            <p className="label text-accent">01 / The problem</p>
            <h2 className="mt-3 font-display text-[1.6rem] font-extrabold uppercase leading-[0.95] tracking-[-0.03em]">
              Why it exists
            </h2>
          </div>
          <div className="space-y-4">
            {study.problem.map((paragraph) => (
              <p key={paragraph} className="text-[1.02rem] leading-8 text-muted-foreground">
                {paragraph}
              </p>
            ))}
          </div>
        </section>

        <section className="mt-14 grid gap-10 lg:grid-cols-[0.4fr_1fr] lg:gap-14">
          <div>
            <p className="label text-accent">02 / How it works</p>
            <h2 className="mt-3 font-display text-[1.6rem] font-extrabold uppercase leading-[0.95] tracking-[-0.03em]">
              The mechanism
            </h2>
          </div>
          <div>
            <Mechanism stages={study.mechanism.stages} note={study.mechanism.note} />
            <div className="mt-8 flex flex-col gap-6">
              {study.how.map((item) => (
                <div key={item.title} className="border-l-[3px] border-foreground pl-4">
                  <h3 className="font-display text-[1.05rem] font-extrabold uppercase tracking-[-0.01em]">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-[0.97rem] leading-7 text-muted-foreground">{item.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="mt-14 grid gap-10 lg:grid-cols-[0.4fr_1fr] lg:gap-14">
          <div>
            <p className="label text-accent">03 / Stack</p>
            <h2 className="mt-3 font-display text-[1.6rem] font-extrabold uppercase leading-[0.95] tracking-[-0.03em]">
              What it runs on
            </h2>
          </div>
          <dl className="border-t-[3px] border-foreground">
            {study.stack.map((group) => (
              <div
                key={group.area}
                className="grid gap-2 border-b-2 border-foreground/30 py-4 sm:grid-cols-[9rem_1fr] sm:gap-5"
              >
                <dt className="label pt-1 text-accent">{group.area}</dt>
                <dd className="flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <span key={item} className="chip bg-card">
                      {item}
                    </span>
                  ))}
                </dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="mt-14 grid gap-10 lg:grid-cols-[0.4fr_1fr] lg:gap-14">
          <div>
            <p className="label text-accent">04 / Status</p>
            <h2 className="mt-3 font-display text-[1.6rem] font-extrabold uppercase leading-[0.95] tracking-[-0.03em]">
              Where it actually is
            </h2>
          </div>
          <div>
            <ul className="flex flex-col gap-4">
              {study.statusDetail.map((line) => (
                <li key={line} className="flex gap-3 text-[0.98rem] leading-7 text-muted-foreground">
                  <span aria-hidden="true" className="mt-2.5 h-2.5 w-2.5 shrink-0 bg-accent" />
                  <span>{line}</span>
                </li>
              ))}
            </ul>
            <div className="mt-7 flex flex-wrap gap-2">
              {study.docs.map((doc) => (
                <a
                  key={doc.href}
                  href={doc.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="chip bg-card transition-colors hover:bg-primary hover:text-background"
                >
                  {doc.label} <ArrowUpRight className="h-3 w-3" />
                </a>
              ))}
            </div>
          </div>
        </section>

        <nav className="mt-16 flex flex-col gap-3 border-t-[3px] border-foreground pt-8 sm:flex-row sm:items-center sm:justify-between">
          <Link
            href="/work"
            className="label inline-flex min-h-11 items-center gap-2 text-muted-foreground transition-colors hover:text-accent"
          >
            <ArrowLeft className="h-4 w-4" /> All case studies
          </Link>
          <Link
            href={`/work/${next.slug}`}
            className="label inline-flex min-h-11 items-center gap-2 border-[3px] border-foreground bg-card px-4 transition-colors hover:bg-primary hover:text-background"
          >
            Next: {next.name} <ArrowUpRight className="h-4 w-4" />
          </Link>
        </nav>
      </div>
    </main>
  )
}
