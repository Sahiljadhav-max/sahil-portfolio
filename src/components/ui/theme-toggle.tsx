"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();

  function toggleTheme() {
    setTheme(resolvedTheme === "dark" ? "light" : "dark");
  }

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label="Toggle color theme"
      title="Switch color theme"
      className="
        relative inline-flex h-8 w-16 shrink-0
        items-center justify-between rounded-full
        border border-border bg-surface px-2
        transition-colors hover:border-accent
        cursor-pointer
      "
    >
      <Sun
        size={14}
        aria-hidden="true"
        className="relative z-10 text-accent-foreground dark:text-muted"
      />

      <Moon
        size={14}
        aria-hidden="true"
        className="relative z-10 text-muted dark:text-accent-foreground"
      />

      <span
        aria-hidden="true"
        className="
          absolute left-1 h-6 w-6 rounded-full
          bg-accent transition-transform duration-300
          dark:translate-x-[30px]
        "
      />
    </button>
  );
}