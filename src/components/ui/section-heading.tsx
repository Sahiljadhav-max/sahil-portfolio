interface SectionHeadingProps {
  number: string;
  label: string;
  title: string;
  description?: string;
}

export function SectionHeading({
  number,
  label,
  title,
  description,
}: SectionHeadingProps) {
  return (
    <div className="mb-10 sm:mb-14">
      <div className="mb-4 flex items-center gap-4">
        <span
          aria-hidden="true"
          className="font-mono text-sm text-accent"
        >
          {number}
        </span>

        <span
          aria-hidden="true"
          className="h-px w-8 bg-accent/50"
        />

        <span className="text-eyebrow text-muted">
          {label}
        </span>
      </div>

      <h2 className="text-section-title heading-balance text-foreground">
        {title}
      </h2>

      {description && (
        <p className="mt-4 text-body readable-width text-muted">
          {description}
        </p>
      )}
    </div>
  );
}