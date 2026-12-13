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
    <svg viewBox="0 0 300 86" className="h-auto w-full" role="img" aria-label="Abstract diagram of a distributed system: an ingest node fanning out to shards, a ledger, and reconciliation">
      {edges.map(([a, b], i) => (
        <line
          key={i}
          x1={nodes[a].x} y1={nodes[a].y} x2={nodes[b].x} y2={nodes[b].y}
          stroke="currentColor" strokeOpacity="0.28" strokeWidth="1"
          className="topology-edge" style={{ animationDelay: `${i * 0.9}s` }}
        />
      ))}
      {nodes.map((n, i) => (
        <g key={n.id}>
          <circle cx={n.x} cy={n.y} r="4.5" className="fill-background" stroke="currentColor" strokeWidth="1.4" />
          <circle cx={n.x} cy={n.y} r="2" className={i === 3 ? 'fill-primary' : 'fill-foreground'} />
          <text x={n.x + 8} y={n.y + 3.5} className="fill-muted-foreground" fontSize="7" fontFamily="ui-monospace, monospace">{n.id}</text>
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
    <section id="home" className="relative overflow-hidden pt-28 pb-16 sm:pt-36 sm:pb-24">
      <div aria-hidden="true" className="tech-grid pointer-events-none absolute inset-0" />
      <div className="section-shell relative">
        <div className="grid gap-14 lg:grid-cols-[1.5fr_0.5fr] lg:gap-16">
          <div>
            <p className="mono-label mb-8">Software Engineer 2 @ PayU — Bengaluru, India</p>
            <h1 className="font-display max-w-4xl text-[3.4rem] leading-[1.04] tracking-[-0.055em] sm:text-7xl lg:text-[5.9rem]">
              <span className="mb-5 block text-base font-normal uppercase tracking-[0.18em] text-muted-foreground sm:mb-7 sm:text-lg">Tuhin Chakrabarty</span>
              Engineering systems<br className="hidden sm:block" /> beyond the <span className="text-primary">happy path</span>.
            </h1>
            <p className="mt-8 max-w-xl text-lg leading-8 text-muted-foreground">
              I&apos;m a software engineer working across backend infrastructure, distributed systems and financial technology. I enjoy building systems where reliability, scale and correctness actually matter.
            </p>
            <ul className="mt-10 flex flex-wrap items-center gap-x-7 gap-y-3">
              {links.map(({ label, href, icon: Icon, download }) => (
                <li key={label}>
                  <a
                    href={href}
                    {...(download ? { download: true } : { target: '_blank', rel: 'noopener noreferrer' })}
                    className="group inline-flex min-h-11 items-center gap-2 border-b border-transparent pb-1 text-sm font-semibold transition-colors hover:border-primary hover:text-primary"
                  >
                    <Icon className="h-4 w-4 text-muted-foreground transition-colors group-hover:text-primary" />
                    {label}
                    <ArrowUpRight className="h-3.5 w-3.5 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary" />
                  </a>
                </li>
              ))}
            </ul>
            <p className="mt-10 flex items-center gap-2.5 text-sm text-muted-foreground">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
              </span>
              Open to interesting engineering conversations — Bengaluru, India
            </p>
          </div>

          <aside className="hidden self-end border border-border bg-card/60 p-5 lg:block">
            <p className="mono-label mb-4">fig. 01</p>
            <div className="text-foreground">
              <Topology />
            </div>
            <p className="mt-4 border-t border-border pt-3 text-xs leading-5 text-muted-foreground">
              The shape of most things I build: events in, state you can replay, discrepancies you can explain.
            </p>
          </aside>
        </div>
      </div>
    </section>
  )
}
