
"use client";

import { useEffect, useId, useRef, useState } from "react";
import { ChevronDown, Download, FileText } from "lucide-react";

interface ResumeDropdownProps {
  resumes: readonly { label: string; href: string }[];
}

export function ResumeDropdown({ resumes }: ResumeDropdownProps) {
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const panelId = useId();

  useEffect(() => {
    if (!open) return;

    function onPointerDown(event: PointerEvent) {
      if (
        event.target instanceof Node &&
        !root.current?.contains(event.target)
      ) {
        setOpen(false);
      }
    }

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
        trigger.current?.focus();
      }
    }

    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);

    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  if (!resumes.length) return null;

  return (
    <div
      ref={root}
      className="relative w-fit max-w-full"
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) {
          setOpen(false);
        }
      }}
    >
      <button
        ref={trigger}
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((value) => !value)}
        className="inline-flex min-h-11 max-w-full items-center justify-center gap-2 rounded-md border border-border px-5 py-3 text-sm font-medium text-foreground transition-colors hover:border-accent hover:bg-accent-soft focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent motion-reduce:transition-none"
      >
        <Download size={16} aria-hidden="true" />

        Download Resume

        <ChevronDown
          size={16}
          aria-hidden="true"
          className={`transition-transform duration-200 motion-reduce:transition-none ${
            open ? "rotate-180" : ""
          }`}
        />
      </button>

      <div
        id={panelId}
        hidden={!open}
        className="absolute right-0 top-full z-50 mt-2 w-64 max-w-[calc(100vw-2rem)] rounded-lg border border-border bg-surface p-1 shadow-lg sm:left-0 sm:right-auto"
      >
        {resumes.map((resume) => (
          <a
            key={resume.href}
            href={resume.href}
            download
            onClick={() => {
              setOpen(false);
              trigger.current?.focus();
            }}
            className="flex min-h-11 items-center gap-3 rounded-md px-3 py-2 text-sm text-foreground transition-colors hover:bg-accent-soft hover:text-accent focus-visible:outline-2 focus-visible:outline-accent motion-reduce:transition-none"
          >
            <FileText
              size={16}
              className="shrink-0 text-accent"
              aria-hidden="true"
            />

            <span className="flex-1">{resume.label}</span>

            <Download
              size={14}
              className="shrink-0"
              aria-hidden="true"
            />
          </a>
        ))}
      </div>
    </div>
  );
}
