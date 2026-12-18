import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { ProjectCard } from "@/components/ui/project-card";
import { featuredProjects } from "@/data/featured-projects";

export function Projects() {
  return (
    <section
      id="projects"
      className="section-spacing border-t border-border"
      aria-label="Featured projects"
    >
      <Container>
        <SectionHeading
          number="03"
          label="Projects"
          title="Things I've Built"
        />

        <p className="text-body readable-width mt-4 text-muted">
          Exploring practical applications of data analytics,
          generative AI and intelligent automation through
          hands-on projects.
        </p>

        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-2 lg:gap-8">
          {featuredProjects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
            />
          ))}
        </div>
      </Container>
    </section>
  );
}