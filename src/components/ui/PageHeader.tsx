type PageHeaderProps = {
  eyebrow: string;
  title: string;
  description: string;
};

export function PageHeader({ eyebrow, title, description }: PageHeaderProps) {
  return (
    <header className="space-y-3">
      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand/60">
        {eyebrow}
      </p>
      <h1 className="text-3xl font-semibold tracking-tight text-brand sm:text-4xl">
        {title}
      </h1>
      <p className="max-w-2xl text-sm leading-relaxed text-brand/70 sm:text-base">
        {description}
      </p>
      <div className="h-0.5 w-12 bg-gold" aria-hidden="true" />
    </header>
  );
}
