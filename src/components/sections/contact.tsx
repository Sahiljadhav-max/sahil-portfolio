import { ArrowUpRight, Mail } from "lucide-react";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { contact } from "@/data/contact";
import { profile } from "@/data/profile";

export function Contact() {
  const socialLinks = [
    {
      label: "LinkedIn",
      href: profile.socialLinks.linkedin,
    },
    {
      label: "GitHub",
      href: profile.socialLinks.github,
    },
  ].filter((link) => link.href);

  return (
    <section
      id="contact"
      className="section-spacing border-t border-border"
      aria-label="Contact"
    >
      <Container>
        <SectionHeading
          number="07"
          label="Contact"
          title="Let's Connect."
        />

        <p className="text-body readable-width mt-4 text-muted">
          I&apos;m open to opportunities, meaningful collaborations
          and conversations around data analytics, generative AI
          and technology.
        </p>

        <div className="mt-10 flex items-center gap-2">
          <span
            aria-hidden="true"
            className="h-2 w-2 rounded-full bg-accent"
          />

          <span className="text-sm text-muted">
            {contact.availability}
          </span>
        </div>

        <a
          href={`mailto:${profile.socialLinks.email}`}
          className="group mt-8 inline-flex max-w-full items-center gap-3 break-all text-xl font-semibold tracking-tight text-foreground transition-colors hover:text-accent sm:text-3xl"
        >
          {profile.socialLinks.email}

          <ArrowUpRight
            size={24}
            className="shrink-0 text-accent transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 motion-reduce:transform-none"
          />
        </a>

        <div className="mt-8 flex flex-wrap gap-3">
          <a
            href={`mailto:${profile.socialLinks.email}`}
            className="inline-flex items-center gap-2 rounded-md bg-accent px-5 py-3 text-sm font-medium text-accent-foreground transition-opacity hover:opacity-90"
          >
            <Mail size={16} />
            Send an Email
          </a>

          {socialLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-md border border-border px-5 py-3 text-sm font-medium text-foreground transition-colors hover:border-accent/50 hover:text-accent"
            >
              {link.label}
              <ArrowUpRight size={15} />
            </a>
          ))}
        </div>

        <p className="mt-8 text-sm text-muted">
          Based in {contact.location}
        </p>
      </Container>
    </section>
  );
}