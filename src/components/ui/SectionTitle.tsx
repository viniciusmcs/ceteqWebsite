interface SectionTitleProps {
  title: string;
  subtitle?: string;
  centered?: boolean;
}

export function SectionTitle({ title, subtitle, centered }: SectionTitleProps) {
  return (
    <div className={centered ? 'text-center' : ''}>
      <h2 className="text-3xl font-bold text-white md:text-4xl">{title}</h2>
      {subtitle ? <p className="mt-3 text-slate-300">{subtitle}</p> : null}
    </div>
  );
}
