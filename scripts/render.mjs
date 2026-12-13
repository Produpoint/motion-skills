#!/usr/bin/env node
// Render a motion-skills scene to video, vertical and/or square, with HyperFrames.
// usage: node render.mjs <project-dir> [--formats vertical,square] [--quality draft|standard|high] [--out <dir>] [--name <base>] [--prores]
// The scene's index.html must carry its size in two places the script rewrites:
//   the root element's data-width / data-height, and the <style id="frame"> block.
import { cpSync, existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { basename, join, resolve } from "node:path";
import { spawnSync } from "node:child_process";
import { tmpdir } from "node:os";

const HF = process.env.MOTION_SKILLS_HF || "hyperframes@0.10.40";
const args = process.argv.slice(2);
if (!args[0] || args[0].startsWith("--")) { console.error("usage: node render.mjs <project-dir> [--formats vertical,square] [--quality standard] [--out dir] [--name base] [--prores]"); process.exit(2); }
const dir = resolve(args[0]);
const opt = (k, d) => { const i = args.indexOf(k); return i >= 0 ? args[i + 1] : d; };
const formats = opt("--formats", "vertical,square").split(",");
const quality = opt("--quality", "high");
const out = resolve(opt("--out", join(dir, "renders")));
const name = opt("--name", basename(dir));
const prores = args.includes("--prores");
const SIZES = { vertical: [1080, 1920], square: [1080, 1080], landscape: [1920, 1080] };
if (!existsSync(join(dir, "index.html"))) { console.error(`no index.html in ${dir}`); process.exit(2); }
mkdirSync(out, { recursive: true });

for (const f of formats) {
  const size = SIZES[f]; if (!size) { console.error(`unknown format ${f}`); process.exit(2); }
  const [w, h] = size;
  const work = join(tmpdir(), `motion-skills-${name}-${f}-${process.pid}`);
  rmSync(work, { recursive: true, force: true });
  cpSync(dir, work, { recursive: true, filter: (p) => !p.includes(`${dir}/renders`) && !p.includes("/node_modules/") });
  let html = readFileSync(join(work, "index.html"), "utf8");
  html = html.replace(/(id="root"[^>]*?)data-width="\d+"/, `$1data-width="${w}"`).replace(/(id="root"[^>]*?)data-height="\d+"/, `$1data-height="${h}"`);
  html = html.replace(/<style id="frame">[\s\S]*?<\/style>/, `<style id="frame">html, body { width: ${w}px; height: ${h}px; }</style>`);
  html = html.replace(/<meta name="viewport"[^>]*>/, `<meta name="viewport" content="width=${w}, height=${h}" />`);
  writeFileSync(join(work, "index.html"), html);
  const file = join(out, `${name}-${f}.${prores ? "mov" : "mp4"}`);
  const cmd = ["-y", HF, "render", work, "-o", file, "-q", quality];
  if (prores) cmd.push("--format", "mov");
  console.log(`> npx ${cmd.join(" ")}`);
  const r = spawnSync("npx", cmd, { stdio: "inherit" });
  rmSync(work, { recursive: true, force: true });
  if (r.status !== 0) { console.error(`render failed for ${f}`); process.exit(r.status || 1); }
  console.log(`wrote ${file}`);
}
