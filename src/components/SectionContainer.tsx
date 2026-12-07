import type { ReactNode } from "react";

export default function SectionContainer({
  id,
  index,
  title,
  children,
}: {
  id: string;
  index: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <section id={id} className="border-t border-ink/10 py-20 md:py-28">
      <header className="mb-10 flex items-baseline justify-between md:mb-14">
        <h2 className="text-4xl font-semibold tracking-tight md:text-6xl">
          {title}
          <span className="text-accent">.</span>
        </h2>
        <span className="font-mono text-sm text-ink/60">{index}</span>
      </header>
      {children}
    </section>
  );
}
