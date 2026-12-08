import type { Content } from "../content";
import Tags from "./Tags";

/** Roles grouped under the company they belong to. */
export default function Experience({ c }: { c: Content }) {
  return c.experience.map(({ company, url, period, roles }) => (
    <div key={company}>
      <header className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 border-t border-ink/10 pt-8">
        <h3 className="text-2xl font-semibold tracking-tight md:text-4xl">
          <a
            href={url}
            target="_blank"
            rel="noopener"
            className="transition-colors hover:text-accent"
          >
            {company}{" "}
            <span className="align-middle font-mono text-base text-ink/60">
              ↗
            </span>
          </a>
        </h3>
        <p className="font-mono text-xs tracking-widest text-ink/60 uppercase">
          {period}
        </p>
      </header>
      <ol className="mt-8">
        {roles.map(({ date, title, description, tags, link }) => (
          <li
            key={title}
            className="reveal grid gap-2 border-t border-ink/10 py-8 md:grid-cols-[12rem_1fr] md:gap-8"
          >
            <p className="font-mono text-xs tracking-widest text-ink/60 uppercase md:pt-2">
              {date}
            </p>
            <div>
              <h4 className="text-xl font-semibold tracking-tight md:text-2xl">
                {title}
              </h4>
              <p className="mt-2 mb-4 max-w-2xl text-pretty text-ink/70">
                {description}
              </p>
              <Tags tags={tags} />
              {link && (
                <a
                  href={link}
                  target="_blank"
                  rel="noopener"
                  className="mt-5 inline-block font-mono text-xs tracking-widest uppercase underline decoration-accent decoration-2 underline-offset-4 transition-colors hover:text-accent"
                >
                  {c.ui.learnMore} ↗
                </a>
              )}
            </div>
          </li>
        ))}
      </ol>
    </div>
  ));
}
