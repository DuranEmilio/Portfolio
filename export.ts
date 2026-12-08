// Regenerates the files that are captures of the site itself: the social preview image
// and the CV in PDF. Needs Google Chrome and the dev server running (`bun dev`).
import { tmpdir } from "node:os";

const chrome =
  process.env.CHROME ??
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const site = `http://localhost:${process.env.PORT ?? 3000}`;
const tmp = `${tmpdir()}/portfolio-export`;

const captures = [
  ["og.png", "/og.html", "--window-size=1200,630", "--screenshot"],
  [
    "emilio-duran-cv-en.pdf",
    "/cv/",
    "--no-pdf-header-footer",
    "--print-to-pdf",
  ],
  [
    "emilio-duran-cv-es.pdf",
    "/es/cv/",
    "--no-pdf-header-footer",
    "--print-to-pdf",
  ],
] as const;

// Captured to a temp folder first: writing into public/ makes the dev server rebuild,
// and the next capture would load a half-built site.
for (const [file, path, option, output] of captures) {
  const { exitCode } = Bun.spawnSync(
    [
      chrome,
      "--headless",
      "--hide-scrollbars",
      "--virtual-time-budget=4000",
      `--user-data-dir=${tmp}/chrome`, // its own profile, so an open Chrome is left alone
      option,
      `${output}=${tmp}/${file}`,
      `${site}${path}?export`, // the query string turns live reload off, see Layout.tsx
    ],
    { stdio: ["ignore", "ignore", "ignore"] },
  );
  if (exitCode !== 0) throw new Error(`Chrome could not capture ${path}`);
}
for (const [file] of captures) {
  await Bun.write(`public/${file}`, Bun.file(`${tmp}/${file}`));
  console.log(`public/${file}`);
}
