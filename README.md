# Emilio Duran — Portfolio

![Emilio Duran, full-stack developer](public/og.png)

My personal site: who I am, where I've worked and what I've built, with case studies of an
open-source library and of the projects whose code is private. English by default, Spanish
under `/es/`.

It is a static site. [Bun](https://bun.sh) bundles the CSS and renders every page to HTML at
build time, using React only as a template language. The browser gets HTML, one stylesheet and
a script of about 600 bytes (theme toggle and nav highlight).

## Stack

- **Bun** — runtime, bundler, type checker, formatter and dev server
- **React 19** — build-time templates (`renderToStaticMarkup`), no client runtime
- **Tailwind CSS 4** — styling, through `bun-plugin-tailwind`
- **TypeScript**
- **Cloudflare Workers** (static assets) — hosting

## Commands

| Command          | What it does                                                         |
| ---------------- | -------------------------------------------------------------------- |
| `bun install`    | Install dependencies                                                 |
| `bun dev`        | Dev server at `localhost:3000`; rebuilds and reloads on every change |
| `bun run build`  | Generate the site in `dist/`                                         |
| `bun run export` | Regenerate the CV PDFs and the social preview (see below)            |
| `bun check`      | Type-check                                                           |
| `bun fmt`        | Format                                                               |

The build also verifies that every internal link and asset in the generated pages exists, and
fails if one doesn't.

## Structure

```
build.tsx            Static site generator: assets, pages, sitemap, llms.txt, resume.json
dev.ts               Dev server: watch, rebuild, live reload
export.ts            Captures the CV PDFs and the social preview with headless Chrome
public/              Copied to dist/ as is (favicon, images, CV PDFs, social preview)
src/
  content/           Everything the site says
    index.ts         Types and the data shared by both languages (links, email)
    en.ts, es.ts     The content in each language
  components/        Layout, pages (Home, CaseStudy, Cv) and their parts
  icons/             SVG icons as components
  styles/global.css  Palette, fonts and motion
  client.ts          The only script shipped to the browser
```

## Editing content

All text lives in `src/content/en.ts` and `src/content/es.ts`; both must have the same shape,
and the type checker says so when they don't.

- **New project**: add an entry to `projects` in both files. With a `caseStudy` it gets its own
  page at `/projects/<slug>/`; without one it is just a card.
- **Photo, LinkedIn**: set `photo` or `linkedin` in `src/content/index.ts` (the photo file
  goes in `public/`). Each one appears on the site as soon as it has a value.

### CV and social preview

The CV at `/cv/` is built from the same content as the rest of the site, and
`public/emilio-duran-cv-{en,es}.pdf` are that page printed to PDF. `public/og.png` is a
screenshot of `/og.html`, a page that only exists in dev. All three are committed, so **after
changing the content, regenerate them**:

```sh
bun dev          # in one terminal
bun run export   # in another; needs Google Chrome
```

Run the dev server as `SITE_URL=https://… bun dev` to have the site's address printed in the
CV header. On another OS, point `CHROME` at the browser's executable.

## Deploy

The site is deployed to Cloudflare Workers as static assets; `wrangler.jsonc` points at `dist/`.

1. In the Cloudflare dashboard: **Workers & Pages → Create → Import a repository**, and pick
   this repo. The Worker name must match `name` in `wrangler.jsonc`.
2. Build command: `bun run build`. Deploy command: `npx wrangler deploy` (the default).
3. Production branch: `production`.
4. After the first deploy, add the build variable `SITE_URL` with the site's public URL
   (`https://portfolio.<your-subdomain>.workers.dev`, or a custom domain) and redeploy.
   Canonical URLs, Open Graph tags and `sitemap.xml` need it; the build warns when it is missing.

Bun is pinned through `packageManager` in `package.json`, which both Cloudflare and CI read.

## License

Code under the [MIT License](LICENSE). The texts and images are mine: reuse the code freely,
but please don't present my content as your own.
