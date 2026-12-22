const groups = [
  { area: 'Languages', list: ['Python', 'C++', 'JavaScript', 'TypeScript', 'SQL', 'Rust'] },
  { area: 'Backend', list: ['Django', 'Flask', 'Tornado', 'Node.js', 'REST APIs', 'Microservices'] },
  { area: 'Infrastructure', list: ['Kafka', 'RabbitMQ', 'Redis', 'Docker', 'AWS', 'Kubernetes', 'Terraform'] },
  { area: 'Data', list: ['PostgreSQL', 'MySQL', 'DynamoDB', 'Oracle'] },
  { area: 'Frontend', list: ['React', 'Vite', 'Tailwind CSS'] },
  {
    area: 'Interests',
    list: [
      'Distributed systems',
      'Search engines',
      'Payment infrastructure',
      'API design',
      'Observability',
      'Data pipelines',
    ],
  },
]

export function SkillsSection() {
  return (
    <section id="skills" className="scroll-mt-28 border-t-[3px] border-foreground bg-card py-16 sm:py-24">
      <div className="section-shell">
        <div className="grid gap-10 lg:grid-cols-[0.7fr_1.3fr] lg:gap-16">
          <div>
            <p className="label text-accent">02 / Technical identity</p>
            <h2 className="section-heading mt-4">What I work with.</h2>
            <p className="mt-5 max-w-sm text-[1.02rem] leading-8 text-muted-foreground">
              Tools picked up shipping and operating real systems, not from a checklist.
            </p>
          </div>
          <dl className="border-t-[3px] border-foreground">
            {groups.map((group) => (
              <div
                key={group.area}
                className="grid gap-3 border-b-[3px] border-foreground py-5 sm:grid-cols-[8.5rem_1fr] sm:gap-6"
              >
                <dt className="label pt-1.5 text-accent">{group.area}</dt>
                <dd className="flex flex-wrap gap-2">
                  {group.list.map((item) => (
                    <span key={item} className="chip bg-background">
                      {item}
                    </span>
                  ))}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  )
}
