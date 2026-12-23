import { ArrowUpRight } from 'lucide-react'
import type { Contribution } from '@/data/oss'

function Links({ row }: { row: Contribution }) {
  return (
    <span className="flex flex-col gap-1.5">
      <a
        href={row.pr}
        target="_blank"
        rel="noopener noreferrer"
        className="label inline-flex items-center gap-1.5 text-accent underline decoration-2 underline-offset-4 hover:decoration-[3px]"
      >
        PR #{row.prNumber}
        <ArrowUpRight className="h-3.5 w-3.5" />
      </a>
      {row.issue && (
        <a
          href={row.issue}
          target="_blank"
          rel="noopener noreferrer"
          className="label inline-flex items-center gap-1.5 text-muted-foreground underline decoration-2 underline-offset-4 hover:text-foreground"
        >
          Issue #{row.issueNumber}
          <ArrowUpRight className="h-3.5 w-3.5" />
        </a>
      )}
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

export function OssTable({ contributions }: { contributions: Contribution[] }) {
  return (
    <>
      <div className="hidden sm:block">
        <table className="w-full border-collapse border-[3px] border-foreground bg-card text-left">
          <caption className="sr-only">
            Twelve merged open-source pull requests, with what each one fixed.
          </caption>
          <thead>
            <tr className="bg-foreground text-background">
              <th scope="col" className="label px-4 py-3 align-bottom">
                OSS
              </th>
              <th scope="col" className="label px-4 py-3 align-bottom">
                Project
              </th>
              <th scope="col" className="label px-4 py-3 align-bottom">
                What was broken
              </th>
              <th scope="col" className="label px-4 py-3 align-bottom">
                What the fix does
              </th>
              <th scope="col" className="label px-4 py-3 align-bottom">
                Why it mattered
              </th>
              <th scope="col" className="label px-4 py-3 align-bottom">
                Links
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
                  <span className="block font-display text-[1.05rem] font-extrabold uppercase leading-none tracking-[-0.02em]">
                    {row.project}
                  </span>
                  <span className="mt-2 block text-[0.78rem] leading-5 text-muted-foreground">{row.repo}</span>
                  <span className="mt-1 block text-[0.78rem] leading-5 text-muted-foreground">Merged {row.merged}</span>
                </td>
                <td className="px-4 py-4 text-[0.92rem] leading-6">{row.broken}</td>
                <td className="px-4 py-4 text-[0.92rem] leading-6">{row.change}</td>
                <td className="px-4 py-4 text-[0.92rem] leading-6 text-muted-foreground">{row.why}</td>
                <td className="whitespace-nowrap px-4 py-4">
                  <Links row={row} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="flex flex-col gap-4 sm:hidden">
        {contributions.map((row) => (
          <article key={row.index} className="brut bg-card p-5">
            <div className="flex items-baseline justify-between gap-3">
              <span className="label text-accent">{row.index}</span>
              <span className="text-[0.78rem] leading-5 text-muted-foreground">Merged {row.merged}</span>
            </div>
            <h3 className="mt-3 font-display text-[1.2rem] font-extrabold uppercase leading-none tracking-[-0.02em]">
              {row.project}
            </h3>
            <p className="mt-1 text-[0.78rem] leading-5 text-muted-foreground">{row.repo}</p>
            <p className="label mt-4 text-muted-foreground">What was broken</p>
            <p className="mt-1 text-[0.95rem] leading-7">{row.broken}</p>
            <p className="label mt-3 text-muted-foreground">What the fix does</p>
            <p className="mt-1 text-[0.95rem] leading-7">{row.change}</p>
            <p className="label mt-3 text-muted-foreground">Why it mattered</p>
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
