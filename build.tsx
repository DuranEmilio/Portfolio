// Static site generator: bundles the CSS and the client script, then renders every page
// to HTML with React. No React reaches the browser.
// (`bun build` from the CLI can't load plugins, and Tailwind needs one — hence a script.)
import tailwind from "bun-plugin-tailwind";
import { cp, rm } from "node:fs/promises";
import type { ReactNode } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import CaseStudy from "./src/components/CaseStudy";
import Cv from "./src/components/Cv";
import Home from "./src/components/Home";
import Layout from "./src/components/Layout";
import { ICONS, iconId } from "./src/components/Tags";
import { content, home, site } from "./src/content";

const dev = Boolean(process.env.DEV);
const en = content.en;

await rm("dist", { recursive: true, force: true });
await cp("public", "dist", { recursive: true });
for (const font of ["onest", "jetbrains-mono"]) {
  await Bun.write(
    `dist/fonts/${font}.woff2`,
    Bun.file(
      `node_modules/@fontsource-variable/${font}/files/${font}-latin-wght-normal.woff2`,
    ),
  );
}
await Bun.build({
  entrypoints: ["src/styles/global.css", "src/client.ts"],
  outdir: "dist/assets",
  naming: "[name].[ext]",
  plugins: [tailwind],
  minify: !dev,
  external: ["/fonts/*"], // served from dist/fonts, see global.css
});

// Every page, keyed by its path inside dist/. English lives at the root, Spanish under /es/.
const pages: Record<string, ReactNode> = {};
for (const c of Object.values(content)) {
  const root = home(c.lang);
  pages[`${root}index.html`] = <Home c={c} />;
  // The download button only appears once `bun run export` has created the PDF
  const pdf = `/emilio-duran-cv-${c.lang}.pdf`;
  pages[`${root}cv/index.html`] = (
    <Cv
      c={c}
      pdf={(await Bun.file(`public${pdf}`).exists()) ? pdf : undefined}
    />
  );
  pages[`${root}404.html`] = (
    <Layout
      c={c}
      path="/404.html"
      title={`404 — ${site.name}`}
      description={c.ui.notFound.body}
      noindex
    >
      <main
        id="main"
        className="mx-auto flex min-h-[70svh] max-w-6xl flex-col justify-center px-5 md:px-8"
      >
        <p className="font-mono text-xs tracking-widest text-ink/60 uppercase">
          404
        </p>
        <h1 className="mt-6 text-5xl font-semibold tracking-tighter md:text-8xl">
          {c.ui.notFound.title}
          <span className="text-accent">.</span>
        </h1>
        <p className="mt-6 text-xl text-ink/70">{c.ui.notFound.body}</p>
        <a
          href={root}
          className="mt-10 w-fit text-xl underline decoration-accent decoration-2 underline-offset-8 transition-colors hover:text-accent"
        >
          {c.ui.notFound.home} →
        </a>
      </main>
    </Layout>
  );
  for (const project of c.projects) {
    if (!project.caseStudy) continue;
    pages[`${root}projects/${project.slug}/index.html`] = (
      <CaseStudy c={c} project={project} study={project.caseStudy} />
    );
  }
}

// Source of public/og.png, the social preview image. Dev only: see the README for how
// to turn it into the PNG.
if (dev) {
  pages["/og.html"] = (
    <html lang="en" data-theme="dark">
      <head>
        <meta charSet="utf-8" />
        <link rel="stylesheet" href="/assets/global.css" />
      </head>
      <body className="flex h-[630px] w-[1200px] flex-col justify-between bg-paper p-20 text-ink">
        <p className="flex items-center gap-4 font-mono text-2xl tracking-widest text-ink/60 uppercase">
          <span className="size-4 rounded-full bg-accent" />
          {en.meta.role}
        </p>
        <h1 className="text-[11rem] leading-[0.9] font-semibold tracking-tighter">
          Emilio
          <br />
          Duran<span className="text-accent">.</span>
        </h1>
        <p className="font-mono text-2xl text-ink/60">
          Bun · TypeScript · PostgreSQL · MCP
        </p>
      </body>
    </html>
  );
}

// Tag icons as <symbol>s: the <svg> each icon component renders, minus what only makes
// sense on a root element. Tags reference them with <use> (see Tags.tsx).
const symbols = Object.entries(ICONS).map(([tag, Icon]) => ({
  id: iconId(tag),
  markup: renderToStaticMarkup(<Icon />)
    .replace(/^<svg([^>]*)>/, (_, attributes: string) => {
      const kept = attributes.replace(
        / (?:width|height|version|xmlns(?::\w+)?)="[^"]*"/g,
        "",
      );
      return `<symbol id="${iconId(tag)}"${kept}>`;
    })
    .replace(/<\/svg>$/, "</symbol>"),
}));

for (const [path, page] of Object.entries(pages)) {
  let html = renderToStaticMarkup(page);
  const used = symbols.filter(({ id }) => html.includes(`"#${id}"`));
  if (used.length > 0) {
    // Zero-sized instead of display:none, which breaks gradients and masks inside symbols
    html = html.replace(
      "</body>",
      `<svg width="0" height="0" style="position:absolute" aria-hidden="true">${used.map(({ markup }) => markup).join("")}</svg></body>`,
    );
  }
  await Bun.write(`dist${path}`, `<!doctype html>${html}`);
}

// Self-check: every internal link and asset in the generated pages must exist in dist/
for (const path of Object.keys(pages)) {
  const html = await Bun.file(`dist${path}`).text();
  for (const [, url] of html.matchAll(/(?:href|src)="(\/[^"#]*)/g)) {
    const file = `dist${url}${url?.endsWith("/") ? "index.html" : ""}`;
    if (!(await Bun.file(file).exists())) {
      throw new Error(`${path} links to ${url}, which is not in dist/`);
    }
  }
}

// Machine-readable extras. Absolute URLs need SITE_URL; without it they stay relative
// and the sitemap is skipped.
const origin = site.url ?? "";
const urls = Object.keys(pages)
  .filter((path) => path.endsWith("/index.html"))
  .map((path) => origin + path.replace("index.html", ""));

await Bun.write(
  "dist/robots.txt",
  `User-agent: *\nAllow: /\n${site.url ? `\nSitemap: ${site.url}/sitemap.xml\n` : ""}`,
);
if (site.url) {
  await Bun.write(
    "dist/sitemap.xml",
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map((url) => `  <url><loc>${url}</loc></url>`).join("\n")}\n</urlset>\n`,
  );
} else if (!dev) {
  console.warn(
    "SITE_URL is not set: canonical, hreflang and Open Graph URLs and sitemap.xml were skipped.",
  );
}

await Bun.write(
  "dist/llms.txt",
  `# ${site.name}

> ${en.meta.description}

${en.about.paragraphs.join("\n\n")}

## Projects

${en.projects
  .map(
    ({ slug, title, kind, description, caseStudy, link, repo }) =>
      `- [${title}](${caseStudy ? `${origin}/projects/${slug}/` : (link ?? `${origin}/#projects`)}): ${kind}. ${description}${repo ? ` Source: ${repo}` : ""}`,
  )
  .join("\n")}

## Experience

${en.experience
  .flatMap(({ company, period, roles }) => [
    `### ${company} (${period})`,
    ...roles.map(
      ({ title, date, description }) => `- ${title} (${date}): ${description}`,
    ),
  ])
  .join("\n")}

## Contact

- [Email](mailto:${site.email})
- [GitHub](${site.github})
- [CV](${origin}/cv/)
- [Résumé as JSON](${origin}/resume.json)
- [Versión en español](${origin}/es/)
`,
);

// https://jsonresume.org/schema
await Bun.write(
  "dist/resume.json",
  JSON.stringify(
    {
      $schema:
        "https://raw.githubusercontent.com/jsonresume/resume-schema/v1.0.0/schema.json",
      basics: {
        name: site.name,
        label: en.meta.role,
        email: site.email,
        url: site.url,
        summary: en.about.paragraphs.join(" "),
        location: { city: "Colima", countryCode: "MX" },
        profiles: [
          { network: "GitHub", username: "DuranEmilio", url: site.github },
        ],
      },
      work: en.experience.map(({ company, url, roles }) => ({
        name: company,
        url,
        position: roles[0]?.title,
        startDate: "2022-06",
        highlights: roles.map(
          ({ title, description }) => `${title}: ${description}`,
        ),
      })),
      skills: en.about.stack.map(({ label, items }) => ({
        name: label,
        keywords: items,
      })),
      projects: en.projects.map(({ title, description, tags, link, repo }) => ({
        name: title,
        description,
        keywords: tags,
        url: link ?? repo,
      })),
    },
    null,
    2,
  ),
);

console.log(`${Object.keys(pages).length} pages → dist/`);
