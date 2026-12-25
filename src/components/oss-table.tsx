import { ArrowUpRight } from 'lucide-react'
import type { UpstreamProject } from '@/data/oss'

function Links({ row }: { row: UpstreamProject }) {
  return (
    <span className="flex flex-col gap-1.5">
      {row.pulls.map((pull) => (
        <a
          key={pull.href}
          href={pull.href}
          target="_blank"
          rel="noopener noreferrer"
          className="label inline-flex items-center gap-1.5 text-accent underline decoration-2 underline-offset-4 hover:decoration-[3px]"
        >
          #{pull.number}
          <span className="text-muted-foreground">{pull.merged}</span>
          <ArrowUpRight className="h-3.5 w-3.5 shrink-0" />
        </a>
      ))}
      {row.issues?.map((issue) => (
        <a
          key={issue.href}
          href={issue.href}
          target="_blank"
          rel="noopener noreferrer"
          className="label inline-flex items-center gap-1.5 text-muted-foreground underline decoration-2 underline-offset-4 hover:text-foreground"
        >
          Issue #{issue.number}
          <ArrowUpRight className="h-3.5 w-3.5 shrink-0" />
        </a>
      ))}
      {row.resources?.map((resource) => (
        <a
          key={resource.href}
          href={resource.href}
          target="_blank"
          rel="noopener noreferrer"
          className="label inline-flex items-start gap-1.5 text-muted-foreground underline decoration-2 underline-offset-4 hover:text-foreground"
        >
          {resource.label}
          <ArrowUpRight className="mt-0.5 h-3.5 w-3.5 shrink-0" />
        </a>
      ))}
    </span>
  )
}

function Repo({ row }: { row: UpstreamProject }) {
  return (
    <>
      <span className="block font-display text-[1.05rem] font-extrabold uppercase leading-none tracking-[-0.02em]">
        {row.project}
      </span>
      <span className="mt-2 block text-[0.78rem] leading-5 text-muted-foreground">{row.repo}</span>
      <span className="mt-1 block text-[0.78rem] leading-5 text-muted-foreground">
        {row.count === 1 ? '1 merge' : `${row.count} merges`} · {row.window}
      </span>
    </>
  )
}

export function OssTable({ contributions }: { contributions: UpstreamProject[] }) {
  return (
    <>
      <div className="hidden overflow-x-auto lg:block">
        <table className="w-full border-collapse border-[3px] border-foreground bg-card text-left">
          <caption className="sr-only">
            Merged open-source work, one row per repository, with what the merged pull requests change and why it
            matters.
          </caption>
          <thead>
            <tr className="bg-foreground text-background">
              <th scope="col" className="label px-4 py-3 align-bottom">
                OSS
              </th>
              <th scope="col" className="label px-4 py-3 align-bottom">
                Repository
              </th>
              <th scope="col" className="label px-4 py-3 align-bottom">
                The merged work
              </th>
              <th scope="col" className="label px-4 py-3 align-bottom">
                Why it matters
              </th>
              <th scope="col" className="label px-4 py-3 align-bottom">
                Merges
              </th>
            </tr>
          </thead>
          <tbody>
            {contributions.map((row) => (
              <tr key={row.index} className="border-t-[3px] border-foreground align-top">
                <th scope="row" className="label whitespace-nowrap px-4 py-4 text-accent">
                  {row.index}
                </th>
                <td className="px-4 py-4">
                  <Repo row={row} />
                </td>
                <td className="px-4 py-4 text-[0.92rem] leading-6">{row.what}</td>
                <td className="px-4 py-4 text-[0.92rem] leading-6 text-muted-foreground">{row.why}</td>
                <td className="whitespace-nowrap px-4 py-4">
                  <Links row={row} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="flex flex-col gap-4 lg:hidden">
        {contributions.map((row) => (
          <article key={row.index} className="brut bg-card p-5">
            <div className="flex items-baseline justify-between gap-3">
              <span className="label text-accent">{row.index}</span>
              <span className="text-[0.78rem] leading-5 text-muted-foreground">
                {row.count === 1 ? '1 merge' : `${row.count} merges`} · {row.window}
              </span>
            </div>
            <h3 className="mt-3 font-display text-[1.2rem] font-extrabold uppercase leading-none tracking-[-0.02em]">
              {row.project}
            </h3>
            <p className="mt-1 text-[0.78rem] leading-5 text-muted-foreground">{row.repo}</p>
            <p className="label mt-4 text-muted-foreground">The merged work</p>
            <p className="mt-1 text-[0.95rem] leading-7">{row.what}</p>
            <p className="label mt-3 text-muted-foreground">Why it matters</p>
            <p className="mt-1 text-[0.95rem] leading-7">{row.why}</p>
            <div className="mt-4 border-t-2 border-foreground/20 pt-3">
              <Links row={row} />
            </div>
          </article>
        ))}
      </div>
    </>
  )
}
