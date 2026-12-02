// `bun build` (CLI) can't load plugins, and Tailwind needs one — hence this script.
import tailwind from "bun-plugin-tailwind";
import { rm } from "node:fs/promises";

await rm("dist", { recursive: true, force: true });

const { outputs } = await Bun.build({
  entrypoints: ["src/index.html"],
  outdir: "dist",
  plugins: [tailwind],
  minify: true,
  define: { "process.env.NODE_ENV": '"production"' },
});

for (const output of outputs) {
  console.log(
    `${(output.size / 1024).toFixed(1).padStart(8)} KB  ${output.path}`,
  );
}
