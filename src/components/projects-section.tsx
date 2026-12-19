import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { PROJECTS } from '@/data/work'
import { WorkList } from '@/components/work-list'

/** The three that run or are finished. The rest live on /work. */
const FEATURED = ['P.04', 'P.10', 'P.02']

export function ProjectsSection() {
  const featured = PROJECTS.filter((project) => FEATURED.includes(project.index))

  return (
    <section id="projects" className="scroll-mt-28 border-t-[3px] border-foreground py-16 sm:py-24">
      <div className="section-shell">
        <div className="flex flex-col gap-6 border-b-[3px] border-foreground pb-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="label text-accent">03 / Selected work</p>
            <h2 className="section-heading mt-4">Things I&apos;ve built, and why.</h2>
          </div>
          <p className="max-w-xs text-[0.95rem] leading-7 text-muted-foreground">
            Three that run or are finished. The other seven, and the two design records, are on the work page.
          </p>
        </div>

        <div className="mt-10">
          <WorkList projects={featured} />
        </div>

        <div className="mt-8">
          <Link
            href="/work"
            className="push brut inline-flex min-h-12 items-center gap-2 bg-card px-5 label text-foreground transition-colors hover:bg-primary hover:text-background"
          >
            All ten projects <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  )
}
