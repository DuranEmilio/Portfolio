// Dev server: rebuilds dist/ on every change and reloads the open tabs.
// Each build runs in a fresh process, so edited modules are never served from cache.
import { watch } from "node:fs";

const tabs = new Set<ReadableStreamDefaultController>();
let building = false;
let again = false;

async function build() {
  if (building) {
    again = true;
    return;
  }
  building = true;
  await Bun.spawn(["bun", "build.tsx"], {
    env: { ...process.env, DEV: "1" },
    stdio: ["ignore", "inherit", "inherit"],
  }).exited;
  building = false;
  for (const tab of tabs) tab.enqueue("data: reload\n\n");
  if (again) {
    again = false;
    build();
  }
}

await build();
for (const dir of ["src", "public"]) watch(dir, { recursive: true }, build);

const server = Bun.serve({
  port: process.env.PORT ?? 3000,
  idleTimeout: 0, // keep the /__reload streams open
  async fetch(req) {
    const { pathname } = new URL(req.url);
    if (pathname === "/__reload") {
      let tab: ReadableStreamDefaultController;
      return new Response(
        new ReadableStream({
          start: (controller) => void tabs.add((tab = controller)),
          cancel: () => void tabs.delete(tab),
        }),
        { headers: { "content-type": "text/event-stream" } },
      );
    }
    const path = decodeURIComponent(pathname);
    const file = Bun.file(
      `dist${path}${path.endsWith("/") ? "index.html" : ""}`,
    );
    if (await file.exists()) return new Response(file);
    return new Response(Bun.file("dist/404.html"), { status: 404 });
  },
});

console.log(`Dev server at ${server.url}`);
