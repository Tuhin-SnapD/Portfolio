const items = [
  'Software Engineer 2 @ PayU',
  'Backend · Distributed systems · Fintech',
  '7 projects, all code public',
  'Bengaluru, India',
  'Byte & Tell · learn in public',
  'Python · C++ · Kafka · Kubernetes',
]

function Run({ hidden = false }: { hidden?: boolean }) {
  return (
    <div className="flex shrink-0 items-center" aria-hidden={hidden || undefined}>
      {items.map((item) => (
        <span key={item} className="flex items-center whitespace-nowrap">
          <span className="px-4 text-[0.8rem] leading-none">★</span>
          <span className="label whitespace-nowrap text-[0.66rem] tracking-[0.16em]">{item}</span>
        </span>
      ))}
    </div>
  )
}

export function Ticker() {
  return (
    <div className="overflow-hidden border-b-[3px] border-foreground bg-accent text-background">
      <div className="ticker-track py-2">
        <Run />
        <Run hidden />
      </div>
    </div>
  )
}
