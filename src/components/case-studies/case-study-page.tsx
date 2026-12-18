import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, ArrowUpRight } from "lucide-react";

import type { CaseStudy } from "@/types/case-study";

import { CaseStudySection } from "./case-study-section";
import { CaseStudyMetrics } from "./case-study-metrics";

interface CaseStudyPageProps {
  project: CaseStudy;
}

export function CaseStudyPage({
  project,
}: CaseStudyPageProps) {
  return (
    <main className="mx-auto w-full max-w-6xl px-6 pb-24 pt-12 md:px-10 md:pt-20">
      <Link
        href="/#projects"
        className="inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-accent"
      >
        <ArrowLeft size={16} />
        Back to projects
      </Link>

      {/* Project introduction */}

      <header className="pb-12 pt-12 md:pb-16 md:pt-20">
        <div className="flex flex-wrap items-center gap-3">
          <span className="text-xs font-medium uppercase tracking-widest text-accent">
            {project.category}
          </span>

          <span className="rounded-full border border-border px-3 py-1 text-xs text-muted">
            {project.status}
          </span>
        </div>

        <h1 className="mt-6 text-4xl font-semibold tracking-tight sm:text-5xl md:text-7xl">
          {project.title}
          <span className="text-accent">.</span>
        </h1>

        <p className="mt-5 text-lg text-muted md:text-2xl">
          {project.subtitle}
        </p>

        <p className="mt-8 max-w-3xl leading-relaxed text-muted">
          {project.overview}
        </p>

        <div className="mt-8">
          <p className="text-xs uppercase tracking-widest text-muted">
            My Role
          </p>

          <p className="mt-2 font-medium">
            {project.role}
          </p>
        </div>

        <div className="mt-8 flex flex-wrap gap-2">
          {project.technologies.map((technology) => (
            <span
              key={technology}
              className="rounded-md border border-border px-3 py-1.5 text-xs text-muted"
            >
              {technology}
            </span>
          ))}
        </div>

        {project.links.length > 0 && (
          <div className="mt-8 flex flex-wrap gap-3">
            {project.links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg bg-accent px-5 py-3 text-sm font-medium text-background"
              >
                {link.label}
                <ArrowUpRight size={16} />
              </a>
            ))}
          </div>
        )}
      </header>

      {/* Project screenshots */}

      {project.images.length > 0 && (
        <section className="space-y-8 pb-12">
          {project.images.map((image) => (
            <figure key={image.src}>
              <div className="relative aspect-video overflow-hidden rounded-xl border border-border bg-surface">
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, 1100px"
                  className="object-contain"
                />
              </div>

              {image.caption && (
                <figcaption className="mt-3 text-center text-sm text-muted">
                  {image.caption}
                </figcaption>
              )}
            </figure>
          ))}
        </section>
      )}

      {/* Project metrics */}

      <CaseStudyMetrics metrics={project.metrics} />

      {/* Case study content */}

      <CaseStudySection
        number="01"
        section={project.problem}
      />

      <CaseStudySection
        number="02"
        section={project.solution}
      />

      <CaseStudySection
        number="03"
        section={project.architecture}
      />

      <CaseStudySection
        number="04"
        section={project.features}
      />

      <CaseStudySection
        number="05"
        section={project.results}
      />

      {project.limitations?.length ? (
        <CaseStudySection
          number="06"
          section={{
            title: "Limitations",
            description:
              "Current constraints and considerations when interpreting the project outcomes.",
            points: project.limitations,
          }}
        />
      ) : null}

      {project.futureImprovements?.length ? (
        <CaseStudySection
          number="07"
          section={{
            title: "Future Scope",
            description:
              "Potential improvements and directions for further development.",
            points: project.futureImprovements,
          }}
        />
      ) : null}

      {/* Return navigation */}

      <div className="border-t border-border pt-12">
        <Link
          href="/#projects"
          className="inline-flex items-center gap-2 text-sm font-medium text-accent"
        >
          <ArrowLeft size={16} />
          Explore other projects
        </Link>
      </div>
    </main>
  );
}