# How every motion-skills scene is made

Every skill in this pack works the same way. The skill's own `SKILL.md` says what to change; this page is the shared loop.

1. **Setup check (first run only, a second after that):** `node "${CLAUDE_PLUGIN_ROOT}/scripts/setup.mjs"`.
   - If it prints `MISSING` for FFmpeg, show the user the install line it printed and ask before running it.
   - Node.js and HyperFrames' Chrome are checked and fetched by the script itself.
2. **Copy the template** into the user's project, in a new folder named after the skill (add `-2`, `-3` if it exists):
   `cp -R "${CLAUDE_PLUGIN_ROOT}/skills/<skill>/template" ./<skill>`. Never edit the plugin's own copy.
3. **Put the user's material in `assets/`** (the template ships the folder; `mkdir -p assets` if it is missing) (screenshots, a logo, words). If they gave none, the template's demo content
   is used: say so in one line and go on. Do not stop to ask unless the skill says the material is required. When they
   give some material, clear the demo's other words (a kicker, a caption, a title) rather than leaving made-up text in
   their video; keep one only if it fits what they asked for. Text-only skills put nothing in `assets/`.
4. **Edit the `CONFIG` block only**, at the top of the scene's `<script>`. Each line says what it does and its good range.
   Use your file-edit tool, not `sed -i` (it differs between macOS and Linux). Change the scene's code or CSS only when
   the request truly needs it (custom UI, longer text), and keep every rule in the skill's craft section.
   Many scenes carry a `tall: {...}` line: those values replace the others in a 9:16 frame, so the vertical render is
   laid out for its own shape. Tune the tall values when only the vertical looks off.
5. **Check:** `npx -y hyperframes@0.10.40 check` in the scene folder. Fix every error. Warnings are expected for these
   scenes and safe to leave: an empty first frame (the scene draws on seek), elements outside the safe zone (a 3D
   scene moves past the edges on purpose), nested structure, short on-screen text, and text on screen "under 2 s"
   (`line_unread`: these clips are short on purpose). HyperFrames also writes a
   `.hyperframes/` folder of check results into the scene folder; it can be deleted.
6. **Look before rendering:** `npx -y hyperframes@0.10.40 snapshot --at <3 to 5 times> --no-end -o snaps`, then open
   `snaps/contact-sheet.jpg` and judge it as a viewer would (is frame 0 already interesting, is anything cut off, is the
   motion the skill promises visible). Fix and look again. A snapshot frame can very rarely come out offset; if one
   frame disagrees with its neighbours, check that moment in the rendered MP4 before changing anything.
7. **Render:** `node "${CLAUDE_PLUGIN_ROOT}/scripts/render.mjs" ./<skill>` writes `renders/<skill>-vertical.mp4`
   (1080x1920) and `renders/<skill>-square.mp4` (1080x1080). Snapshots show the vertical only, so after rendering look
   at the square too: `ffmpeg -ss <a hold time> -i renders/<skill>-square.mp4 -frames:v 1 square.png`, then open it. Options: `--formats vertical,square,landscape`,
   `--quality draft|standard|high`, `--prores` for a ProRes .mov master (it writes only the .mov, so run it as a
   second command after the MP4s). A line like `Lint: 0 error(s), 1 warning(s) — Continuing render` is normal.
8. **Report:** the paths of the renders, what was used (which images, which words), and one line on what to change
   for a different feel (the CONFIG names).

The rules every scene keeps (HyperFrames renders frame by frame, out of order):
- Everything visible is a function of time. No `Math.random()` (use the seeded `mulberry32`), no `Date.now()`, no timers
  or `requestAnimationFrame` as a clock.
- GSAP timelines are created `{ paused: true }` and registered on `window.__timelines["main"]` last.
- Canvas and 3D scenes draw in an `hf-seek` listener from `e.detail.time`; heavy setup goes in a
  `window.__hf.buildReady[...]` promise.
- Sizes are read from the root's `data-width` / `data-height`, so the same scene renders vertical and square.
