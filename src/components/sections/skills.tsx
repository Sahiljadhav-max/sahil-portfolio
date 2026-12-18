import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import {
  skillGroups,
  currentlyLearning,
} from "@/data/skills";

export function Skills() {
  return (
    <section
      id="skills"
      className="section-spacing border-t border-border"
      aria-label="Technical skills"
    >
      <Container>
        <SectionHeading
          number="04"
          label="Skills"
          title="My Technical Toolkit"
        />

        <p className="text-body readable-width mt-4 text-muted">
          Technologies, tools and approaches I use to
          turn ideas into practical solutions.
        </p>

        <div className="mt-12 grid grid-cols-1 gap-x-12 gap-y-10 md:grid-cols-2">
          {skillGroups.map((group) => (
            <article
              key={group.number}
              className="border-t border-border pt-6"
            >
              <div className="flex items-center gap-4">
                <span className="font-mono text-xs text-accent">
                  {group.number}
                </span>

                <h3 className="text-xl font-semibold tracking-tight text-foreground">
                  {group.title}
                </h3>
              </div>

              <p className="mt-3 text-sm leading-relaxed text-muted">
                {group.description}
              </p>

              <div className="mt-5 flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-md border border-border bg-surface px-3 py-2 text-sm text-muted transition-colors hover:border-accent/50 hover:text-foreground"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>

        {/* Continuous learning */}
        <div className="mt-12 rounded-xl border border-border bg-surface p-6 sm:p-8">
          <p className="text-eyebrow text-accent">
            Continuous Learning
          </p>

          <h3 className="mt-3 text-lg font-semibold text-foreground">
            Currently Exploring
          </h3>

          <div className="mt-4 flex flex-wrap gap-3">
            {currentlyLearning.map((skill) => (
              <span
                key={skill}
                className="rounded-md border border-accent/30 px-4 py-2 text-sm text-accent"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}