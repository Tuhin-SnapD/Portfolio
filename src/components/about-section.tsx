import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'

const timeline = [
  {
    index: '01',
    period: '2025 – Present',
    role: 'Software Engineer 2',
    place: 'PayU',
    note: 'Financial intelligence platforms: multi-tenant architecture, secure data processing, large-scale ingestion, and the backend services behind them.',
  },
  {
    index: '02',
    period: '2023 – 2025',
    role: 'Software Engineer',
    place: 'Bank of America',
    note: 'Backend engineering on trading-platform infrastructure: C++ and Python services and internal automation.',
  },
  {
    index: '03',
    period: '2019 – 2023',
    role: 'B.Tech, Computer Science',
    place: 'VIT Vellore',
    note: 'GPA 8.6/10.',
  },
]

export function AboutSection() {
  return (
    <section id="about" className="scroll-mt-28 border-t-[3px] border-foreground py-16 sm:py-24">
      <div className="section-shell">
        <div className="flex flex-col gap-4 border-b-[3px] border-foreground pb-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="label text-accent">01 / Background</p>
            <h2 className="section-heading mt-4">Where I&apos;ve worked.</h2>
          </div>
          <p className="label text-muted-foreground">Bengaluru, India</p>
        </div>

        <div className="mt-12 grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <div>
            <p className="max-w-md text-[1.02rem] leading-8 text-muted-foreground">
              Away from the day job, I write Byte &amp; Tell · a learn-in-public series where I break down how the
              systems I build actually work. There is usually a side project in Go, Rust or Python on the stove.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/about"
                className="push brut inline-flex min-h-11 items-center gap-2 bg-card px-4 label text-foreground transition-colors hover:bg-primary hover:text-background"
              >
                More about me <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
              <Link
                href="/resume"
                className="push brut inline-flex min-h-11 items-center gap-2 bg-card px-4 label text-foreground transition-colors hover:bg-primary hover:text-background"
              >
                Full resume <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>

          <div>
            {timeline.map((item) => (
              <article
                key={item.index}
                className="grid gap-2 border-b-2 border-foreground/30 py-6 sm:grid-cols-[2.5rem_8.5rem_1fr] sm:gap-6"
              >
                <p className="label pt-1 text-accent">{item.index}</p>
                <p className="label pt-1 text-muted-foreground">{item.period}</p>
                <div>
                  <h3 className="font-display text-[1.45rem] font-extrabold uppercase leading-[1.05] tracking-[-0.03em]">
                    {item.role} <span className="text-primary">·</span> {item.place}
                  </h3>
                  <p className="mt-2 max-w-xl text-[0.95rem] leading-7 text-muted-foreground">{item.note}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
