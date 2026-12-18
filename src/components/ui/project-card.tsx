
import Link from "next/link";
import { ArrowUpRight, Code2, Layers3 } from "lucide-react";
import Image from "next/image";
import type { featuredProjects } from "@/data/featured-projects";

type Project = (typeof featuredProjects)[number];

interface ProjectCardProps {
  project: Project;
}

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <article className="group overflow-hidden rounded-xl border border-border bg-surface transition-[border-color,box-shadow,transform] duration-300 ease-out hover:border-accent/50 hover:shadow-[0_8px_32px_var(--accent-soft)] motion-safe:hover:-translate-y-1 focus-within:border-accent/50 motion-reduce:transition-none">
      {/* Project image or placeholder */}
      <div className="relative aspect-video overflow-hidden border-b border-border">
        {project.image ? (
          <Image
            src={project.image}
            alt={`${project.title} interface`}
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover transition-transform duration-500 ease-out motion-safe:group-hover:scale-[1.025] motion-reduce:transition-none"
          />
        ) : (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 bg-gradient-to-br from-accent-soft via-surface to-surface">
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-accent/20 bg-accent-soft">
              <Layers3
                size={30}
                strokeWidth={1.5}
                className="text-accent"
                aria-hidden="true"
              />
            </div>

            <span className="text-xs font-medium uppercase tracking-[0.2em] text-muted">
              {project.category}
            </span>
          </div>
        )}
      </div>

      <div className="flex flex-col gap-6 p-6 sm:p-8">
        {/* Category and project number */}
        <div className="flex items-center justify-between">
          <span className="text-eyebrow text-accent">
            {project.category}
          </span>

          <span className="font-mono text-xs text-muted">
            / {project.number}
          </span>
        </div>

        {/* Project introduction */}
        <div>
          <h3 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
            {project.title}
          </h3>

          <p className="mt-2 text-sm text-accent">
            {project.subtitle}
          </p>

          <p className="mt-5 text-sm leading-relaxed text-muted sm:text-base">
            {project.description}
          </p>
        </div>

        {/* Project highlights */}
        <div className="border-y border-border py-6">
          <div className="grid grid-cols-3 gap-3">
            {project.metrics.map((metric) => (
              <div key={metric.label}>
                <p className="text-xl font-semibold tracking-tight text-accent sm:text-2xl">
                  {metric.value}
                </p>

                <p className="mt-2 text-xs leading-relaxed text-muted">
                  {metric.label}
                </p>
              </div>
            ))}
          </div>

          <p className="mt-4 text-xs leading-relaxed text-muted">
            {project.metricsNote}
          </p>
        </div>

        {/* Technology stack */}
        <div className="flex flex-wrap gap-2">
          {project.technologies.map((technology) => (
            <span
              key={technology}
              className="rounded-md border border-border px-3 py-1.5 text-xs text-muted transition-colors duration-200 hover:border-accent/30 hover:bg-accent-soft hover:text-accent motion-reduce:transition-none"
            >
              {technology}
            </span>
          ))}
        </div>

        {/* Project actions */}
        <div className="flex flex-wrap items-center gap-5 pt-2">
          <Link
            href={project.caseStudyUrl}
            className="group/case-study inline-flex items-center gap-2 text-sm font-medium text-accent transition-colors duration-200 hover:text-accent-hover motion-reduce:transition-none"
          >
            View Case Study
            <ArrowUpRight className="h-4 w-4 transition-transform duration-200 ease-out motion-safe:group-hover/case-study:translate-x-0.5 motion-safe:group-hover/case-study:-translate-y-0.5 motion-reduce:transition-none" />
          </Link>

          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group/github inline-flex items-center gap-2 text-sm text-muted transition-colors duration-200 hover:text-accent motion-reduce:transition-none"
            >
              <Code2 size={16} />
              GitHub
              <ArrowUpRight
                size={14}
                className="transition-transform duration-200 ease-out motion-safe:group-hover/github:translate-x-0.5 motion-safe:group-hover/github:-translate-y-0.5 motion-reduce:transition-none"
              />
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
