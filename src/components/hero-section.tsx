import Image from 'next/image'
import { ArrowUpRight, Download, Github, Linkedin, Mail } from 'lucide-react'
import { HackerRankIcon } from '@/components/icons'

const nodes = [
  { id: 'ingest', x: 30, y: 38 },
  { id: 'shard-01', x: 118, y: 18 },
  { id: 'shard-02', x: 118, y: 66 },
  { id: 'ledger', x: 200, y: 42 },
  { id: 'recon', x: 268, y: 16 },
  { id: 'audit', x: 268, y: 68 },
]
const edges: Array<[number, number]> = [[0, 1], [0, 2], [1, 3], [2, 3], [3, 4], [3, 5], [1, 2]]

function Topology() {
  return (
    <svg
      viewBox="0 0 300 86"
      className="h-auto w-full"
      role="img"
      aria-label="Abstract diagram of a distributed system: an ingest node fanning out to shards, a ledger, and reconciliation"
    >
      {edges.map(([a, b], i) => (
        <line
          key={i}
          x1={nodes[a].x} y1={nodes[a].y} x2={nodes[b].x} y2={nodes[b].y}
          stroke="currentColor" strokeOpacity="0.35" strokeWidth="1.5"
          className="topology-edge" style={{ animationDelay: `${i * 0.9}s` }}
        />
      ))}
      {nodes.map((n, i) => (
        <g key={n.id}>
          <rect x={n.x - 4} y={n.y - 4} width="8" height="8" className="fill-background" stroke="currentColor" strokeWidth="1.5" />
          <rect x={n.x - 1.5} y={n.y - 1.5} width="3" height="3" className={i === 3 ? 'fill-accent' : 'fill-foreground'} />
          <text x={n.x + 9} y={n.y + 3.5} className="fill-muted-foreground" fontSize="7" fontFamily="var(--font-mono), monospace">{n.id}</text>
        </g>
      ))}
    </svg>
  )
}

const links = [
  { label: 'GitHub', href: 'https://github.com/Tuhin-SnapD', icon: Github },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/tuhin-chakrabarty-1074aa19b/', icon: Linkedin },
  { label: 'HackerRank', href: 'https://www.hackerrank.com/profile/tuhinchakrabart1', icon: HackerRankIcon },
  { label: 'Email', href: 'mailto:tuhinchakrabarty14@gmail.com', icon: Mail },
  { label: 'Resume', href: '/Tuhin_Chakrabarty_Resume.pdf', icon: Download, download: true },
]

export function HeroSection() {
  return (
    <section id="home" className="relative scroll-mt-28 overflow-hidden pt-[7.5rem] pb-16 sm:pt-[9rem] sm:pb-24">
      <div aria-hidden="true" className="blueprint pointer-events-none absolute inset-0 opacity-70" />
      <div className="section-shell relative">
        <div className="grid gap-12 lg:grid-cols-[1fr_360px] lg:items-start lg:gap-14">
          <div>
            <p className="sticker -rotate-1">Software Engineer 2 @ PayU — Bengaluru, India</p>

            <h1 className="mt-7">
              <span className="block font-display text-[clamp(2.7rem,7vw,5.6rem)] font-extrabold uppercase leading-[0.84] tracking-[-0.045em]">
                <span className="block">Tuhin</span>
                <span className="block">Chakrabarty<span className="text-primary">.</span></span>
              </span>
              <span className="mt-6 block max-w-2xl text-balance font-display text-[clamp(1.35rem,2.5vw,2.05rem)] font-bold leading-[1.12] tracking-[-0.02em]">
                Engineering systems beyond the <mark>happy path</mark>.
              </span>
            </h1>

            <p className="mt-7 max-w-xl text-[1.02rem] leading-8 text-muted-foreground">
              I&apos;m a software engineer working across backend infrastructure, distributed systems and financial
              technology. I enjoy building systems where reliability, scale and correctness actually matter.
            </p>

            <ul className="mt-8 flex flex-wrap gap-3.5">
              {links.map(({ label, href, icon: Icon, download }) => (
                <li key={label}>
                  <a
                    href={href}
                    {...(download ? { download: true } : { target: '_blank', rel: 'noopener noreferrer' })}
                    className="push brut inline-flex min-h-11 items-center gap-2 bg-card px-3.5 label text-foreground transition-colors hover:bg-primary hover:text-background"
                  >
                    <Icon className="h-4 w-4" />
                    {label}
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </li>
              ))}
            </ul>

            <p className="mt-8 flex items-center gap-3 label text-muted-foreground">
              <span className="h-2.5 w-2.5 shrink-0 animate-pulse bg-accent" aria-hidden="true" />
              Open to interesting engineering conversations — Bengaluru, India
            </p>
          </div>

          <div className="flex flex-col gap-6">
            <figure className="brut group relative bg-card p-2.5 shadow-hard-accent">
              <span className="absolute -left-3 -top-3 z-10 border-[3px] border-foreground bg-accent px-2 py-0.5 label text-background">
                Fig. 01
              </span>
              <div className="relative aspect-[4/5] overflow-hidden bg-secondary">
                <Image
                  src="/images/tuhin.jpg"
                  alt="Tuhin Chakrabarty"
                  fill
                  priority
                  sizes="(max-width: 1024px) 90vw, 360px"
                  className="object-cover grayscale-[85%] contrast-[1.06] transition-[filter] duration-500 group-hover:grayscale-0"
                />
              </div>
              <figcaption className="mt-2.5 flex items-center justify-between gap-2 border-t-[3px] border-foreground pt-2.5 label text-muted-foreground">
                <span className="text-foreground">Tuhin Chakrabarty</span>
                <span>Bengaluru, India</span>
              </figcaption>
            </figure>

            <aside className="brut hidden bg-card p-4 lg:block">
              <p className="label mb-3 text-accent">Fig. 02</p>
              <div className="text-foreground">
                <Topology />
              </div>
              <p className="mt-3 border-t-2 border-foreground/40 pt-3 text-xs leading-5 text-muted-foreground">
                The shape of most things I build: events in, state you can replay, discrepancies you can explain.
              </p>
            </aside>
          </div>
        </div>
      </div>
    </section>
  )
}
