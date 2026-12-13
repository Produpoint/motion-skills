# motion-skills

**High-end motion design as Claude Code skills.** Type one slash command and Claude builds the animation from your own
screenshots, logo or words, then renders it to a video: vertical 1080x1920 for Reels, TikTok and Shorts, plus a
square one. Every skill carries the craft of a motion designer: one camera move, eases with weight, depth, a beat
the eye can follow, no dead frames.

15 skills. Free. Built on [HyperFrames](https://github.com/heygen-com/hyperframes) and GSAP.

## Install

In Claude Code:

```
/plugin marketplace add Produpoint/motion-skills
/plugin install motion-skills@motion-skills
```

Then type `/motion-skills:orbit-cards` (or start typing `/orbit` and pick it from the menu), or just ask: "make an
orbit-cards video from the screenshots in this folder".

**The first run checks your machine:** Node.js 18 or newer, and FFmpeg. It fetches HyperFrames and the Chrome it
renders with, once. If something is missing it tells you the one command to install it (on a Mac:
`brew install ffmpeg`).

## The skills

| | Skill | What it makes | You give it |
|---|---|---|---|
| ![](previews/orbit-cards.gif) | `/orbit-cards` | Screenshots float as glass cards on a slow 3D ring | 3 to 8 screenshots |
| ![](previews/particle-logo.gif) | `/particle-logo` | Thousands of glowing dots swirl into your logo, hold, and burst apart | a logo (SVG or PNG) |
| ![](previews/spring-pop.gif) | `/spring-pop` | An interface builds itself piece by piece on real spring physics | your UI, or the demo dashboard |
| ![](previews/depth-tilt.gif) | `/depth-tilt` | A flat screenshot tilts into 3D and its parts lift off as layers | one website screenshot |
| ![](previews/type-build.gif) | `/type-build` | A headline writes itself in the air, letters flying in sharp from a blur | 1 to 3 short lines |
| ![](previews/terminal-type.gif) | `/terminal-type` | A Claude Code style terminal: a command typed, the menu filtering, Enter | a command |
| ![](previews/liquid-morph.gif) | `/liquid-morph` | A glossy liquid shape melts from one form into the next | shapes and colours |
| ![](previews/glass-panels.gif) | `/glass-panels` | Frosted glass panels slide over a moving colour field | short text for the panels |
| ![](previews/stat-roll.gif) | `/stat-roll` | Big numbers roll in like an odometer; a chart draws itself | 1 to 3 real numbers |
| ![](previews/wave-field.gif) | `/wave-field` | A 3D field of glowing dots rolls like an ocean under a title | a title |
| ![](previews/device-spin.gif) | `/device-spin` | A 3D phone spins in from its back and shows your app | one phone screenshot |
| ![](previews/line-draw.gif) | `/line-draw` | A line illustration draws itself with a glowing pen tip | an SVG line drawing |
| ![](previews/card-shuffle.gif) | `/card-shuffle` | A deck of your screens, the top card tossed away one by one | 3 to 6 screenshots |
| ![](previews/type-wall.gif) | `/type-wall` | A tilted wall of giant words scrolling both ways; one word lights up | a phrase and one word |
| ![](previews/tile-flip.gif) | `/tile-flip` | A wave of tiles turns over into your picture (or before into after) | one picture |

With no material, each skill renders its own demo content, made up for the purpose, so you can see it first.

## How a skill works

1. It copies a HyperFrames scene into your folder, sets it up with your material, and changes only a short `CONFIG`
   block at the top of one HTML file.
2. It checks the scene, looks at still frames to catch problems, then renders `renders/<name>-vertical.mp4` and
   `renders/<name>-square.mp4`.
3. Ask for changes in plain words ("calmer", "match my orange", "make the logo bigger"). Each skill has a tuning table
   that maps those words to settings.

Every scene is plain HTML and CSS with GSAP, so you can open it, read it, and keep editing it by hand.

## Requirements

- Claude Code
- Node.js 18 or newer
- FFmpeg (and FFprobe)
- HyperFrames 0.10.40 and its Chrome, fetched by the first-run check

Rendering runs on your machine. Nothing is uploaded.

## Licences

- **This pack:** MIT (see `LICENSE`).
- **[HyperFrames](https://github.com/heygen-com/hyperframes):** Apache-2.0. It is not bundled here; the first-run
  check fetches it from npm.
- **[GSAP](https://gsap.com):** free to use, including commercially, under GSAP's own Standard No-Charge licence
  (https://gsap.com/community/standard-license/). It is loaded from the jsDelivr CDN at render time, not copied into this repo.
- **Inter** (the typeface in the scenes): SIL Open Font License 1.1.
- **The demo pictures** in each skill's `assets/` folder were made for this pack and show made-up apps. Use them
  freely.

Your own screenshots, logos and words stay yours. Check that you have the right to use any material you give a skill.

## Who made this

We're Yuval and Tom from **Produpoint**. We build products with AI, and we share how we do it, the tools and the
workflows, in short videos. We made these skills for our own videos and are giving them away.

Follow along: **[produpoint.com](https://produpoint.com)**

Stuck, or have an idea for a skill? Open an issue.
