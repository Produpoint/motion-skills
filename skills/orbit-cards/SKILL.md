---
name: orbit-cards
description: Build a premium 3D "floating cards" video: your screenshots float as cards in one slow orbit, near cards sharp and far cards soft (depth of field by distance), rendered to MP4 with HyperFrames. Use when the user types /orbit-cards or asks for screenshots, app screens, portfolio pieces or product shots floating or spinning in 3D.
---

# /orbit-cards: screenshots in one slow 3D orbit

**What you get:** 6 to 9 cards on a ring that turns slowly in front of the camera. The near cards are big, sharp and
bright; the far ones small, soft and darker. Each card floats a little, out of step with the others. The ring opens
from a loose cluster in the first second, and the camera makes one slow push-in. Screenshot cards keep their own shape,
so nothing is cut off at the sides. In a vertical frame the ring stands on its side (a wheel) so the cards rise through
the whole height. 4.5 s, vertical 1080x1920 and square.

## Steps
Follow `${CLAUDE_PLUGIN_ROOT}/references/workflow.md` (in the plugin's root folder, two levels above this file, not next to it). For this skill:
1. Setup: `node "${CLAUDE_PLUGIN_ROOT}/scripts/setup.mjs"`.
2. `cp -R "${CLAUDE_PLUGIN_ROOT}/skills/orbit-cards/template" ./orbit-cards`
3. **Material:** the user's screenshots or images (any size; landscape works best). Copy them into
   `orbit-cards/assets/` and list them in `CONFIG.images`. 4 to 8 images is ideal: they repeat to fill `count`.
   No images given: leave `images: []` and the built-in demo cards are used.
   - Wide screenshots (16:9 to 16:10): keep `cardAspect: 16/10`. Phone screens: `cardAspect: 9/19.5`, `cardWidth: 0.34`,
     `count: 9`.
4. Tune `CONFIG` (see the craft below), then check, snapshot at `0,1,2.5,4.4` and look, then render:
   `node "${CLAUDE_PLUGIN_ROOT}/scripts/render.mjs" ./orbit-cards`

## The craft inside
- **The ring is bigger than the frame, on purpose.** Cards at the sides of the ring pass out of the frame's left and
  right edges as they turn: that is the shot, and it is what makes it feel like a camera inside a space. Judge only
  the front card: it must be whole and readable when it is nearest. Never shrink `radius` or `cardWidth` to fit the
  whole ring in the frame: it turns into a small cluster floating in an empty frame.
- **One orbit speed for every card.** `degPerSec` 10 to 18 reads premium; over 25 it turns into a carousel. Never
  give cards different speeds: the eye reads that as a glitch.
- **Depth of field by distance, not by time.** Blur grows with distance from the camera (`focusBlur`, about 6 to 12 px
  on the farthest card), so the card coming forward sharpens as it arrives. Fog (`fog`) darkens the far side: depth
  needs both blur and light.
- **The float is out of step.** `bobPx` 10 to 20 px over `bobPeriod` 3 to 4 s, each card with its own phase. In step,
  the cards look glued to one board.
- **Cards half-face the camera** (`faceCamera` 0.5 to 0.75). At 0 they turn edge-on at the sides and the screenshots
  can't be read; at 1 they look like flat stickers.
- **One camera move:** a slow dolly-in (`push`), eased both ways over the whole shot. No second move, no shake.
- **Frame 0 is never empty:** the ring starts as a tight cluster and opens on `expo.out` (`intro` about 1 s) with a
  little extra turn, so the first frames carry energy.
- **Camera height** (`tilt`): 20 to 30 degrees shows the ring as an ellipse with near cards low and far cards high,
  which fills a vertical frame. Under 12 the far cards hide behind the near ones.
- **Each frame shape gets its own layout.** One ring fills a square but leaves a 9:16 frame half empty, so the `tall`
  line stacks two rings, offset by half a card, and lifts the scene: near cards of the top ring pass in front of the far
  cards of the bottom one, which reads as real depth instead of a bigger copy.
- A soft contact shadow under each card and a light sheen that slides across it as it turns make it read as an object.

## Tuning
| They say | Change |
|---|---|
| the vertical has empty bands top and bottom | raise `radius` inside `tall` (0.8 to 0.95): the wheel grows taller |
| the same screenshot twice, close together | set `count` inside `tall` to your image count, a multiple of it, or at least two more (6, 8 or 12 for 6 images; never 7) |
| too fast / too busy | `degPerSec` 10, `count` 6 |
| I can't read the screenshots | `faceCamera` 0.8, `focusBlur` 5, `count` 6 (fewer, so each card stays near longer). Raising `cardWidth` makes the near card leave the frame |
| the vertical looks empty / crowded | tune the `tall` line only: `centerY` (-0.14 moves it up), `rowGap`, `rows: 1` for a single ring |
| very wide screenshots (3:1 banners) | `cardAspect: 2.2` so they aren't cropped hard, `cardWidth` 0.66 |
| more depth | `focusBlur` 12, `fog` 0.55, `tilt` 30 |
| match my brand | `colors.bg1`, `colors.bg2`, `colors.glow` |
