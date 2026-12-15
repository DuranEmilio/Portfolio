import { en } from "./en";
import { es } from "./es";

export type Lang = "en" | "es";

/** Things that are the same in every language. */
export const site = {
  name: "Emilio Duran",
  email: "durantelleze@gmail.com",
  github: "https://github.com/DuranEmilio",
  repo: "https://github.com/DuranEmilio/Portfolio",
  // Pending: each one shows up on the site as soon as it has a value.
  linkedin: undefined as string | undefined, // "https://www.linkedin.com/in/…"
  photo: undefined as string | undefined, // file in public/, e.g. "/emilio.webp"
  /** Public origin, without trailing slash. Unknown until the site is deployed. */
  url: process.env.SITE_URL?.replace(/\/$/, ""),
};

export type Diagram = { caption: string } & (
  | { kind: "flow"; steps: { label: string; note: string }[] }
  | { kind: "layers"; rows: { label: string; items: string[] }[] }
);

export type CaseStudy = {
  lead: string;
  meta: { label: string; value: string }[];
  context: string[];
  built: string[];
  diagram: Diagram;
  decisions: { title: string; body: string }[];
  stats: { value: string; label: string }[];
  statsNote: string;
  learnings: string[];
};

// A project with a case study shows its diagram and numbers; the others show a screenshot
// (image + link to the live site) or a panel of facts.
// A case study with an image shows it under its header, with `caption` below. `still` is
// what an animated image is replaced with for people who ask for reduced motion.
// Only a project with `repo` links to its source code: the others are private.
// `npm` is the package page, for a project published there.
export type Project = {
  slug: string;
  title: string;
  kind: string;
  description: string;
  tags: string[];
  repo?: string;
  npm?: string;
  image?: {
    src: string;
    width: number;
    height: number;
    still?: string;
    caption?: string;
  };
  facts?: string[];
  link?: string;
  caseStudy?: CaseStudy;
};

export type Content = {
  lang: Lang;
  meta: { title: string; description: string; role: string; location: string };
  nav: { about: string; experience: string; projects: string; contact: string };
  hero: {
    status: string;
    greeting: string;
    lead: string;
    facts: { label: string; value: string }[];
    cta: string;
    panel: string;
  };
  about: { paragraphs: string[]; stack: { label: string; items: string[] }[] };
  experience: {
    company: string;
    url: string;
    period: string;
    roles: {
      date: string;
      title: string;
      description: string;
      tags: string[];
      link?: string;
    }[];
  }[];
  projects: Project[];
  contact: { title: string };
  ui: {
    skip: string;
    theme: string;
    learnMore: string;
    liveSite: string;
    privateRepo: string;
    readCase: string;
    allProjects: string;
    nextProject: string;
    moreProjects: string;
    source: string;
    backToTop: string;
    sections: {
      context: string;
      built: string;
      how: string;
      decisions: string;
      numbers: string;
      learned: string;
    };
    cv: { profile: string; skills: string; download: string };
    notFound: { title: string; body: string; home: string };
  };
};

export const content: Record<Lang, Content> = { en, es };

/** "/" for English (the default), "/es/" for Spanish. */
export const home = (lang: Lang) => (lang === "en" ? "/" : `/${lang}/`);
