import type { CaseStudySection as SectionData } from "@/types/case-study";

interface CaseStudySectionProps {
  number: string;
  section: SectionData;
}

export function CaseStudySection({
  number,
  section,
}: CaseStudySectionProps) {
  return (
    <section className="border-t border-border py-12 md:py-16">
      <div className="grid gap-6 md:grid-cols-[1fr_2fr] md:gap-12">
        <div>
          <span className="text-xs font-medium tracking-widest text-accent">
            {number}
          </span>

          <h2 className="mt-3 text-2xl font-semibold tracking-tight md:text-3xl">
            {section.title}
          </h2>
        </div>

        <div>
          <p className="leading-relaxed text-muted">
            {section.description}
          </p>

          {section.points && (
            <ul className="mt-6 space-y-4">
              {section.points.map((point) => (
                <li
                  key={point}
                  className="flex items-start gap-3 leading-relaxed"
                >
                  <span
                    aria-hidden="true"
                    className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                  />

                  <span className="text-muted">
                    {point}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </section>
  );
}