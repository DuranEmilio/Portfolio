import type { ReactNode } from "react";
import { type Content, home, site } from "../content";
import Layout from "./Layout";

const SIDE = "font-mono text-xs text-ink/70";

function Row({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="grid gap-3 border-t border-ink/15 py-6 sm:grid-cols-[9rem_1fr] sm:gap-6 print:grid-cols-[7rem_1fr] print:gap-6 print:py-3.5">
      <h2 className="font-mono text-xs tracking-widest text-ink/60 uppercase sm:pt-0.5">
        {title}
      </h2>
      <div className="grid gap-4 print:gap-2.5">{children}</div>
    </section>
  );
}

/**
 * Résumé built from the same content as the rest of the site, laid out to print on one
 * letter page. `bun run export` saves it as the PDF passed in `pdf`.
 * Links stay absolute: a relative one would point at localhost inside the PDF.
 */
export default function Cv({ c, pdf }: { c: Content; pdf?: string }) {
  return (
    <Layout
      c={c}
      path="/cv/"
      title={`CV — ${site.name}`}
      description={c.meta.description}
    >
      <main
        id="main"
        className="mx-auto max-w-4xl px-5 py-12 text-sm md:px-8 md:py-16 print:max-w-none print:p-0 print:text-[9pt]"
      >
        <header className="flex flex-wrap items-end justify-between gap-x-8 gap-y-4 pb-6 print:pb-4">
          <div>
            <h1 className="text-5xl font-semibold tracking-tighter print:text-4xl">
              {site.name}
              <span className="text-accent">.</span>
            </h1>
            <p className="mt-2 text-lg text-ink/70 print:text-base">
              {c.meta.role}
            </p>
          </div>
          <ul className={`${SIDE} grid gap-0.5 sm:text-right`}>
            <li>{c.meta.location}</li>
            <li>
              <a href={`mailto:${site.email}`}>{site.email}</a>
            </li>
            <li>
              <a href={site.github}>{site.github.replace("https://", "")}</a>
            </li>
            {site.url && (
              <li>
                <a href={site.url + home(c.lang)}>
                  {site.url.replace(/^https?:\/\//, "")}
                </a>
              </li>
            )}
          </ul>
        </header>
        {pdf && (
          <a
            href={pdf}
            download
            className="mb-8 inline-block rounded-full border border-ink bg-ink px-4 py-2 font-sans text-sm font-medium text-paper transition-colors hover:border-accent hover:bg-accent print:hidden"
          >
            {c.ui.cv.download} ↓
          </a>
        )}

        <Row title={c.ui.cv.profile}>
          <p className="max-w-2xl text-pretty">{c.hero.lead}</p>
        </Row>

        <Row title={c.nav.experience}>
          {c.experience.map(({ company, period, roles }) => (
            <div key={company} className="grid gap-3">
              <p className="flex flex-wrap items-baseline justify-between gap-2">
                <span className="text-base font-semibold">{company}</span>
                <span className={SIDE}>{period}</span>
              </p>
              {roles.map(({ date, title, description, tags }) => (
                <div key={title} className="break-inside-avoid">
                  <p className="flex flex-wrap items-baseline justify-between gap-2">
                    <span className="font-medium">{title}</span>
                    <span className={SIDE}>{date}</span>
                  </p>
                  <p className="mt-1 text-pretty text-ink/80">{description}</p>
                  <p className={`${SIDE} mt-1`}>{tags.join(" · ")}</p>
                </div>
              ))}
            </div>
          ))}
        </Row>

        {/* The first four only, without tags (Skills lists them): it has to fit on one page */}
        <Row title={c.nav.projects}>
          {c.projects
            .slice(0, 4)
            .map(({ slug, title, kind, description, repo, caseStudy }) => (
              <div key={slug} className="break-inside-avoid">
                <p className="flex flex-wrap items-baseline justify-between gap-2">
                  <span>
                    <span className="font-medium">{title}</span>{" "}
                    <span className="text-ink/70">— {kind}</span>
                  </span>
                  {repo && (
                    <a href={repo} className={SIDE}>
                      {repo.replace("https://", "")}
                    </a>
                  )}
                </p>
                <p className="mt-1 text-pretty text-ink/80">
                  {caseStudy?.lead ?? description}
                </p>
              </div>
            ))}
        </Row>

        <Row title={c.ui.cv.skills}>
          <dl className="grid gap-1.5">
            {c.about.stack.map(({ label, items }) => (
              <div
                key={label}
                className="grid sm:grid-cols-[12rem_1fr] print:grid-cols-[10rem_1fr]"
              >
                <dt className="text-ink/70">{label}</dt>
                <dd>{items.join(", ")}</dd>
              </div>
            ))}
          </dl>
        </Row>
      </main>
    </Layout>
  );
}
