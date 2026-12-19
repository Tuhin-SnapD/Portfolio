import type { MechanismStage } from '@/data/work'

/**
 * The mechanism diagrams use the same language as the project cards on the
 * GitHub profile README: a left-to-right chain of stages, a gate where a
 * decision or checkpoint happens, and an artifact box for what comes out.
 */
export function Mechanism({ stages, note }: { stages: MechanismStage[]; note: string }) {
  return (
    <div className="brut bg-card p-4 sm:p-5">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-stretch">
        {stages.map((stage, i) => (
          <div key={stage.label} className="flex flex-1 items-stretch gap-2">
            <div
              className={[
                'flex flex-1 flex-col justify-center border-[3px] p-3',
                stage.kind === 'artifact'
                  ? 'border-foreground bg-primary text-background'
                  : stage.kind === 'gate'
                    ? 'border-dashed border-accent bg-background'
                    : 'border-foreground bg-background',
              ].join(' ')}
            >
              <span className="font-mono text-[0.7rem] font-bold uppercase tracking-[0.06em]">{stage.label}</span>
              {stage.detail && (
                <span
                  className={[
                    'mt-1 text-[0.72rem] leading-4',
                    stage.kind === 'artifact' ? 'text-background/80' : 'text-muted-foreground',
                  ].join(' ')}
                >
                  {stage.detail}
                </span>
              )}
            </div>
            {i < stages.length - 1 && (
              <span aria-hidden="true" className="flex items-center justify-center px-1 text-accent sm:px-0">
                <span className="sm:hidden">↓</span>
                <span className="hidden sm:inline">→</span>
              </span>
            )}
          </div>
        ))}
      </div>
      <p className="mt-4 border-t-2 border-foreground/30 pt-3 font-mono text-[0.7rem] uppercase leading-5 tracking-[0.08em] text-muted-foreground">
        {note}
      </p>
    </div>
  )
}
