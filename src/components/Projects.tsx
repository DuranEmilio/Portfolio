import { type Content, home } from "../content";
import GitHub from "../icons/GitHub";
import Link from "../icons/Link";
import Diagram from "./Diagram";
import Pill from "./Pill";
import Tags from "./Tags";

const LABEL = "font-mono text-xs tracking-widest text-ink/60 uppercase";

/** A link to the code when it is public; otherwise, the reason there is none. */
function Source({ c, repo }: { c: Content; repo?: string }) {
  return repo ? (
    <Pill href={repo}>
      <GitHub className="size-4" />
      {c.ui.source}
    </Pill>
  ) : (
    <span className={LABEL}>{c.ui.privateRepo}</span>
  );
}

/**
 * Projects with a case study get a wide card with their diagram and numbers;
 * the rest share a compact grid below.
 */
export default function Projects({ c }: { c: Content }) {
  return (
    <>
      <div className="grid gap-16 md:gap-20">
        {c.projects.map(
          ({ slug, title, kind, description, tags, repo, caseStudy }) => {
            if (!caseStudy) return null;
            const href = `${home(c.lang)}projects/${slug}/`;
            return (
              <article
                key={slug}
                className="reveal grid gap-6 border-t border-ink/10 pt-8 md:grid-cols-2 md:items-center md:gap-12"
              >
                <div className="min-w-0 rounded-xl border border-ink/10 bg-ink/5 p-5 md:p-8">
                  <Diagram diagram={caseStudy.diagram} compact />
                  <dl className="mt-6 grid grid-cols-2 gap-4 border-t border-ink/10 pt-5 lg:grid-cols-4">
                    {caseStudy.stats.map(({ value, label }) => (
                      <div
                        key={label}
                        className="flex flex-col-reverse justify-end gap-1"
                      >
                        <dt className="font-mono text-[10px] tracking-wider wrap-anywhere text-ink/60 uppercase">
                          {label}
                        </dt>
                        <dd className="text-2xl font-semibold tracking-tight">
                          {value}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>
                <div>
                  <p className={LABEL}>{kind}</p>
                  <h3 className="mt-2 mb-4 text-2xl font-semibold tracking-tight md:text-4xl">
                    <a
                      href={href}
                      className="transition-colors hover:text-accent"
                    >
                      {title}
                    </a>
                  </h3>
                  <Tags tags={tags} />
                  <p className="mt-4 text-pretty text-ink/70">{description}</p>
                  <footer className="mt-6 flex flex-wrap items-center gap-3">
                    <Pill href={href} primary>
                      {c.ui.readCase} →
                    </Pill>
                    <Source c={c} repo={repo} />
                  </footer>
                </div>
              </article>
            );
          },
        )}
      </div>

      <h3
        className={`${LABEL} mt-20 mb-8 border-t border-ink/10 pt-8 md:mt-28`}
      >
        {c.ui.moreProjects}
      </h3>
      <div className="grid gap-12 md:grid-cols-3 md:gap-8">
        {c.projects.map(
          ({
            slug,
            title,
            kind,
            description,
            tags,
            repo,
            image,
            facts,
            link,
            caseStudy,
          }) =>
            !caseStudy && (
              <article key={slug} className="reveal group flex flex-col">
                {image ? (
                  <a
                    href={link}
                    target="_blank"
                    rel="noopener"
                    className="block overflow-hidden rounded-xl border border-ink/10 bg-ink/5"
                  >
                    <img
                      className="aspect-video w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                      src={image.src}
                      width={image.width}
                      height={image.height}
                      alt={`${title}: ${kind}`}
                      loading="lazy"
                      decoding="async"
                    />
                  </a>
                ) : (
                  <ol className="flex aspect-video min-w-0 flex-col justify-center gap-3 rounded-xl border border-ink/10 bg-ink/5 p-5 font-mono text-xs lg:text-sm">
                    {facts?.map((fact, i) => (
                      <li key={fact} className="flex gap-3">
                        <span className="text-accent">0{i + 1}</span>
                        {fact}
                      </li>
                    ))}
                  </ol>
                )}
                <p className={`${LABEL} mt-5`}>{kind}</p>
                <h4 className="mt-2 mb-3 text-xl font-semibold tracking-tight md:text-2xl">
                  {title}
                </h4>
                <Tags tags={tags} />
                <p className="mt-3 text-sm text-pretty text-ink/70">
                  {description}
                </p>
                <footer className="mt-auto flex flex-wrap items-center gap-3 pt-5">
                  {link && (
                    <Pill href={link}>
                      <Link className="size-4" />
                      {c.ui.liveSite}
                    </Pill>
                  )}
                  <Source c={c} repo={repo} />
                </footer>
              </article>
            ),
        )}
      </div>
    </>
  );
}
