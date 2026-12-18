import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { about } from "@/data/about";

export function About() {
  return (
    <section
      id="about"
      className="section-spacing border-t border-border"
      aria-label="About me"
    >
      <Container>
        <SectionHeading
          number="02"
          label="About"
          title={about.title}
        />

        <div className="mt-12 grid grid-cols-1 gap-12 lg:grid-cols-[1.2fr_1fr] lg:gap-20">
          {/* Professional introduction */}
          <div className="space-y-6">
            {about.paragraphs.map((paragraph, index) => (
              <p
                key={index}
                className="text-body text-muted leading-relaxed"
              >
                {paragraph}
              </p>
            ))}
          </div>

          {/* Professional details */}
          <div className="rounded-xl border border-border bg-surface p-6 sm:p-8">
            <dl className="divide-y divide-border">
              {about.details.map((detail) => (
                <div
                  key={detail.label}
                  className="py-4 first:pt-0 last:pb-0"
                >
                  <dt className="text-eyebrow text-accent">
                    {detail.label}
                  </dt>

                  <dd className="mt-2 text-sm font-medium text-foreground sm:text-base">
                    {detail.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </Container>
    </section>
  );
}