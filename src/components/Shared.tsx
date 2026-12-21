interface WorkflowDiagramProps {
  steps: string[];
  variant?: 'light' | 'dark';
}

export function WorkflowDiagram({ steps, variant = 'light' }: WorkflowDiagramProps) {
  if (steps.length === 0) return null;

  const box = [
    'inline-flex items-center justify-center rounded border px-3 py-2 text-[11px] font-medium leading-snug text-center',
    variant === 'dark' ? 'border-white/20 bg-white/10 text-white' : 'border-navy-200 bg-navy-50 text-navy-900',
  ].join(' ');
  const arrow = variant === 'dark' ? 'text-white/50' : 'text-accent-500';

  return (
    <div className="flex flex-wrap items-center gap-x-2 gap-y-3">
      {steps.map((step, index) => (
        <div key={`${step}-${index}`} className="flex items-center gap-2">
          {index > 0 && <span className={`text-sm font-bold ${arrow}`}>&rarr;</span>}
          <span className={box}>{step}</span>
        </div>
      ))}
    </div>
  );
}
