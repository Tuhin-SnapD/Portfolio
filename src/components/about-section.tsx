import Image from 'next/image'
import { ArrowUpRight } from 'lucide-react'

const timeline = [
  {
    index: '01',
    period: '2025 — Present',
    role: 'Software Engineer 2',
    place: 'PayU',
    note: 'Financial intelligence platforms: multi-tenant architecture, secure data processing, large-scale ingestion, and the backend services behind them.',
  },
  {
    index: '02',
    period: '2023 — 2025',
    role: 'Software Engineer',
    place: 'Bank of America',
    note: 'Backend engineering on trading-platform infrastructure: C++ and Python services and internal automation.',
  },
  {
    index: '03',
    period: '2019 — 2023',
    role: 'B.Tech, Computer Science',
    place: 'VIT Vellore',
    note: 'GPA 8.6/10.',
  },
]

export function AboutSection() {
  return (
    <section id="about" className="editorial-rule py-20 sm:py-28">
      <div className="section-shell">
        <div className="grid gap-14 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
          <div>
            <p className="mono-label">01 / Background</p>
            <figure className="mt-8 max-w-sm border border-border bg-card p-2.5">
              <div className="relative aspect-[4/5] overflow-hidden bg-secondary">
                <Image
                  src="/images/tuhin.jpg"
                  alt="Tuhin Chakrabarty"
                  fill
                  sizes="(max-width: 1024px) 90vw, 30vw"
                  className="object-cover"
                />
              </div>
              <figcaption className="flex items-center justify-between px-1 pb-1 pt-2.5 text-[0.68rem] font-medium uppercase tracking-[0.16em] text-muted-foreground">
                <span>Tuhin Chakrabarty</span>
                <span>Bengaluru, India</span>
              </figcaption>
            </figure>
            <p className="mt-8 max-w-md leading-7 text-muted-foreground">
              Away from the day job, I write Byte &amp; Tell — a learn-in-public series where I break down how the systems I build actually work. There is usually a side project in Go, Rust or Python on the stove.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-6">
              <a className="text-link" href="/about">More about me <ArrowUpRight className="h-4 w-4" /></a>
              <a className="text-link" href="/resume">Full resume <ArrowUpRight className="h-4 w-4" /></a>
            </div>
          </div>

          <div>
            <h2 className="section-heading">Where I&apos;ve worked.</h2>
            <div className="mt-10 border-t border-border">
              {timeline.map((item) => (
                <article key={item.index} className="group grid gap-2 border-b border-border py-6 sm:grid-cols-[3.5rem_8.5rem_1fr] sm:gap-6">
                  <p className="mono-label pt-1.5">{item.index}</p>
                  <p className="pt-1 text-sm tabular-nums text-muted-foreground">{item.period}</p>
                  <div>
                    <h3 className="text-2xl">
                      {item.role} <span className="text-primary">·</span> {item.place}
                    </h3>
                    <p className="mt-2 max-w-xl text-sm leading-6 text-muted-foreground">{item.note}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
