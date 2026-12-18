import type { ComponentPropsWithoutRef } from "react";

interface ActionLinkProps
  extends ComponentPropsWithoutRef<"a"> {
  variant?: "primary" | "secondary";
}

export function ActionLink({
  children,
  variant = "primary",
  className = "",
  ...props
}: ActionLinkProps) {
  const baseStyles =
    "group inline-flex min-h-11 items-center justify-center gap-2 rounded-md px-5 py-3 text-sm font-medium transition-[background-color,border-color,color,box-shadow,transform] duration-200 ease-out motion-safe:hover:-translate-y-0.5 motion-safe:active:translate-y-0 motion-reduce:transition-none [&>svg]:transition-transform [&>svg]:duration-200 motion-reduce:[&>svg]:transition-none";

  const variants = {
    primary:
      "bg-accent text-accent-foreground hover:bg-accent-hover hover:shadow-[0_6px_24px_var(--accent-glow)] motion-safe:hover:[&>svg]:translate-x-0.5",

    secondary:
      "border border-border text-foreground hover:border-accent hover:bg-accent-soft",
  };

  return (
    <a
      {...props}
      className={`${baseStyles} ${variants[variant]} ${className}`}
    >
      {children}
    </a>
  );
}