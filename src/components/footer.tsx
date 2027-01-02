import Link from 'next/link'
import { ArrowUpRight, Mail } from 'lucide-react'
import { GithubIcon, HackerRankIcon, LinkedinIcon } from '@/components/icons'

const profiles = [
  { label: 'GitHub', href: 'https://github.com/Tuhin-SnapD', icon: GithubIcon },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/tuhin-chakrabarty-1074aa19b/', icon: LinkedinIcon },
  { label: 'HackerRank', href: 'https://www.hackerrank.com/profile/tuhinchakrabart1', icon: HackerRankIcon },
  { label: 'Email', href: 'mailto:tuhinchakrabarty14@gmail.com', icon: Mail },
]

export function Footer() {
  return (
    <footer className="border-t-[3px] border-foreground bg-card py-12">
      <div className="section-shell">
        <div className="grid gap-10 sm:grid-cols-[1fr_auto] sm:items-end">
          <div>
            <p className="font-display text-[1.5rem] font-extrabold uppercase leading-none tracking-[-0.03em]">
              Tuhin Chakrabarty<span className="text-accent">.</span>
            </p>
            <p className="mt-3 max-w-lg text-[0.95rem] leading-7 text-muted-foreground">
              Software Engineer 2 at PayU, working across backend infrastructure, distributed systems and financial
              technology.
            </p>
          </div>
          <ul className="flex flex-wrap items-center gap-x-5 gap-y-1">
            <li>
              <Link
                href="/about"
                className="label inline-flex min-h-11 items-center text-muted-foreground transition-colors hover:text-accent"
              >
                About
              </Link>
            </li>
            <li>
              <Link
                href="/work"
                className="label inline-flex min-h-11 items-center text-muted-foreground transition-colors hover:text-accent"
              >
                Work
              </Link>
            </li>
            <li>
              <Link
                href="/blog"
                className="label inline-flex min-h-11 items-center text-muted-foreground transition-colors hover:text-accent"
              >
                Writing
              </Link>
            </li>
            <li>
              <a
                href="https://tuhin.runs-at.dev"
                target="_blank"
                rel="noopener noreferrer"
                className="label inline-flex min-h-11 items-center gap-1.5 text-muted-foreground transition-colors hover:text-accent"
              >
                Console
                <ArrowUpRight className="h-3 w-3" />
              </a>
            </li>
            {profiles.map(({ label, href, icon: Icon }) => (
              <li key={label}>
                <a
                  href={href}
                  {...(href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                  aria-label={`${label} profile`}
                  className="label inline-flex min-h-11 items-center gap-1.5 text-muted-foreground transition-colors hover:text-accent"
                >
                  <Icon className="h-4 w-4" />
                  {label}
                  <ArrowUpRight className="h-3 w-3" />
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div className="mt-9 flex flex-col gap-2 border-t-2 border-foreground/30 pt-5 sm:flex-row sm:justify-between">
          <p className="label text-muted-foreground">© {new Date().getFullYear()} Tuhin Chakrabarty</p>
          <p className="label text-muted-foreground">Bengaluru, India</p>
        </div>
      </div>
    </footer>
  )
}
