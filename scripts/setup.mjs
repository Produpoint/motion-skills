#!/usr/bin/env node
// motion-skills first-run check: Node, FFmpeg, HyperFrames and its Chrome. Fast after the first run.
// usage: node setup.mjs [--force]
import { spawnSync } from "node:child_process";
import { existsSync, mkdirSync, writeFileSync, readFileSync } from "node:fs";
import { homedir, platform } from "node:os";
import { join } from "node:path";

const HF = process.env.MOTION_SKILLS_HF || "hyperframes@0.10.40";
const cacheDir = join(homedir(), ".cache", "motion-skills");
const marker = join(cacheDir, "setup-ok.json");
const force = process.argv.includes("--force");
const has = (cmd, args = ["-version"]) => spawnSync(cmd, args, { stdio: "ignore" }).status === 0;
const say = (ok, line) => console.log(`${ok ? "OK  " : "MISSING"}  ${line}`);

if (!force && existsSync(marker)) {
  try { const m = JSON.parse(readFileSync(marker, "utf8")); if (m.hf === HF && has("ffmpeg") && has("ffprobe")) { console.log(`motion-skills: ready (${HF}, checked ${m.at.slice(0, 10)})`); process.exit(0); } } catch {}
}

let ok = true;
const major = +process.versions.node.split(".")[0];
say(major >= 18, `Node.js ${process.versions.node} (needs 18 or newer)`);
if (major < 18) { ok = false; console.log("        Install Node.js 18+ from https://nodejs.org"); }

const ff = has("ffmpeg") && has("ffprobe");
say(ff, "FFmpeg and FFprobe (HyperFrames encodes the video with them)");
if (!ff) {
  ok = false;
  const how = platform() === "darwin" ? "brew install ffmpeg" : platform() === "win32" ? "winget install Gyan.FFmpeg" : "sudo apt install ffmpeg   (or your distribution's package manager)";
  console.log(`        Install it with:  ${how}`);
}

if (ok) {
  console.log(`...    fetching ${HF} (first time only)`);
  const v = spawnSync("npx", ["-y", HF, "--version"], { encoding: "utf8" });
  const hfOk = v.status === 0;
  say(hfOk, `HyperFrames ${hfOk ? v.stdout.trim().split("\n").pop() : ""}`);
  if (!hfOk) { ok = false; console.log(v.stderr?.slice(-600)); }
  if (hfOk) {
    console.log("...    making sure HyperFrames has a Chrome to render with (may download once)");
    const b = spawnSync("npx", ["-y", HF, "browser", "ensure"], { encoding: "utf8" });
    say(b.status === 0, "Chrome for rendering");
    if (b.status !== 0) { ok = false; console.log(b.stderr?.slice(-600)); }
  }
}

if (ok) {
  mkdirSync(cacheDir, { recursive: true });
  writeFileSync(marker, JSON.stringify({ hf: HF, at: new Date().toISOString() }));
  console.log("motion-skills: ready");
} else {
  console.log("motion-skills: not ready yet. Fix the MISSING lines above, then run this again.");
  process.exit(1);
}
