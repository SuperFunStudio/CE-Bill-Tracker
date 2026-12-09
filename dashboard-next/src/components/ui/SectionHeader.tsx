interface SectionHeaderProps {
  title: string;
  subtitle?: string;
}

export function SectionHeader({ title, subtitle }: SectionHeaderProps) {
  return (
    <div className="mb-4">
      <h2 className="font-serif text-[1.375rem] font-semibold leading-tight tracking-[-0.005em] text-ink sm:text-[1.75rem]">
        {title}
      </h2>
      {subtitle && <p className="mt-1.5 text-base text-ink-muted">{subtitle}</p>}
    </div>
  );
}
