import { Metadata } from 'next'
import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { BreadcrumbJsonLd, ProfilePageJsonLd } from '@/components/structured-data'
import { PERSON, SITE_URL } from '@/lib/site'

export const metadata: Metadata = {
  title: { absolute: 'About Tuhin Chakrabarty | Software Engineer 2 at PayU, Bengaluru' },
  description:
    'About Tuhin Chakrabarty, a software engineer in Bengaluru. Software Engineer 2 at PayU working on backend, distributed systems and payment infrastructure.',
  alternates: { canonical: '/about' },
  openGraph: {
    type: 'profile',
    siteName: 'Tuhin Chakrabarty',
    locale: 'en_US',
    firstName: PERSON.givenName,
    lastName: PERSON.familyName,
    username: 'Tuhin-SnapD',
    url: `${SITE_URL}/about`,
    title: 'About Tuhin Chakrabarty | Software Engineer 2 at PayU, Bengaluru',
    description:
      'About Tuhin Chakrabarty, a software engineer in Bengaluru. Software Engineer 2 at PayU working on backend, distributed systems and payment infrastructure.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'About Tuhin Chakrabarty | Software Engineer 2 at PayU, Bengaluru',
    description:
      'About Tuhin Chakrabarty, a software engineer in Bengaluru. Software Engineer 2 at PayU working on backend, distributed systems and payment infrastructure.',
  },
}

const elsewhere = [
  { label: 'GitHub', href: PERSON.github, note: 'code, including everything described below' },
  { label: 'LinkedIn', href: PERSON.linkedin, note: 'work history and Byte & Tell' },
  { label: 'HackerRank', href: PERSON.hackerrank, note: 'practice problems' },
]

export default function AboutPage() {
  return (
    <main className="min-h-screen pt-28 pb-20 sm:pt-36">
      <BreadcrumbJsonLd
        trail={[
          { name: 'Home', path: '/' },
          { name: 'About Tuhin Chakrabarty', path: '/about' },
        ]}
      />
      <ProfilePageJsonLd />
      <div className="section-shell">
        <header className="grid gap-8 border-b border-border pb-10 sm:grid-cols-[1fr_auto] sm:items-end">
          <div>
            <p className="eyebrow">Background</p>
            <h1 className="section-heading mt-5">About Tuhin Chakrabarty.</h1>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-muted-foreground">
              Software engineer in Bengaluru. I build backend systems for financial products, mostly the parts nobody
              notices while they are working.
            </p>
          </div>
          <Link href="/resume" className="text-link">
            Resume <ArrowUpRight className="h-4 w-4" />
          </Link>
        </header>

        <div className="mt-12 grid gap-12 lg:grid-cols-[0.7fr_1.3fr] lg:gap-24">
          <aside className="text-sm leading-7 text-muted-foreground">
            <p className="eyebrow">At a glance</p>
            <div className="mt-4 border-t border-border pt-5">
              <p className="text-foreground">Tuhin Chakrabarty</p>
              <p>Software Engineer 2, PayU</p>
              <p>Bengaluru, Karnataka, India</p>
              <p>B.Tech, Computer Science, VIT Vellore, 2019 to 2023</p>
              <p>GPA 8.6 / 10</p>
            </div>
            <div className="mt-8 border-t border-border pt-5">
              <p className="eyebrow">Elsewhere</p>
              <ul className="mt-4 flex flex-col gap-3">
                {elsewhere.map((item) => (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-foreground transition-colors hover:text-primary"
                    >
                      {item.label} <ArrowUpRight className="h-3 w-3" />
                    </a>
                    <span className="block text-xs">{item.note}</span>
                  </li>
                ))}
              </ul>
            </div>
          </aside>

          <article className="max-w-2xl">
            <p className="text-lg leading-8">
              I&apos;m Tuhin Chakrabarty, a software engineer in Bengaluru. I currently work as a Software Engineer 2 at
              PayU, where I build backend systems for financial products.
            </p>
            <p className="mt-5 leading-8 text-muted-foreground">
              Most of my work sits in the part of a system nobody notices when it is working: ingestion that has to keep
              up, tenant boundaries that have to hold, reconciliation that has to still be explainable months later. I
              like that kind of problem. Reliability, scale and correctness are not abstract words to me. They are the
              difference between a payment that lands and one a support queue has to untangle.
            </p>

            <h2 className="mt-12 text-2xl">What I work on.</h2>
            <p className="mt-4 leading-8 text-muted-foreground">
              At PayU I work on financial intelligence platforms: multi-tenant architecture, secure data processing and
              large-scale ingestion. That includes PRISM 2.0, a platform that ingests SMS traffic at volume, encrypts
              it, and runs ML-driven analysis over the result, and a consent platform for the Account Aggregator
              framework, which is a regulatory product where a wrong state transition is a compliance problem rather
              than a bug.
            </p>
            <p className="mt-4 leading-8 text-muted-foreground">
              Before that I was at Bank of America, in Global Markets technology at GIFT City. I built low-latency C++
              and Python services for the Apex/Martini repo trading platform, designed Optimus, a Python and Tornado
              support-automation platform with RASA NLU that replaced licensed third-party tooling, and built a React
              and Flask regression framework that cut manual QA effort by roughly 90%. That one earned a 2x Global Gold
              Recognition Award.
            </p>

            <h2 className="mt-12 text-2xl">How I work.</h2>
            <p className="mt-4 leading-8 text-muted-foreground">
              My default stack is Python with FastAPI, Django or Flask, then Kafka, Redis, PostgreSQL, Docker,
              Kubernetes and AWS, with React and Next.js when something needs a face. I care more about whether a system
              can be reasoned about at 2am than about how clever it looks in a design review. That usually means boring
              choices made deliberately: one obvious way for an event to be written, one place where money moves, replay
              instead of guesswork when something looks wrong.
            </p>
            <p className="mt-4 leading-8 text-muted-foreground">
              I write things down. When I ship something non-obvious I usually write about how it works, because the
              explanation is the test of whether I actually understood it.
            </p>

            <h2 className="mt-12 text-2xl">Outside the day job.</h2>
            <p className="mt-4 leading-8 text-muted-foreground">
              I write Byte &amp; Tell, a learn-in-public series on LinkedIn where I break down how the systems I build
              actually work: idempotency keys in payments, the expensive bugs, the parts of the stack that are easy to
              get wrong. It started as notes to myself and turned into the most useful thing I do for my own
              understanding.
            </p>
            <p className="mt-4 leading-8 text-muted-foreground">
              I also build things to learn a shape of problem I have not worked on before. ShardX is a distributed
              search engine in Go, built around sharding, replicated indexing and fault-tolerant query fan-out. Paisa-rs
              is a payments ledger in Rust with an immutable double-entry core, gateway reconciliation against bank
              settlements, and deterministic replay of financial history. CodeMind pins a Git repository to a commit and
              answers questions about files, symbols and relationships with Tree-sitter parsing, so the answer points at
              exact source instead of a guess. ReconAI and PricePilot were the same instinct in different domains: a
              system should be able to explain its own decisions. NewsMelt and Smart Todo were earlier experiments with
              NLP that taught me how much of that work is data cleaning.
            </p>

            <h2 className="mt-12 text-2xl">What I&apos;m doing now.</h2>
            <p className="mt-4 leading-8 text-muted-foreground">
              I&apos;m a Software Engineer 2 at PayU in Bengaluru, working on secure, multi-tenant financial platforms.
              I&apos;m interested in backend and platform engineering where correctness matters, particularly payments,
              ledgers and the infrastructure underneath them, and I&apos;m open to conversations about roles that fit
              that.
            </p>
            <p className="mt-4 leading-8 text-muted-foreground">
              If you want the short version, the{' '}
              <Link href="/resume" className="text-link">
                resume
              </Link>{' '}
              is here. If you want the code, it is on{' '}
              <a href={PERSON.github} target="_blank" rel="noopener noreferrer" className="text-link">
                GitHub
              </a>
              . If you want to talk,{' '}
              <a href={`mailto:${PERSON.email}`} className="text-link">
                email
              </a>{' '}
              is fastest.
            </p>
          </article>
        </div>
      </div>
    </main>
  )
}
