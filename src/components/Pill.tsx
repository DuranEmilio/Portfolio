import type { ReactNode } from "react";

/** Rounded link. External URLs open in a new tab; `primary` is the filled variant. */
export default function Pill({
  href,
  primary,
  children,
}: {
  href: string;
  primary?: boolean;
  children: ReactNode;
}) {
  const external = /^https?:/.test(href);
  return (
    <a
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener" : undefined}
      className={`flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium transition-colors ${primary ? "border-ink bg-ink text-paper hover:border-accent hover:bg-accent" : "border-ink/20 hover:border-ink hover:bg-ink hover:text-paper"}`}
    >
      {children}
    </a>
  );
}
