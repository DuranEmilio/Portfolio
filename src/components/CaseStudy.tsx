import type { CSSProperties, ReactNode } from "react";
import {
  type CaseStudy as Study,
  type Content,
  home,
  type Project,
  site,
} from "../content";
import GitHub from "../icons/GitHub";
import Link from "../icons/Link";
import Diagram from "./Diagram";
import Layout from "./Layout";
import Pill from "./Pill";
import Tags from "./Tags";

function Block({
  index,
  title,
  children,
}: {
  index: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <section className="reveal grid gap-6 border-t border-ink/10 py-12 md:grid-cols-[12rem_1fr] md:gap-8 md:py-16">
      <h2 className="font-mono text-xs tracking-widest text-ink/60 uppercase md:pt-1.5">
        <span className="text-accent">{index}</span> {title}
      </h2>
      <div className="min-w-0">{children}</div>
    </section>
  );
}

/** One page per project that has a case study: the long version of its card. */
export default function CaseStudy({
  c,
  project,
  study,
}: {
  c: Content;
  project: Project;
  study: Study;
}) {
  const studies = c.projects.filter((p) => p.caseStudy);
  const next = studies[(studies.indexOf(project) + 1) % studies.length];
  const s = c.ui.sections;

  return (
    <Layout
      c={c}
      path={`/projects/${project.slug}/`}
      title={`${project.title} — ${site.name}`}
      description={study.lead}
    >
      <main id="main" className="mx-auto max-w-6xl px-5 md:px-8">
        <header className="pt-16 pb-12 md:pt-24 md:pb-16">
          <a
            href={`${home(c.lang)}#projects`}
            className="rise inline-block font-mono text-xs tracking-widest text-ink/60 uppercase transition-colors hover:text-ink"
          >
            ← {c.ui.allProjects}
          </a>
          <div className="rise mt-12" style={{ "--i": 1 } as CSSProperties}>
            <p className="font-mono text-xs tracking-widest text-ink/60 uppercase">
              {project.kind}
            </p>
            <h1 className="mt-4 text-[clamp(3rem,10vw,8rem)] leading-[0.9] font-semibold tracking-tighter">
              {project.title}
              <span className="text-accent">.</span>
            </h1>
          </div>
          <div className="rise" style={{ "--i": 2 } as CSSProperties}>
            <p className="mt-10 mb-8 max-w-3xl text-xl text-pretty text-ink/70 md:text-2xl">
              {study.lead}
            </p>
            <Tags tags={project.tags} />
            {project.repo && (
              <div className="mt-8 flex flex-wrap gap-3">
                <Pill href={project.repo} primary>
                  <GitHub className="size-4" />
                  {project.repo.replace("https://", "")}
                </Pill>
                {project.npm && (
                  <Pill href={project.npm}>
                    <Link className="size-4" />
                    {project.npm.replace("https://www.", "")}
                  </Pill>
                )}
              </div>
            )}
          </div>
          <dl
            className="rise mt-12 flex flex-wrap gap-x-14 gap-y-6 border-t border-ink/10 pt-6"
            style={{ "--i": 3 } as CSSProperties}
          >
            {study.meta.map(({ label, value }) => (
              <div key={label}>
                <dt className="font-mono text-xs tracking-widest text-ink/60 uppercase">
                  {label}
                </dt>
                <dd className="mt-1 text-lg font-medium">{value}</dd>
              </div>
            ))}
          </dl>
        </header>

        {project.image && (
          <figure className="reveal pb-12 md:pb-16">
            <picture>
              {project.image.still && (
                <source
                  media="(prefers-reduced-motion: reduce)"
                  srcSet={project.image.still}
                />
              )}
              <img
                className="w-full rounded-xl border border-ink/10"
                src={project.image.src}
                width={project.image.width}
                height={project.image.height}
                alt={`${project.title}: ${project.kind}`}
                loading="lazy"
                decoding="async"
              />
            </picture>
            {project.image.caption && (
              <figcaption className="mt-4 font-mono text-xs text-ink/60">
                {project.image.caption}
              </figcaption>
            )}
          </figure>
        )}

        <Block index="01" title={s.context}>
          <div className="grid max-w-2xl gap-5 text-lg text-pretty text-ink/70 md:text-xl">
            {study.context.map((paragraph) => (
              <p key={paragraph} className="first:text-ink">
                {paragraph}
              </p>
            ))}
          </div>
        </Block>

        <Block index="02" title={s.built}>
          <ul className="grid max-w-2xl gap-4 text-pretty">
            {study.built.map((item) => (
              <li key={item} className="flex gap-4">
                <span className="mt-2.5 size-1.5 shrink-0 rounded-full bg-accent" />
                {item}
              </li>
            ))}
          </ul>
        </Block>

        <Block index="03" title={s.how}>
          <Diagram diagram={study.diagram} />
          <p className="mt-4 font-mono text-xs text-ink/60">
            {study.diagram.caption}
          </p>
        </Block>

        <Block index="04" title={s.decisions}>
          <div className="grid gap-x-12 gap-y-10 sm:grid-cols-2">
            {study.decisions.map(({ title, body }) => (
              <div key={title}>
                <h3 className="text-lg font-semibold tracking-tight">
                  {title}
                </h3>
                <p className="mt-2 text-pretty text-ink/70">{body}</p>
              </div>
            ))}
          </div>
        </Block>

        <Block index="05" title={s.numbers}>
          <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-ink/10 bg-ink/10 lg:grid-cols-4">
            {study.stats.map(({ value, label }) => (
              <div
                key={label}
                className="flex flex-col-reverse justify-end gap-2 bg-paper p-5 md:p-6"
              >
                <dt className="font-mono text-xs tracking-widest text-ink/60 uppercase">
                  {label}
                </dt>
                <dd className="text-4xl font-semibold tracking-tighter md:text-6xl">
                  {value}
                </dd>
              </div>
            ))}
          </dl>
          <p className="mt-4 font-mono text-xs text-ink/60">
            {study.statsNote}
          </p>
        </Block>

        <Block index="06" title={s.learned}>
          <ul className="grid max-w-2xl gap-5 text-pretty">
            {study.learnings.map((item) => (
              <li key={item} className="flex gap-4">
                <span className="mt-2.5 size-1.5 shrink-0 rounded-full bg-accent" />
                {item}
              </li>
            ))}
          </ul>
        </Block>

        {next && (
          <a
            href={`${home(c.lang)}projects/${next.slug}/`}
            className="group flex flex-wrap items-baseline justify-between gap-4 border-t border-ink/10 py-16 md:py-24"
          >
            <span className="font-mono text-xs tracking-widest text-ink/60 uppercase">
              {c.ui.nextProject}
            </span>
            <span className="text-4xl font-semibold tracking-tighter transition-colors group-hover:text-accent md:text-7xl">
              {next.title} →
            </span>
          </a>
        )}
      </main>
    </Layout>
  );
}
