/**
 * Single source for the work section and the case-study pages.
 *
 * Every claim here comes from the project repository: its README, architecture
 * documents and decision records. Projects that are design-stage say so; nothing
 * here describes code that does not exist.
 */

export type ProjectStatus = {
  label: string
  tone: 'live' | 'build' | 'design'
  note: string
}

export type ProjectCard = {
  index: string
  title: string
  kind: string
  problem: string
  build: string
  stack: string[]
  url: string
  caseStudy?: string
  status?: ProjectStatus
  image?: { src: string; alt: string }
  imageMobile?: { src: string; alt: string }
}

export type MechanismStage = {
  label: string
  detail?: string
  kind?: 'box' | 'gate' | 'artifact'
}

export type CaseStudy = {
  slug: string
  name: string
  kind: string
  tagline: string
  oneLine: string
  status: ProjectStatus
  repo: string
  demo?: string
  demoNote?: string
  problem: string[]
  mechanism: {
    stages: MechanismStage[]
    note: string
  }
  how: { title: string; body: string }[]
  stack: { area: string; items: string[] }[]
  statusDetail: string[]
  docs: { label: string; href: string }[]
  image?: { src: string; alt: string }
  imageMobile?: { src: string; alt: string }
}

const REPO = 'https://github.com/Tuhin-SnapD'

export const PROJECTS: ProjectCard[] = [
  {
    index: 'P.01',
    title: 'ShardX',
    kind: 'Search infrastructure',
    problem:
      'Search breaks down differently at scale: one index, one node, one failure domain stops being enough.',
    build:
      'A distributed search engine written in Go, built around sharding, replicated indexing, and fault-tolerant query fan-out across nodes.',
    stack: ['Go', 'Sharding', 'Replication', 'Distributed indexing'],
    url: `${REPO}/shardx`,
  },
  {
    index: 'P.02',
    title: 'Paisa-rs',
    kind: 'Payments ledger engineering',
    problem:
      'Money systems need to answer one question perfectly: what happened, exactly, and in what order.',
    build:
      'Ingests payment events from multiple sources, normalizes them, and records them in an immutable double-entry ledger. Reconciles gateway transactions against bank settlements, flags discrepancies, and supports deterministic replay of financial history.',
    stack: ['Rust', 'Double-entry ledger', 'Reconciliation', 'Event ingestion'],
    url: `${REPO}/paisa-rs`,
  },
  {
    index: 'P.03',
    title: 'ReconAI',
    kind: 'AI-assisted reconciliation',
    problem:
      'Reconciliation work is mostly evidence gathering: slow, manual, and easy to get wrong under time pressure.',
    build:
      'An immutable double-entry ledger at the core, with deterministic services for money movement and matching. Designed so an AI assistant gathers evidence and drafts recommendations that a human reviews · the ledger stays deterministic, the assistant never moves money.',
    stack: ['Python', 'Double-entry ledger', 'Settlement matching', 'Human-in-the-loop AI'],
    url: `${REPO}/reconai`,
  },
  {
    index: 'P.04',
    title: 'CodeMind',
    kind: 'Developer tooling',
    problem:
      'Questions about a codebase should have answers tied to exact source, not guesses.',
    build:
      'A code intelligence service that ingests Git repositories into a commit-pinned model of files, symbols, and relationships, using Tree-sitter parsing for syntax-aware analysis over real code.',
    stack: ['Python', 'FastAPI', 'Tree-sitter', 'Qdrant'],
    url: `${REPO}/codemind`,
    caseStudy: '/work/codemind',
    status: { label: 'Running', tone: 'live', note: 'Live demo available' },
    image: {
      src: '/images/work/codemind-workbench.png',
      alt: 'The CodeMind workbench: a repository picker with five indexed repos, a commit pin, and tabs for repository, GitHub, engineering, investigation, security and CI intelligence.',
    },
    imageMobile: {
      src: '/images/work/codemind-workbench-390.png',
      alt: 'The CodeMind workbench: a repository picker with five indexed repos, a commit pin, and tabs for repository, GitHub, engineering, investigation, security and CI intelligence.',
    },
  },
  {
    index: 'P.05',
    title: 'PricePilot',
    kind: 'Pricing & forecasting',
    problem:
      'A price recommendation nobody can explain is a recommendation nobody trusts.',
    build:
      'A pricing dashboard that combines demand forecasts, price elasticity, inventory constraints, and A/B simulations, and explains each recommendation it makes.',
    stack: ['Python', 'Django', 'React', 'TypeScript'],
    url: `${REPO}/PricePilot-Intelligent-Pricing-Dashboard`,
  },
  {
    index: 'P.06',
    title: 'NewsMelt',
    kind: 'News analysis',
    problem:
      'One story is rarely one story · related coverage is scattered and hard to read as a whole.',
    build:
      'A news research tool that groups related stories and brings topic summaries and network visualisations into one workspace.',
    stack: ['Python', 'spaCy', 'NetworkX', 'PyTorch'],
    url: `${REPO}/NewsMelt-Advance-News-Finder`,
  },
  {
    index: 'P.07',
    title: 'Smart Todo Assistant',
    kind: 'AI-assisted task management',
    problem:
      'Task lists fail at the typing stage: nobody wants to structure a task by hand.',
    build:
      'An AI-first task manager that parses natural language into structured, multi-step workflows via LLaMA models on Hugging Face Inference API. Flask backend with stateless JWT auth, Google OAuth and Email OTP, and a React UI.',
    stack: ['Python', 'Flask', 'React', 'LLaMA'],
    url: `${REPO}/Todos-List`,
  },
  {
    index: 'P.08',
    title: 'Conductor',
    kind: 'Agent orchestration',
    problem:
      'Multi-step agent work fails in ways nobody can see afterwards: a run dies halfway, a tool call repeats, and the record of what happened is gone.',
    build:
      'Design record only: a system architecture specification, a critical review of that specification kept in the repo, and fifteen decision records. No service, no runtime, no deployment.',
    stack: ['Python (planned)', 'REST + SSE', 'Policy gateway', 'Checkpoints'],
    url: `${REPO}/conductor`,
    caseStudy: '/work/conductor',
    status: { label: 'Design stage', tone: 'design', note: 'Architecture documents only' },
  },
  {
    index: 'P.09',
    title: 'Groundline',
    kind: 'Enterprise retrieval',
    problem:
      'Production retrieval systems fail quietly: chunks split badly, vector search misses exact terms, and citations point at text the model invented.',
    build:
      'Design record only: a product requirements document, five architecture specifications and eleven decision records covering ingestion, hybrid retrieval, reranking, citation verification, tenancy and evaluation. No code.',
    stack: ['FastAPI (planned)', 'PostgreSQL + RLS', 'Qdrant', 'Redis Streams'],
    url: `${REPO}/groundline`,
    caseStudy: '/work/groundline',
    status: { label: 'Design stage', tone: 'design', note: 'Architecture documents only' },
  },
  {
    index: 'P.10',
    title: 'ModelMesh',
    kind: 'Inference platform',
    problem:
      'Serving a model is the easy half. Knowing what a request did, what it cost, and which dependency broke at 2am is the other half.',
    build:
      'An AI inference control plane built from the platform layer up. Milestone 0 ships the FastAPI control plane, the compose stack, OpenTelemetry, Prometheus and Grafana wiring, migrations and CI. Provider adapters and the dashboard are still to come.',
    stack: ['Python', 'FastAPI', 'Kafka', 'OpenTelemetry'],
    url: `${REPO}/ModelMesh`,
    caseStudy: '/work/modelmesh',
    status: { label: 'Milestone 0', tone: 'build', note: 'Platform and observability in place' },
  },
]

export const CASE_STUDIES: CaseStudy[] = [
  {
    slug: 'codemind',
    name: 'CodeMind',
    kind: 'Codebase intelligence',
    tagline: 'Codebase intelligence with citations',
    oneLine:
      'Ask a codebase a question and get an answer that points at a repository, commit, path, symbol and exact line range instead of a summary you have to trust.',
    status: { label: 'Running', tone: 'live', note: 'Phases 1-7 implemented, phase 8 partial' },
    repo: `${REPO}/codemind`,
    demo: 'https://tuhin-snapd-codemind.hf.space/',
    image: {
      src: '/images/work/codemind-workbench.png',
      alt: 'The CodeMind workbench: a repository picker with five indexed repos, a commit pin, and tabs for repository, GitHub, engineering, investigation, security and CI intelligence.',
    },
    imageMobile: {
      src: '/images/work/codemind-workbench-390.png',
      alt: 'The CodeMind workbench on a phone: the repo picker, commit pin and workspace tabs, stacked for a narrow screen.',
    },
    problem: [
      'Most code assistants answer from an index of the repository and a summary of what they found. That is fine until the answer matters: you cannot check it, and a wrong answer looks exactly like a right one.',
      'CodeMind starts from the opposite position. A claim about a codebase should be checkable, so every significant answer carries its repository, commit, file, symbol and exact line range, and a citation that does not resolve is reported as a limitation instead of being smoothed over.',
    ],
    mechanism: {
      stages: [
        { label: 'Git repository', detail: 'commits · branches · PRs' },
        { label: 'Index', detail: 'symbols · routes · tests · CI history' },
        { label: 'Hybrid retrieval', detail: 'lexical + BM25 + dense, fused' },
        { label: 'Answer', detail: 'commit-pinned citation', kind: 'artifact' },
      ],
      note: 'Every result keeps its repository, commit, path, symbol and line range.',
    },
    how: [
      {
        title: 'Indexing',
        body: 'Tree-sitter parses Python, JavaScript, TypeScript, TSX, Go and Java. Imports and calls are resolved across files, HTTP routes are traced into the code and tests behind them, commits are diffed, and bounded graph neighbourhoods can be explored.',
      },
      {
        title: 'Hybrid retrieval',
        body: 'Database lexical and symbol lookup, OpenSearch BM25 and Qdrant dense vectors are fused with Reciprocal Rank Fusion, so an exact identifier match and a semantic match can both surface.',
      },
      {
        title: 'Investigations',
        body: 'A bounded, read-only tool loop runs over the repository services, with Ollama or deterministic evidence synthesis. Answers separate verified facts, inferences and hypotheses, and every citation is validated against the canonical commit before it is stored.',
      },
      {
        title: 'GitHub and pull requests',
        body: 'A GitHub App installation syncs branches, commits, pull requests, issues and releases, with HMAC-signed webhooks and delivery replay protection. Diff hunks are mapped to symbols to compute blast radius, uncovered changes, architecture-rule violations and explainable risk scores, published as Check Runs.',
      },
      {
        title: 'Engineering, security and CI signals',
        body: 'Commit churn and bug-fix hotspots, CODEOWNERS, technical-debt ranking, architecture drift and API contract diffs; OSV advisories traced through imports and calls to see whether a vulnerable package is reachable; Actions workflow parsing, flaky detection and targeted test recommendations.',
      },
    ],
    stack: [
      { area: 'API and domain', items: ['Python 3.12', 'FastAPI', 'Pydantic', 'SQLAlchemy 2.0', 'Alembic'] },
      { area: 'Parsing', items: ['Tree-sitter', 'tree-sitter-language-pack', 'GitPython'] },
      { area: 'Canonical store', items: ['PostgreSQL', 'SQLite for local dev'] },
      { area: 'Derived stores', items: ['OpenSearch', 'Qdrant', 'Neo4j'] },
      { area: 'Models', items: ['Ollama', 'embeddinggemma'] },
      { area: 'Deployment', items: ['Docker Compose', 'Hugging Face Space'] },
    ],
    statusDetail: [
      'Phases 1 to 7 are implemented: durable jobs and RBAC, GitHub App sync and webhooks, PR impact and Check Runs, bounded investigations with citation validation, engineering intelligence, dependency reachability, and CI intelligence.',
      'Phase 8 is partly there: reviewable patch proposals and an opt-in, no-network sandbox runner exist. Automated patch generation, broader language test images and deployed sandbox hardening remain future work.',
      'The Agent Gateway described in the repo is a plan, not a feature: MCP, agent API keys, SDKs and token benchmarks are not available yet.',
    ],
    docs: [
      { label: 'README', href: `${REPO}/codemind#readme` },
      { label: 'Architecture plan', href: `${REPO}/codemind/blob/main/docs/architecture-plan.md` },
      { label: 'Agent gateway plan', href: `${REPO}/codemind/blob/main/docs/agent-gateway-plan.md` },
      { label: 'Hugging Face Space notes', href: `${REPO}/codemind/blob/main/docs/huggingface-space.md` },
    ],
  },
  {
    slug: 'conductor',
    name: 'Conductor',
    kind: 'Agent orchestration',
    tagline: 'Multi-agent workflows, durable and checkpointed',
    oneLine:
      'A planned platform for orchestrating multi-agent work: workflows of agents and tools, run with durable state, bounded retries and human checkpoints.',
    status: { label: 'Design stage', tone: 'design', note: 'Architecture documents only, no code' },
    repo: `${REPO}/conductor`,
    problem: [
      'Agent work that spans several steps, tools and models fails in ways that are hard to see afterwards. A run dies halfway and cannot resume. A tool call repeats because nobody recorded the first one. An agent takes a consequential action and the only record of why is a log line.',
      'Conductor is the design record for a platform that treats those as the core problem rather than edge cases: every step is a durable unit with recorded state, tool calls pass a policy gate, and consequential actions stop for a person.',
    ],
    mechanism: {
      stages: [
        { label: 'agent', detail: 'a step in the workflow' },
        { label: 'tool', detail: 'policy-gated call' },
        { label: 'checkpoint', detail: 'durable, resumable', kind: 'gate' },
        { label: 'agent', detail: 'continues from state' },
        { label: 'run', detail: 'inspectable afterwards', kind: 'artifact' },
      ],
      note: 'Bounded retries · durable state · human approval before consequential actions',
    },
    how: [
      {
        title: 'Two planes',
        body: 'A control plane (API, Python SDK and CLI, operational console) submits and inspects work; an execution plane runs it through the orchestration engine, agent runtime, policy gateway and approval engine. The console is a thin client over the API and event stream, so no orchestration state lives in the UI.',
      },
      {
        title: 'Workflows and state',
        body: 'Workflows, agents and tools are authored code-first in typed Python through the SDK. Runs move through recorded state transitions, with checkpoints, cancellation and compensation, and replay that is explicitly chosen as cached or live rather than happening silently.',
      },
      {
        title: 'Policy before every tool',
        body: 'A policy gateway sits in front of each tool invocation and answers deny, allow or require approval. The default autonomy level pauses consequential external, destructive, financial and IAM actions for a human, and the runtime suspends durably at that gate.',
      },
      {
        title: 'Budgets, memory and records',
        body: 'An LLM gateway handles routing, rate limits and token accounting with reservations for in-flight calls. Memory is split into run, short-term and long-term tiers with explicit scopes, provenance, trust levels and deletion. Persistence covers the event log, checkpoints and artifacts, with a transactional outbox for queue guarantees.',
      },
    ],
    stack: [
      { area: 'Language and runtime', items: ['Python 3.12+ (proposed)', 'uv environments'] },
      { area: 'Interfaces', items: ['REST API', 'SSE event stream', 'Python SDK and CLI'] },
      { area: 'Execution', items: ['Custom runtime or Temporal (open decision)'] },
      { area: 'Platform', items: ['Policy gateway', 'Approval engine', 'LLM gateway', 'Event log'] },
      { area: 'Observability', items: ['OpenTelemetry (OTLP)', 'Traces and metrics'] },
    ],
    statusDetail: [
      'Nothing is implemented: no service, no runtime, no deployment. The repository is the design record, published so the reasoning can be reviewed before it is built.',
      'It holds a system architecture specification, a critical review of that specification kept rather than deleted, a product decision record, and fifteen decision records covering execution model, state, tool contracts, isolation, observability and failure handling.',
      'Technology selections are marked Proposed. The runtime strategy is still an open decision between a custom runtime and Temporal, and the recorded next step is one vertical slice: one agent, two tools, one checkpoint.',
    ],
    docs: [
      { label: 'README', href: `${REPO}/conductor#readme` },
      { label: 'System architecture', href: `${REPO}/conductor/blob/main/docs/architecture/CON-ARCH-001.md` },
      { label: 'Review of the architecture', href: `${REPO}/conductor/blob/main/docs/architecture/CON-ARCH-001-REVIEW.md` },
      { label: 'Product decisions', href: `${REPO}/conductor/blob/main/docs/decisions/CON-DEC-001.md` },
      { label: 'Fifteen decision records', href: `${REPO}/conductor/tree/main/docs/adr` },
    ],
  },
  {
    slug: 'groundline',
    name: 'Groundline',
    kind: 'Enterprise retrieval',
    tagline: 'Permission-aware search, cited answers',
    oneLine:
      'A planned enterprise retrieval platform: permission-aware documents, a hybrid of dense, sparse and lexical search, and answers with citations a reviewer can check.',
    status: { label: 'Design stage', tone: 'design', note: 'Architecture documents only, no code' },
    repo: `${REPO}/groundline`,
    problem: [
      'Retrieval-augmented generation fails in specific, boring ways. Parsing mangles documents and chunk boundaries fall in the wrong place. Vector search returns something plausible and misses the exact term that mattered. Irrelevant context reaches the model, which then invents a citation that looks real. Access control is bolted on afterwards, if at all.',
      'Groundline is the design record for a platform that treats retrieval as infrastructure with measurable quality, rather than a prompt wrapper: each stage is separate, versioned and observable, and every answer is traceable to a passage that was actually retrieved.',
    ],
    mechanism: {
      stages: [
        { label: 'documents', detail: 'permission-aware' },
        { label: 'dense · sparse · lexical', detail: 'three channels' },
        { label: 'fusion + rerank', detail: 'RRF, then cross-encoder' },
        { label: 'answer', detail: 'with verified citations', kind: 'artifact' },
      ],
      note: 'Authorization filters run during retrieval, before fusion, reranking and prompt assembly.',
    },
    how: [
      {
        title: 'Separate pipelines',
        body: 'Ingestion and processing, retrieval and reranking, grounded generation with citation verification, and evaluation are distinct pipelines, each with versioned configuration and persisted run records so a result can be traced back to the setup that produced it.',
      },
      {
        title: 'Shape of the system',
        body: 'A modular FastAPI monolith for the control and query plane, with separately scaled workers for parsing, chunking, embedding, indexing and evaluation. Domain packages talk through explicit protocols rather than each other\u2019s tables, so a service can be extracted later without rewriting it.',
      },
      {
        title: 'Retrieval and citations',
        body: 'Dense and sparse vectors in Qdrant with RRF fusion, then reranking. Generation must ground its claims, and citation verification resolves every citation to a passage retrieved in the same run, flagging or rejecting anything that does not resolve and abstaining when the evidence is too thin.',
      },
      {
        title: 'Tenancy and operations',
        body: 'Tenant and principal context is resolved on every request, enforced at the API boundary, backed by PostgreSQL row-level security, and injected as mandatory pre-filters into the vector store. OpenTelemetry traces, metrics and correlated logs export through a collector to Prometheus and Grafana.',
      },
    ],
    stack: [
      { area: 'Application', items: ['Python', 'FastAPI', 'Modular monolith + workers'] },
      { area: 'System of record', items: ['PostgreSQL 16+', 'Row-level security'] },
      { area: 'Retrieval', items: ['Qdrant', 'Dense + sparse', 'RRF fusion', 'Reranking'] },
      { area: 'Background work', items: ['Redis Streams', 'Consumer groups'] },
      { area: 'Storage', items: ['S3-compatible object storage', 'MinIO locally'] },
      { area: 'Observability', items: ['OpenTelemetry', 'Prometheus', 'Grafana'] },
      { area: 'Deferred', items: ['OpenSearch', 'Kafka in KRaft mode'] },
    ],
    statusDetail: [
      'Nothing is implemented: no service, no schema, no deployment. The repository is the design record, kept public so the reasoning can be reviewed before implementation starts.',
      'It holds a product requirements document, architecture, component, data-model, API and security specifications, and eleven decision records covering service boundaries, persistence, vector storage, hybrid retrieval, background processing, object storage, provider abstraction, reranking, multi-tenancy, observability and deployment.',
      'Every architectural choice is marked Proposed and awaits owner approval. The recorded next step is one vertical slice: ingest one document type for one tenant, with citations.',
    ],
    docs: [
      { label: 'README', href: `${REPO}/groundline#readme` },
      { label: 'Product requirements', href: `${REPO}/groundline/blob/main/docs/product/RAG-PRD-001.md` },
      { label: 'System architecture', href: `${REPO}/groundline/blob/main/docs/architecture/RAG-ARCH-001.md` },
      { label: 'Security and threat model', href: `${REPO}/groundline/blob/main/docs/architecture/RAG-SEC-001.md` },
      { label: 'Eleven decision records', href: `${REPO}/groundline/tree/main/docs/architecture/adr` },
    ],
  },
  {
    slug: 'modelmesh',
    name: 'ModelMesh',
    kind: 'Inference platform',
    tagline: 'Inference control plane, milestone 0',
    oneLine:
      'An AI inference control plane built from the platform layer up. Milestone 0 is the scaffold, the compose stack, the observability wiring and CI.',
    status: { label: 'Milestone 0', tone: 'build', note: 'Platform and observability in place' },
    repo: `${REPO}/ModelMesh`,
    problem: [
      'Serving a model is the easy half. The other half is knowing, later, what a request actually did: which dependency was down, whether readiness was real or optimistic, what a call cost, and where the trace went.',
      'ModelMesh builds that layer first and the routing later. Milestone 0 deliberately contains no inference plane: it puts health semantics, metrics, traces, structured logs, migrations and CI in place, so the features added on top have somewhere honest to report to.',
    ],
    mechanism: {
      stages: [
        { label: 'control plane', detail: 'FastAPI, :8000' },
        { label: 'postgres', detail: 'Alembic baseline' },
        { label: 'redis', detail: 'cache and state' },
        { label: 'kafka', detail: 'KRaft, no ZooKeeper' },
      ],
      note: 'Above it: OpenTelemetry → collector → Jaeger, Prometheus scraping, Grafana dashboards.',
    },
    how: [
      {
        title: 'Health that means something',
        body: 'Liveness never touches a dependency, so a slow database cannot make the process look dead. Readiness checks PostgreSQL, Redis and Kafka concurrently inside a timeout and returns 503 when any critical dependency fails.',
      },
      {
        title: 'One compose stack',
        body: 'PostgreSQL 17, Redis 7.4 and Kafka 4.0 in KRaft mode, with pinned image versions. A uv workspace holds the API in apps/api and shared database, logging and telemetry code in packages/common, with Alembic async migrations from an empty baseline.',
      },
      {
        title: 'Observability from day one',
        body: 'Structured JSON logs carry a request id and the active trace and span ids, and redact sensitive fields by default. Traces flow from the API through the OpenTelemetry collector to Jaeger; Prometheus scrapes the API and the collector; Grafana provisions both datasources and a milestone overview dashboard.',
      },
      {
        title: 'CI that checks the platform',
        body: 'GitHub Actions runs ruff, strict mypy, pytest and compose validation. Twenty unit and offline migration tests cover config, health, logging, metrics and migrations.',
      },
    ],
    stack: [
      { area: 'Runtime', items: ['Python 3.13', 'uv workspace', 'FastAPI', 'uvicorn'] },
      { area: 'Data', items: ['PostgreSQL 17', 'SQLAlchemy async', 'asyncpg', 'Alembic'] },
      { area: 'Infrastructure', items: ['Redis 7.4', 'Kafka 4.0 (KRaft)', 'aiokafka'] },
      { area: 'Observability', items: ['OpenTelemetry', 'Jaeger', 'Prometheus', 'Grafana', 'structlog'] },
      { area: 'Delivery', items: ['Docker Compose', 'GitHub Actions', 'ruff', 'mypy', 'pytest'] },
    ],
    statusDetail: [
      'Milestone 0 was verified on a live local stack: migrations up, down and up again, health endpoints returning 200, all Prometheus targets up, Grafana datasource health and a live trace query returning 200, and traces arriving in Jaeger.',
      'Not built yet, by design: business domain tables, provider adapters and the Next.js dashboard are deferred to milestone 1. There is no working inference plane.',
      'One deliberate pin: Jaeger 2.20.0, because 2.21 removed the HTTP endpoints Grafana uses for datasource health and trace search.',
    ],
    docs: [
      { label: 'README', href: `${REPO}/ModelMesh#readme` },
      { label: 'Architecture baseline', href: `${REPO}/ModelMesh/blob/main/docs/architecture/MM-ARCH-001.md` },
      { label: 'Milestone 0 report', href: `${REPO}/ModelMesh/blob/main/docs/milestone-0-implementation-report.md` },
    ],
  },
]

export const getCaseStudy = (slug: string) => CASE_STUDIES.find((study) => study.slug === slug)
