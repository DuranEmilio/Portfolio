import type { ReactNode, SVGProps } from "react";
import AstroIcon from "../icons/AstroIcon";
import Firebase from "../icons/Firebase";
import Markdown from "../icons/Markdown";
import NextJS from "../icons/NextJS";
import PostgreSQL from "../icons/PostgreSQL";
import ReactIcon from "../icons/ReactIcon";
import Tailwind from "../icons/Tailwind";
import Wordpress from "../icons/Wordpress";

// Tags are plain names in the content; the ones listed here get an icon.
// The same icon shows up many times per page, so tags only reference it with <use>:
// build.tsx appends each icon a page uses, once, as a <symbol>.
export const ICONS: Record<
  string,
  (props: SVGProps<SVGSVGElement>) => ReactNode
> = {
  Astro: AstroIcon,
  Firebase,
  Markdown,
  "Next.js": NextJS,
  PostgreSQL,
  React: ReactIcon,
  "Tailwind CSS": Tailwind,
  WordPress: Wordpress,
};

export const iconId = (tag: string) =>
  `icon-${tag.toLowerCase().replace(/[^a-z]+/g, "-")}`;

export default function Tags({ tags }: { tags: string[] }) {
  return (
    <ul className="flex flex-wrap gap-2">
      {tags.map((tag) => (
        <li
          key={tag}
          className="flex items-center gap-1.5 rounded-full border border-ink/20 px-2.5 py-1 font-mono text-xs"
        >
          {tag in ICONS && (
            <svg className="size-3.5" aria-hidden="true">
              <use href={`#${iconId(tag)}`} />
            </svg>
          )}
          {tag}
        </li>
      ))}
    </ul>
  );
}
