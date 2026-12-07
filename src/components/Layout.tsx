import type { ReactNode } from "react";
import { type Content, home, site } from "../content";

// Runs before first paint so a stored theme never flashes the other one
const THEME_INIT = `try{var t=localStorage.theme;if(t)document.documentElement.dataset.theme=t}catch(e){}`;
// Dev only. Skipped when the URL has a query string: export.ts loads pages as "?export",
// because headless Chrome never finishes capturing a page with an open connection.
const LIVE_RELOAD = `location.search||(new EventSource("/__reload").onmessage=()=>location.reload())`;

/**
 * The HTML document around every page: head (SEO), header, footer.
 * `path` is the page's path without the language prefix, e.g. "/" or "/projects/yimi-api/".
 */
export default function Layout({
  c,
  path,
  title,
  description,
  noindex,
  children,
}: {
  c: Content;
  path: string;
  title: string;
  description: string;
  noindex?: boolean;
  children: ReactNode;
}) {
  const other = c.lang === "en" ? "es" : "en";
  const href = (lang: Content["lang"]) => home(lang) + path.slice(1);
  const isHome = path === "/";
  const nav = [
    { id: "about", title: c.nav.about, className: "max-sm:hidden" },
    { id: "experience", title: c.nav.experience },
    { id: "projects", title: c.nav.projects },
    { id: "contact", title: c.nav.contact },
  ];

  return (
    <html lang={c.lang}>
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <title>{title}</title>
        <meta name="description" content={description} />
        <meta name="author" content={site.name} />
        <meta name="color-scheme" content="light dark" />
        {noindex && <meta name="robots" content="noindex" />}
        <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
        <link
          rel="preload"
          href="/fonts/onest.woff2"
          as="font"
          type="font/woff2"
          crossOrigin=""
        />
        <link rel="stylesheet" href="/assets/global.css" />
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT }} />
        <script type="module" src="/assets/client.js" />

        <meta property="og:type" content="website" />
        <meta property="og:site_name" content={site.name} />
        <meta property="og:title" content={title} />
        <meta property="og:description" content={description} />
        <meta
          property="og:locale"
          content={c.lang === "en" ? "en_US" : "es_MX"}
        />
        <meta name="twitter:card" content="summary_large_image" />
        {/* Absolute URLs need the public origin (SITE_URL), unknown until the first deploy */}
        {site.url && !noindex && (
          <>
            <link rel="canonical" href={site.url + href(c.lang)} />
            <link rel="alternate" hrefLang="en" href={site.url + href("en")} />
            <link rel="alternate" hrefLang="es" href={site.url + href("es")} />
            <link
              rel="alternate"
              hrefLang="x-default"
              href={site.url + href("en")}
            />
            <meta property="og:url" content={site.url + href(c.lang)} />
            <meta property="og:image" content={`${site.url}/og.png`} />
            <meta property="og:image:width" content="1200" />
            <meta property="og:image:height" content="630" />
            {isHome && (
              <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{
                  __html: JSON.stringify({
                    "@context": "https://schema.org",
                    "@type": "Person",
                    name: site.name,
                    url: site.url + href(c.lang),
                    jobTitle: c.meta.role,
                    description,
                    worksFor: { "@type": "Organization", name: "Xilion" },
                    address: {
                      "@type": "PostalAddress",
                      addressLocality: "Colima",
                      addressCountry: "MX",
                    },
                    sameAs: [site.github, site.linkedin].filter(Boolean),
                  }),
                }}
              />
            )}
          </>
        )}
        {process.env.DEV && (
          <script dangerouslySetInnerHTML={{ __html: LIVE_RELOAD }} />
        )}
      </head>
      <body className="bg-paper text-ink antialiased">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-20 focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-paper"
        >
          {c.ui.skip}
        </a>
        <header className="sticky top-0 z-10 border-b border-ink/10 bg-paper/80 backdrop-blur print:hidden">
          <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-6 px-5 md:px-8">
            <a
              href={home(c.lang)}
              className="font-semibold tracking-tight max-sm:hidden"
            >
              {site.name}
              <span className="text-accent">.</span>
            </a>
            <nav className="flex items-center gap-3 font-mono text-[11px] tracking-wide uppercase max-sm:w-full max-sm:justify-between sm:gap-6 sm:text-xs">
              {nav.map(({ id, title, className = "" }) => (
                <a
                  key={id}
                  href={`${home(c.lang)}#${id}`}
                  data-section={isHome ? id : undefined}
                  className={`text-ink/60 underline-offset-8 transition-colors hover:text-ink aria-[current]:text-ink aria-[current]:underline aria-[current]:decoration-accent aria-[current]:decoration-2 ${className}`}
                >
                  {title}
                </a>
              ))}
              <a
                href={href(other)}
                hrefLang={other}
                lang={other}
                aria-label={other === "es" ? "Español" : "English"}
                className="rounded-full border border-ink/20 px-2 py-0.5 transition-colors hover:border-ink hover:bg-ink hover:text-paper"
              >
                {other}
              </a>
              <button
                id="theme"
                type="button"
                aria-label={c.ui.theme}
                title={c.ui.theme}
                className="size-4 cursor-pointer rounded-full border border-ink bg-linear-to-r from-ink from-50% to-transparent to-50% transition-transform hover:rotate-180"
              />
            </nav>
          </div>
        </header>

        {children}

        <footer className="border-t border-ink/10 print:hidden">
          <div className="mx-auto flex max-w-6xl flex-wrap justify-between gap-4 px-5 py-6 font-mono text-xs tracking-widest text-ink/60 uppercase md:px-8">
            <span>
              © {new Date().getFullYear()} {site.name}
            </span>
            <a
              href={site.repo}
              target="_blank"
              rel="noopener"
              className="transition-colors hover:text-ink"
            >
              {c.ui.source} ↗
            </a>
            <a href="#top" className="transition-colors hover:text-ink">
              {c.ui.backToTop} ↑
            </a>
          </div>
        </footer>
      </body>
    </html>
  );
}
