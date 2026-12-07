import { ArrowUpRight } from 'lucide-react'

type Project = {
  index: string
  title: string
  kind: string
  problem: string
  build: string
  stack: string[]
  url: string
}

const projects: Project[] = [
  {
    index: 'P.01',
    title: 'ShardX',
    kind: 'Search infrastructure',
    problem: 'Search breaks down differently at scale: one index, one node, one failure domain stops being enough.',
    build: 'A distributed search engine written in Go, built around sharding, replicated indexing, and fault-tolerant query fan-out across nodes.',
    stack: ['Go', 'Sharding', 'Replication', 'Distributed indexing'],
    url: 'https://github.com/Tuhin-SnapD/shardx',
  },
  {
    index: 'P.02',
    title: 'Paisa-rs',
    kind: 'Payments ledger engineering',
    problem: 'Money systems need to answer one question perfectly: what happened, exactly, and in what order.',
    build: 'Ingests payment events from multiple sources, normalizes them, and records them in an immutable double-entry ledger. Reconciles gateway transactions against bank settlements, flags discrepancies, and supports deterministic replay of financial history.',
    stack: ['Rust', 'Double-entry ledger', 'Reconciliation', 'Event ingestion'],
    url: 'https://github.com/Tuhin-SnapD/paisa-rs',
  },
  {
    index: 'P.03',
    title: 'ReconAI',
    kind: 'AI-assisted reconciliation',
    problem: 'Reconciliation work is mostly evidence gathering: slow, manual, and easy to get wrong under time pressure.',
    build: 'An immutable double-entry ledger at the core, with deterministic services for money movement and matching. Designed so an AI assistant gathers evidence and drafts recommendations that a human reviews — the ledger stays deterministic, the assistant never moves money.',
    stack: ['Python', 'Double-entry ledger', 'Settlement matching', 'Human-in-the-loop AI'],
    url: 'https://github.com/Tuhin-SnapD/reconai',
  },
  {
    index: 'P.04',
    title: 'CodeMind',
    kind: 'Developer tooling',
    problem: 'Questions about a codebase should have answers tied to exact source, not guesses.',
    build: 'A code intelligence service that ingests Git repositories into a commit-pinned model of files, symbols, and relationships, using Tree-sitter parsing for syntax-aware analysis over real code.',
    stack: ['Python', 'FastAPI', 'Tree-sitter', 'Git'],
    url: 'https://github.com/Tuhin-SnapD/codemind',
  },
  {
    index: 'P.05',
    title: 'PricePilot',
    kind: 'Pricing & forecasting',
    problem: 'A price recommendation nobody can explain is a recommendation nobody trusts.',
    build: 'A pricing dashboard that combines demand forecasts, price elasticity, inventory constraints, and A/B simulations, and explains each recommendation it makes.',
    stack: ['Python', 'Django', 'React', 'TypeScript'],
    url: 'https://github.com/Tuhin-SnapD/PricePilot-Intelligent-Pricing-Dashboard',
  },
  {
    index: 'P.06',
    title: 'NewsMelt',
    kind: 'News analysis',
    problem: 'One story is rarely one story — related coverage is scattered and hard to read as a whole.',
    build: 'A news research tool that groups related stories and brings topic summaries and network visualisations into one workspace.',
    stack: ['Python', 'spaCy', 'NetworkX', 'PyTorch'],
    url: 'https://github.com/Tuhin-SnapD/NewsMelt-Advance-News-Finder',
  },
  {
    index: 'P.07',
    title: 'Smart Todo Assistant',
    kind: 'AI-assisted task management',
    problem: 'Task lists fail at the typing stage: nobody wants to structure a task by hand.',
    build: 'An AI-first task manager that parses natural language into structured, multi-step workflows via LLaMA models on Hugging Face Inference API. Flask backend with stateless JWT auth, Google OAuth and Email OTP, and a React UI.',
    stack: ['Python', 'Flask', 'React', 'LLaMA'],
    url: 'https://github.com/Tuhin-SnapD/Todos-List',
  },
]

export function ProjectsSection() {
  return (
    <section id="projects" className="editorial-rule py-20 sm:py-28">
      <div className="section-shell">
        <div className="flex flex-col justify-between gap-6 border-b border-border pb-8 sm:flex-row sm:items-end">
          <div>
            <p className="mono-label">03 / Selected work</p>
            <h2 className="section-heading mt-5">Things I&apos;ve built, and why.</h2>
          </div>
          <p className="max-w-xs text-sm leading-6 text-muted-foreground">
            Each one started as a question about how a class of systems works. All code is public.
          </p>
        </div>

        <div className="divide-y divide-border">
          {projects.map((project, i) => (
            <article key={project.title} className="group grid gap-5 py-10 lg:grid-cols-[7rem_1fr_1.1fr] lg:gap-12">
              <p className="mono-label pt-2">{project.index}</p>
              <div className={i % 2 === 1 ? 'lg:order-3' : ''}>
                <p className="mono-label">{project.kind}</p>
                <h3 className="mt-3 text-3xl sm:text-4xl">{project.title}</h3>
                <p className="mt-4 max-w-md leading-7 text-muted-foreground">{project.problem}</p>
                <a
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-primary underline decoration-primary/40 underline-offset-4 transition-colors hover:text-foreground"
                >
                  Repository <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </a>
              </div>
              <div className={i % 2 === 1 ? 'lg:order-2' : ''}>
                <p className="leading-7 text-muted-foreground">{project.build}</p>
                <ul className="mt-5 flex flex-wrap gap-2" aria-label={`${project.title} technology`}>
                  {project.stack.map((tech) => (
                    <li key={tech} className="border border-border px-2.5 py-1 font-mono text-[0.7rem] uppercase tracking-[0.08em] text-muted-foreground">
                      {tech}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
