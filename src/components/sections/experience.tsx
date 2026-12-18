import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { experience, education } from "@/data/experience";

export function Experience() {
  return (
    <section
      id="experience"
      className="section-spacing border-t border-border"
      aria-label="Experience and education"
    >
      <Container>
        <SectionHeading
          number="05"
          label="Experience"
          title="My Professional Journey"
        />

        <p className="text-body readable-width mt-4 text-muted">
          Building practical experience through professional
          work, structured learning and hands-on projects.
        </p>

        {/* Experience timeline */}
        <div className="mt-14">
          <h3 className="mb-8 text-2xl font-semibold tracking-tight text-foreground">
            Experience & Training
          </h3>

          <div className="ml-2 space-y-12 border-l border-border pl-6 sm:pl-10">
            {experience.map((item) => (
              <article
                key={item.id}
                className="relative"
              >
                {/* Timeline marker */}
                <span
                  aria-hidden="true"
                  className="absolute -left-[29px] top-1.5 h-2.5 w-2.5 rounded-full bg-accent sm:-left-[45px]"
                />

                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span className="text-eyebrow text-accent">
                    {item.type}
                  </span>

                  {item.period && (
                    <span className="font-mono text-xs text-muted">
                      {item.period}
                    </span>
                  )}
                </div>

                <h4 className="mt-4 text-xl font-semibold tracking-tight text-foreground sm:text-2xl">
                  {item.role}
                </h4>

                <p className="mt-2 text-sm font-medium text-accent">
                  {item.organization}
                </p>

                <p className="mt-4 text-sm leading-relaxed text-muted sm:text-base">
                  {item.description}
                </p>

                <ul className="mt-5 space-y-3">
                  {item.highlights.map((highlight) => (
                    <li
                      key={highlight}
                      className="flex items-start gap-3 text-sm leading-relaxed text-muted"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                      />

                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-6 flex flex-wrap gap-2">
                  {item.technologies.map((technology) => (
                    <span
                      key={technology}
                      className="rounded-md border border-border bg-surface px-3 py-1.5 text-xs text-muted"
                    >
                      {technology}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* Education */}
        <div className="mt-16 border-t border-border pt-12">
          <h3 className="mb-8 text-2xl font-semibold tracking-tight text-foreground">
            Education
          </h3>

          <div className="grid gap-6">
            {education.map((item) => (
              <article
                key={item.id}
                className="rounded-xl border border-border bg-surface p-6 sm:p-8"
              >
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span className="text-eyebrow text-accent">
                    Undergraduate Degree
                  </span>

                  <span className="font-mono text-xs text-muted">
                    {item.period}
                  </span>
                </div>

                <h4 className="mt-5 text-xl font-semibold tracking-tight text-foreground sm:text-2xl">
                  {item.degree}
                </h4>

                <p className="mt-3 text-sm text-muted sm:text-base">
                  {item.institution}
                </p>

                <p className="mt-2 text-sm text-muted">
                  {item.university} · {item.location}
                </p>

                <div className="mt-6 border-t border-border pt-5">
                  <p className="text-eyebrow text-muted">
                    Academic Performance
                  </p>

                  <p className="mt-2 text-2xl font-semibold text-accent">
                    {item.grade}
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