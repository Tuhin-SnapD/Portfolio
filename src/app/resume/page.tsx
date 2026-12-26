import { Metadata } from 'next'
import Image from 'next/image'
import { Download, ArrowUpRight } from 'lucide-react'
import { BreadcrumbJsonLd } from '@/components/structured-data'

export const metadata: Metadata = {
  title: 'Resume',
  description:
    'Resume of Tuhin Chakrabarty: Software Engineer 2 at PayU and previously Bank of America, backend and distributed systems in Bengaluru, with the PDF to download.',
  alternates: { canonical: '/resume' },
  openGraph: {
    type: 'profile',
    siteName: 'Tuhin Chakrabarty',
    locale: 'en_US',
    url: '/resume',
    title: 'Resume | Tuhin Chakrabarty',
    description:
      'Software Engineer 2 at PayU and previously Bank of America. Backend and distributed systems, Bengaluru. The full resume as a PDF.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Resume | Tuhin Chakrabarty',
    description:
      'Software Engineer 2 at PayU and previously Bank of America. Backend and distributed systems, Bengaluru. The full resume as a PDF.',
  },
}

const roles = [
  {
    company: 'PayU',
    title: 'Software Engineer 2',
    period: 'Dec 2025 – Present',
    summary:
      'Leading PRISM 2.0, a multi-tenant financial intelligence platform for large-scale SMS ingestion and analysis.',
    details:
      'Own architecture and reliability across encrypted data pipelines, isolated processing, event-driven services, and cloud deployments.',
  },
  {
    company: 'Bank of America',
    title: 'Software Engineer 1',
    period: 'Jul 2023 – Nov 2025',
    summary: 'Built low-latency C++ and Python services for the Apex/Martini Global Repo Trading Platform.',
    details:
      'Designed an internal Python/Tornado support platform and a React + Flask regression framework that cut manual QA effort by about 90%. Received two Global Gold Recognition Awards.',
  },
  {
    company: 'Pantech ProEd',
    title: 'Student Intern',
    period: 'Jan 2022 – Jun 2023',
    summary: 'Worked across Python, machine learning, data pipelines, computer vision, and edge deployment.',
    details:
      'Projects included model development, Excel automation, SQL/NoSQL work, Tableau and Power BI reports, and Raspberry Pi deployment.',
  },
  {
    company: 'Able',
    title: 'Django Developer',
    period: 'Feb 2022 – Apr 2022',
    summary: 'Built a lead-management application using Django, Python, Jinja, Tailwind CSS, and SQLite.',
    details: 'Added analytics workflows to qualify and track incoming leads.',
  },
  {
    company: 'Foxmula',
    title: 'JavaScript Developer',
    period: 'Nov 2021 – Jan 2022',
    summary: 'Built a real-time group chat app with Socket.IO and Node.js.',
    details: 'Supported anonymous multi-room conversations for concurrent users.',
  },
]

export default function ResumePage() {
  return (
    <main className="min-h-screen pt-28 pb-20 sm:pt-36">
      <BreadcrumbJsonLd
        trail={[
          { name: 'Home', path: '/' },
          { name: 'Resume', path: '/resume' },
        ]}
      />
      <div className="section-shell">
        <header className="grid gap-8 border-b border-border pb-10 sm:grid-cols-[1fr_auto] sm:items-end">
          <div>
            <p className="eyebrow">Experience & selected work</p>
            <h1 className="section-heading mt-5">Resume.</h1>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-muted-foreground">
              Backend and distributed systems engineer at PayU, based in Bengaluru.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm">
              <a href="mailto:tuhinchakrabarty14@gmail.com" className="text-link">
                tuhinchakrabarty14@gmail.com
              </a>
              <a href="https://github.com/Tuhin-SnapD" target="_blank" rel="noopener noreferrer" className="text-link">
                GitHub <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
              <a
                href="https://www.linkedin.com/in/tuhin-chakrabarty-1074aa19b/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-link"
              >
                LinkedIn <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
          <div className="flex flex-col items-start gap-2 sm:items-end">
            <a
              href="/Tuhin_Chakrabarty_Resume.pdf"
              download
              className="inline-flex min-h-12 items-center justify-center gap-2 bg-primary px-5 font-semibold text-primary-foreground hover:bg-foreground hover:text-background"
            >
              <Download className="h-4 w-4" /> Download PDF
            </a>
            <p className="text-sm text-muted-foreground">Last updated December 2026</p>
          </div>
        </header>

        <section className="mt-10" aria-labelledby="resume-preview-heading">
          <div className="flex flex-wrap items-baseline justify-between gap-3 border-b border-border pb-3">
            <h2 id="resume-preview-heading" className="eyebrow">
              The PDF
            </h2>
            <p className="text-sm text-muted-foreground">Read it here, or download it above</p>
          </div>
          <div className="mt-5 border-[3px] border-foreground bg-card p-3 sm:p-5">
            <a
              href="/Tuhin_Chakrabarty_Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="mx-auto block max-w-[820px]"
              aria-label="Open the resume PDF in a new tab"
            >
              <Image
                src="/images/resume/page-1.webp"
                alt="Page one of Tuhin Chakrabarty's resume: summary, experience at PayU and Bank of America, education, the ReconAI, ShardX and CodeMind projects, merged open-source work, and technical skills."
                width={909}
                height={1287}
                className="h-auto w-full border border-border"
                priority
              />
            </a>
            <p className="mt-3 text-center text-sm text-muted-foreground">
              Page one of one. Click the page, or use Download PDF above, to get the file.
            </p>
          </div>
        </section>

        <section className="mt-12 grid gap-12 lg:grid-cols-[0.7fr_1.3fr] lg:gap-24">
          <div>
            <p className="eyebrow">Profile</p>
            <p className="mt-4 text-lg leading-8">
              I build backend services and distributed systems with Python and C++, and work across React, SQL, Kafka,
              AWS, and cloud delivery.
            </p>
            <div className="mt-8 border-t border-border pt-5 text-sm leading-7 text-muted-foreground">
              <p>B.Tech, Computer Science & Engineering</p>
              <p>Vellore Institute of Technology · 2019 – 2023</p>
              <p>GPA 8.6 / 10 · Merit Scholarship</p>
            </div>
          </div>
          <div>
            <p className="eyebrow mb-4">Career</p>
            <div className="border-t border-border">
              {roles.map((role, index) => (
                <details key={role.company} open={index === 0} className="group border-b border-border py-5">
                  <summary className="flex min-h-12 cursor-pointer list-none flex-col justify-center gap-2 sm:flex-row sm:items-center sm:justify-between">
                    <span>
                      <span className="font-semibold">{role.title}</span> <span className="text-primary">·</span>{' '}
                      {role.company}
                    </span>
                    <span className="text-sm tabular-nums text-muted-foreground">{role.period}</span>
                  </summary>
                  <p className="mt-3 max-w-2xl leading-7 text-muted-foreground">
                    {role.summary} {role.details}
                  </p>
                </details>
              ))}
            </div>
            <div className="mt-10 border-t border-border pt-7">
              <p className="eyebrow">Selected projects</p>
              <ul className="mt-4 flex flex-col items-start gap-4">
                <li>
                  <span className="font-semibold">ReconAI</span>
                  <span className="text-muted-foreground"> · payments ledger in Python and FastAPI</span>
                  <span className="mt-1 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm">
                    <a
                      href="https://github.com/Tuhin-SnapD/reconai"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-link"
                    >
                      Code <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  </span>
                </li>
                <li>
                  <span className="font-semibold">ShardX</span>
                  <span className="text-muted-foreground"> · distributed search engine in Go</span>
                  <span className="mt-1 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm">
                    <a
                      href="https://github.com/Tuhin-SnapD/shardx"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-link"
                    >
                      Code <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  </span>
                </li>
                <li>
                  <span className="font-semibold">CodeMind</span>
                  <span className="text-muted-foreground"> · codebase intelligence with citations</span>
                  <span className="mt-1 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm">
                    <a
                      href="https://tuhin-snapd-codemind.hf.space/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-link"
                    >
                      Live demo <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                    <a
                      href="https://github.com/Tuhin-SnapD/codemind"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-link"
                    >
                      Code <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </section>
      </div>
    </main>
  )
}
