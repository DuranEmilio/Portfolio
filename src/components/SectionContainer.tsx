import type { ReactNode } from "react";

export default function SectionContainer({
  className = "",
  id,
  children,
}: {
  className?: string;
  id?: string;
  children: ReactNode;
}) {
  return (
    <section
      className={`${className} section scroll-m-20 w-full mx-auto container lg:max-w-4xl md:max-w-2xl`}
      id={id}
    >
      {children}
    </section>
  );
}
