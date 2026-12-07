const groups = [
  { area: 'Languages', list: ['Python', 'C++', 'JavaScript', 'TypeScript', 'SQL', 'Rust'] },
  { area: 'Backend', list: ['Django', 'Flask', 'Tornado', 'Node.js', 'REST APIs', 'Microservices'] },
  { area: 'Infrastructure', list: ['Kafka', 'RabbitMQ', 'Redis', 'Docker', 'AWS', 'Kubernetes', 'Terraform'] },
  { area: 'Data', list: ['PostgreSQL', 'MySQL', 'DynamoDB', 'Oracle'] },
  { area: 'Frontend', list: ['React', 'Vite', 'Tailwind CSS'] },
  { area: 'Interests', list: ['Distributed systems', 'Search engines', 'Payment infrastructure', 'API design', 'Observability', 'Data pipelines'] },
]

export function SkillsSection() {
  return (
    <section id="skills" className="bg-secondary/55 py-20 sm:py-24">
      <div className="section-shell">
        <div className="grid gap-12 lg:grid-cols-[0.7fr_1.3fr] lg:gap-24">
          <div>
            <p className="mono-label">02 / Technical identity</p>
            <h2 className="section-heading mt-5">What I work with.</h2>
            <p className="mt-6 max-w-sm leading-7 text-muted-foreground">
              Tools picked up shipping and operating real systems, not from a checklist.
            </p>
          </div>
          <dl className="border-t border-border">
            {groups.map((group) => (
              <div key={group.area} className="grid gap-3 border-b border-border py-5 sm:grid-cols-[10rem_1fr] sm:gap-8">
                <dt className="mono-label pt-1.5">{group.area}</dt>
                <dd>
                  <ul className="flex flex-wrap gap-x-2 gap-y-2">
                    {group.list.map((item, i) => (
                      <li key={item} className="text-[0.95rem] leading-7">
                        {item}{i < group.list.length - 1 && <span className="ml-2 text-primary">·</span>}
                      </li>
                    ))}
                  </ul>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  )
}
