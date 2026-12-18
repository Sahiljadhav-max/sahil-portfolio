import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { impactMetrics, achievements } from "@/data/impact";

export function Impact() {
  return (
    <section
      id="impact"
      className="section-spacing border-t border-border"
      aria-label="Impact and achievements"
    >
      <Container>
        <SectionHeading
          number="06"
          label="Impact"
          title="Results That Matter"
        />

        <p className="text-body readable-width mt-4 text-muted">
          Measuring progress through practical outcomes,
          validated results and meaningful achievements.
        </p>

        {/* Impact metrics */}
        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2">
          {impactMetrics.map((metric) => (
            <article
              key={metric.id}
              className="rounded-xl border border-border bg-surface p-6 transition-colors duration-300 hover:border-accent/50 sm:p-8"
            >
              <p className="text-eyebrow text-muted">
                {metric.project}
              </p>

              <p className="mt-5 text-4xl font-semibold tracking-tight text-accent sm:text-5xl">
                {metric.value}
              </p>

              <h3 className="mt-3 text-lg font-semibold text-foreground">
                {metric.label}
              </h3>

              <p className="mt-3 text-sm leading-relaxed text-muted">
                {metric.description}
              </p>
            </article>
          ))}
        </div>

        {/* Benchmark context */}
        <p className="mt-5 text-xs leading-relaxed text-muted">
          ContextClean metrics are based on controlled synthetic
          benchmark evaluations across three datasets in live AI
          mode. Results may vary on unseen real-world datasets.
        </p>

        {/* Achievements */}
        <div className="mt-16 border-t border-border pt-12">
          <h3 className="text-2xl font-semibold tracking-tight text-foreground">
            Selected Achievements
          </h3>

          <div className="mt-8">
            {achievements.map((achievement, index) => (
              <article
                key={achievement.id}
                className="flex items-start gap-5 border-b border-border py-6 sm:gap-8"
              >
                <span className="mt-1 shrink-0 font-mono text-xs text-accent">
                  {String(index + 1).padStart(2, "0")}
                </span>

                <div>
                  <h4 className="text-lg font-semibold text-foreground">
                    {achievement.title}
                  </h4>

                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {achievement.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}