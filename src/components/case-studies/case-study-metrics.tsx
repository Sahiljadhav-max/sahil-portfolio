import type { CaseStudyMetric } from "@/types/case-study";

interface CaseStudyMetricsProps {
  metrics: CaseStudyMetric[];
}

export function CaseStudyMetrics({
  metrics,
}: CaseStudyMetricsProps) {
  if (!metrics.length) return null;

  return (
    <section
      aria-label="Project metrics"
      className="grid grid-cols-1 gap-4 py-12 sm:grid-cols-2"
    >
      {metrics.map((metric) => (
        <article
          key={metric.label}
          className="rounded-xl border border-border bg-surface p-6 transition-colors duration-300 hover:border-accent/50 md:p-8"
        >
          <p className="text-4xl font-semibold tracking-tight text-accent md:text-5xl">
            {metric.value}
          </p>

          <h2 className="mt-4 text-base font-medium">
            {metric.label}
          </h2>

          {metric.description && (
            <p className="mt-2 text-sm leading-relaxed text-muted">
              {metric.description}
            </p>
          )}
        </article>
      ))}
    </section>
  );
}