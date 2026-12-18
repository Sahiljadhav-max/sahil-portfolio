import { ArrowUp } from "lucide-react";
import { Container } from "@/components/ui/container";

export function Footer() {
  return (
    <footer className="border-t border-border">
      <Container>
        <div className="flex flex-col gap-6 py-8 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm font-medium text-foreground">
              Sahil Jadhav
              <span className="text-accent">.</span>
            </p>

            <p className="mt-2 text-xs text-muted">
              © 2026 Sahil Jadhav. All rights reserved.
            </p>
          </div>

          <p className="text-xs text-muted">
            Designed with intention. Built with curiosity.
          </p>

          <a
            href="#home"
            aria-label="Back to top"
            className="group inline-flex w-fit items-center gap-2 text-xs text-muted transition-colors hover:text-accent"
          >
            Back to top

            <ArrowUp
              size={14}
              className="transition-transform group-hover:-translate-y-1 motion-reduce:transform-none"
            />
          </a>
        </div>
      </Container>
    </footer>
  );
}