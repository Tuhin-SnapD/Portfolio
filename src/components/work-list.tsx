'use client'

import { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { ArrowUpRight, Minus, Plus } from 'lucide-react'
import type { ProjectCard } from '@/data/work'

const toneClass: Record<string, string> = {
  live: 'bg-primary text-background',
  build: 'bg-accent text-background',
  design: 'bg-foreground text-background',
}

export function WorkList({ projects }: { projects: ProjectCard[] }) {
  const [open, setOpen] = useState<string | null>(null)

  return (
    <div className="flex flex-col gap-5">
      {projects.map((project) => {
        const isOpen = open === project.index
        return (
          <article key={project.index} className={`brut bg-card transition-shadow ${isOpen ? 'shadow-hard' : ''}`}>
            <button
              type="button"
              aria-expanded={isOpen}
              aria-controls={`case-${project.index}`}
              onClick={() => setOpen(isOpen ? null : project.index)}
              className="relative flex w-full flex-col gap-4 p-5 text-left transition-colors hover:bg-secondary/60 sm:flex-row sm:items-start sm:gap-7 sm:p-6"
            >
              <span className="label shrink-0 self-start border-[3px] border-foreground bg-background px-2 py-1 text-accent">
                {project.index}
              </span>

              <span className="min-w-0 flex-1">
                <span className="flex flex-wrap items-center gap-3">
                  <span className="label text-muted-foreground">{project.kind}</span>
                  {project.status && (
                    <span
                      className={`label border-2 border-foreground px-1.5 py-0.5 text-[0.6rem] ${toneClass[project.status.tone]}`}
                    >
                      {project.status.label}
                    </span>
                  )}
                </span>
                <span className="mt-2 block font-display text-[clamp(1.35rem,2.1vw,1.75rem)] font-extrabold uppercase leading-[1] tracking-[-0.02em]">
                  {project.title}
                </span>
                <span className="mt-3 block max-w-2xl text-[0.98rem] leading-7 text-muted-foreground">
                  {project.problem}
                </span>
                <span className="mt-4 flex flex-wrap gap-2">
                  {project.stack.map((tech) => (
                    <span key={tech} className="chip">
                      {tech}
                    </span>
                  ))}
                </span>
              </span>

              <span className="label absolute right-4 top-4 inline-flex shrink-0 items-center gap-2 border-[3px] border-foreground bg-background px-3 py-2 sm:static">
                {isOpen ? <Minus className="h-3.5 w-3.5" /> : <Plus className="h-3.5 w-3.5" />}
                <span aria-hidden="true">{isOpen ? 'Open' : 'Closed'}</span>
              </span>
            </button>

            {isOpen && (
              <div id={`case-${project.index}`} className="border-t-[3px] border-foreground bg-background p-5 sm:p-6">
                <p className="label text-accent">The build</p>
                <p className="mt-3 max-w-3xl text-[1.02rem] leading-8">{project.build}</p>
                {project.image && (
                  <figure className="brut mt-5 bg-card p-2 shadow-hard">
                    {project.imageMobile ? (
                      <div className="relative aspect-[3/4] overflow-hidden bg-secondary sm:hidden">
                        <Image
                          src={project.imageMobile.src}
                          alt={project.imageMobile.alt}
                          fill
                          sizes="92vw"
                          className="object-cover object-top"
                        />
                      </div>
                    ) : null}
                    <div
                      className={
                        project.imageMobile
                          ? 'relative hidden aspect-[16/10] overflow-hidden bg-secondary sm:block'
                          : 'relative aspect-[16/10] overflow-hidden bg-secondary'
                      }
                    >
                      <Image
                        src={project.image.src}
                        alt={project.image.alt}
                        fill
                        sizes="(max-width: 1024px) 92vw, 900px"
                        className="object-cover object-top"
                      />
                    </div>
                  </figure>
                )}
                <div className="mt-6 flex flex-wrap gap-3">
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="push brut inline-flex min-h-11 items-center gap-2 bg-primary px-4 label text-background"
                  >
                    Repository <ArrowUpRight className="h-4 w-4" />
                  </a>
                  {project.caseStudy && (
                    <Link
                      href={project.caseStudy}
                      className="push brut inline-flex min-h-11 items-center gap-2 bg-card px-4 label text-foreground transition-colors hover:bg-accent hover:text-background"
                    >
                      Full case study <ArrowUpRight className="h-4 w-4" />
                    </Link>
                  )}
                </div>
              </div>
            )}
          </article>
        )
      })}
    </div>
  )
}
