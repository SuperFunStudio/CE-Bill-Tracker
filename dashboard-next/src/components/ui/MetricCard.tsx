interface MetricCardProps {
  label: string;
  value: string | number;
  sublabel?: string;
  accent?: boolean;
  compact?: boolean;
}

export function MetricCard({ label, value, sublabel, accent, compact }: MetricCardProps) {
  return (
    <div className={`bg-raised border border-rule rounded-lg ${compact ? 'p-2' : 'p-4'}`}>
      <div className={`text-ink-subtle uppercase tracking-wider mb-0.5 ${compact ? 'text-meta' : 'text-xs'}`}>
        {label}
      </div>
      <div className={`font-bold ${accent ? 'text-ink' : 'text-ink'} ${compact ? 'text-lg' : 'text-2xl'}`}>
        {value}
      </div>
      {sublabel && !compact && (
        <div className="text-ink-subtle text-xs mt-1">{sublabel}</div>
      )}
    </div>
  );
}
