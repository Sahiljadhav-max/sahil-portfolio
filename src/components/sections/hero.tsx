import { ArrowDown, ArrowUpRight } from "lucide-react";
import { CinematicBackground } from "@/components/layout/cinematic-background";
import { Container } from "@/components/ui/container";
import { ActionLink } from "@/components/ui/action-link";
import { Reveal } from "@/components/animations/reveal";
import { ResumeDropdown } from "@/components/ui/resume-dropdown";
import { profile } from "@/data/profile";

export function Hero() {
  return (
    <section
      id="home"
      className="relative isolate flex min-h-[calc(100svh-5rem)] items-center overflow-hidden py-24"
    >
      <CinematicBackground />

      <Container className="relative z-10">
        <div className="max-w-5xl">
          {/* Availability */}
          <Reveal delay={0}>
            <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-border bg-surface/60 px-4 py-2">
              <span className="h-2 w-2 rounded-full bg-accent" />

              <span className="text-xs text-muted">
                {profile.availability}
              </span>
            </div>
          </Reveal>

          {/* Introduction */}
          <Reveal delay={0.1}>
            <p className="text-eyebrow mb-6 text-accent">
              Hello, I&apos;m
            </p>
          </Reveal>

          {/* Name */}
          <Reveal delay={0.2}>
            <h1 className="text-hero heading-balance">
              {profile.name}
              <span className="text-accent">.</span>
            </h1>
          </Reveal>

          {/* Professional identity */}
          <Reveal delay={0.3}>
            <p className="mt-6 text-xl font-medium text-muted sm:text-2xl lg:text-3xl">
              {profile.roles.join(" · ")}
            </p>
          </Reveal>

          {/* Description */}
          <Reveal delay={0.4}>
            <p className="text-body readable-width mt-8 text-muted">
              {profile.headline}
              <br />
              {profile.description}
            </p>
          </Reveal>

          {/* Actions */}
          <Reveal delay={0.5}>
            <div className="mt-10 flex flex-wrap items-start gap-4">
              <ActionLink href="#projects">
                View Projects
                <ArrowUpRight size={16} />
              </ActionLink>

              <ResumeDropdown resumes={profile.resumes} />
            </div>
          </Reveal>
        </div>
      </Container>

      {/* Scroll indicator */}
      <a
        href="#about"
        aria-label="Scroll to About section"
        className="absolute bottom-8 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-3 text-muted transition-colors hover:text-accent"
      >
        <span className="text-eyebrow">
          Scroll to explore
        </span>

        <ArrowDown size={18} />
      </a>
    </section>
  );
}