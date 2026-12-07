import type { CSSProperties } from "react";
import { type Content, home, site } from "../content";
import GitHub from "../icons/GitHub";
import LinkedIn from "../icons/LinkedIn";
import Mail from "../icons/Mail";
import Experience from "./Experience";
import Layout from "./Layout";
import Pill from "./Pill";
import Projects from "./Projects";
import SectionContainer from "./SectionContainer";
import Tags from "./Tags";

/** The wiki pipeline from its case study, lighting up one step at a time (see .live in global.css). */
function Pipeline({ c }: { c: Content }) {
  const wiki = c.projects.find((project) => project.slug === "yimi-wiki");
  const diagram = wiki?.caseStudy?.diagram;
  if (!wiki || diagram?.kind !== "flow") return null;
  return (
    <a
      href={`${home(c.lang)}projects/${wiki.slug}/`}
      className="group block rounded-xl border border-ink/10 bg-ink/5 p-6 transition-colors hover:border-ink/40"
    >
      <p className="font-mono text-xs tracking-widest text-ink/60 uppercase">
        {c.hero.panel}
      </p>
      <ol
        className="live mt-6 grid gap-4 font-mono text-sm"
        style={{ "--n": diagram.steps.length } as CSSProperties}
      >
        {diagram.steps.map(({ label, note }, i) => (
          <li
            key={label}
            className="relative flex items-start gap-3 before:absolute before:top-5 before:-bottom-4 before:left-[3.5px] before:w-px before:bg-ink/15 last:before:hidden"
            style={{ "--i": i } as CSSProperties}
          >
            <span className="dot mt-1.5 size-2 shrink-0 rounded-full border border-accent" />
            <span>
              <span className="label font-medium">{label}</span>
              <span className="block font-sans text-xs text-ink/70">
                {note}
              </span>
            </span>
          </li>
        ))}
      </ol>
      <p className="mt-6 font-mono text-xs tracking-widest uppercase underline decoration-accent decoration-2 underline-offset-4 transition-colors group-hover:text-accent">
        {c.ui.readCase} →
      </p>
    </a>
  );
}

export default function Home({ c }: { c: Content }) {
  return (
    <Layout
      c={c}
      path="/"
      title={c.meta.title}
      description={c.meta.description}
    >
      <main id="main" className="mx-auto max-w-6xl px-5 md:px-8">
        <section id="hero" className="py-16 md:py-24">
          <p className="rise flex items-center gap-3 font-mono text-xs tracking-widest text-ink/60 uppercase">
            <span className="relative flex size-2">
              <span className="absolute size-full rounded-full bg-accent motion-safe:animate-ping" />
              <span className="relative size-2 rounded-full bg-accent" />
            </span>
            {c.hero.status}
          </p>
          <h1
            className="rise mt-8 text-[clamp(3.5rem,13vw,10rem)] leading-[0.9] font-semibold tracking-tighter"
            style={{ "--i": 1 } as CSSProperties}
          >
            <span className="text-ink/50">{c.hero.greeting}</span>
            <br />
            Emilio<span className="text-accent">.</span>
          </h1>
          <div className="mt-12 grid gap-12 lg:grid-cols-[1fr_22rem] lg:gap-16">
            <div className="rise" style={{ "--i": 2 } as CSSProperties}>
              <p className="max-w-2xl text-xl text-pretty text-ink/70 md:text-2xl">
                {c.hero.lead}
              </p>
              <nav className="mt-10 flex flex-wrap gap-3">
                <Pill href="#projects" primary>
                  {c.hero.cta} ↓
                </Pill>
                <Pill href={`${home(c.lang)}cv/`}>CV</Pill>
                {site.linkedin && (
                  <Pill href={site.linkedin}>
                    <LinkedIn className="size-4" />
                    LinkedIn
                  </Pill>
                )}
                <Pill href={site.github}>
                  <GitHub className="size-4" />
                  GitHub
                </Pill>
                <Pill href={`mailto:${site.email}`}>
                  <Mail className="size-4" />
                  {site.email}
                </Pill>
              </nav>
              <dl className="mt-12 flex flex-wrap gap-x-14 gap-y-6 border-y border-ink/10 py-6">
                {c.hero.facts.map(({ label, value }) => (
                  <div key={label}>
                    <dt className="font-mono text-xs tracking-widest text-ink/60 uppercase">
                      {label}
                    </dt>
                    <dd className="mt-1 text-lg font-medium">{value}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <div className="rise" style={{ "--i": 3 } as CSSProperties}>
              <Pipeline c={c} />
            </div>
          </div>
        </section>

        <SectionContainer id="about" index="01" title={c.nav.about}>
          <div className="grid gap-12 md:grid-cols-[1fr_20rem] md:gap-16">
            <div className="grid max-w-2xl content-start gap-5 text-lg text-pretty text-ink/70 md:text-xl">
              {site.photo && (
                <img
                  src={site.photo}
                  alt={site.name}
                  className="size-28 rounded-full object-cover"
                />
              )}
              {c.about.paragraphs.map((paragraph) => (
                <p key={paragraph} className="first-of-type:text-ink">
                  {paragraph}
                </p>
              ))}
            </div>
            <dl className="grid content-start gap-8">
              {c.about.stack.map(({ label, items }) => (
                <div key={label}>
                  <dt className="mb-3 font-mono text-xs tracking-widest text-ink/60 uppercase">
                    {label}
                  </dt>
                  <dd>
                    <Tags tags={items} />
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </SectionContainer>

        <SectionContainer id="experience" index="02" title={c.nav.experience}>
          <Experience c={c} />
        </SectionContainer>

        <SectionContainer id="projects" index="03" title={c.nav.projects}>
          <Projects c={c} />
        </SectionContainer>

        <section
          id="contact"
          className="flex min-h-[70svh] flex-col justify-center border-t border-ink/10 py-20"
        >
          <p className="font-mono text-xs tracking-widest text-ink/60 uppercase">
            {c.nav.contact}
          </p>
          <h2 className="mt-6 text-5xl leading-[0.95] font-semibold tracking-tighter text-balance md:text-8xl">
            {c.contact.title}
            <span className="text-accent">.</span>
          </h2>
          <a
            href={`mailto:${site.email}`}
            className="mt-10 w-fit text-xl underline decoration-accent decoration-2 underline-offset-8 transition-colors hover:text-accent md:text-3xl"
          >
            {site.email}
          </a>
        </section>
      </main>
    </Layout>
  );
}
