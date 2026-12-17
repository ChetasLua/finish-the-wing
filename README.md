# Finish the Wing

A 60-second film about a pelican with one wing still in pencil. Every line, wash, halftone dot and cloud is drawn by plain JavaScript: Canvas 2D for the drawing, one WebGL2 shader for the paper and ink. There are no image, model, video or font files.

![Six moments from the film](docs/preview.gif)

An artist leaves a note in the margin, "finish the wing", and goes home. Nobody comes back to do it, so the pelican does.

**Watch:** [4K and 1080p mp4 on the Releases page](https://github.com/ChetasLua/finish-the-wing/releases/latest)

## Play it

Download [`dist/finish-the-wing.html`](dist/finish-the-wing.html) and open it in a recent desktop Chrome. It is one file with the sound inside. The picture is drawn live while it plays.

| Key | Action |
| --- | --- |
| Click or Space | Play / pause |
| ← / → | Back / forward 5 seconds |
| Bar at the bottom | Jump to a moment |

Add `?4k` to the address to draw it at 3840×2160.

## Render the mp4

You need Node 22 or newer, Google Chrome and ffmpeg. Set `CHROME=` or `FFMPEG=` if they are not in the usual place.

```bash
sh tools/render.sh
```

```bash
sh tools/render.sh --4k
```

Chrome draws all 1440 frames in order and encodes them on the GPU. On an Apple M5 Pro the 1080p version took 10 seconds and the 4K version 29 seconds.

## How it is drawn

![Nine stills](docs/stills.jpg)

| File | What it does |
| --- | --- |
| `src/core.js` | Splines, pressure-sensitive pen, colour masses with a shadow side, letters bent into any shape, handwriting |
| `src/dyn.js` | Springs: the head, pouch, crest, tail, saddle, tyres and lamp follow the body late and settle |
| `src/rig.js` | The pelican, the bicycle, the ladybird, the sheep |
| `src/sets.js` | Painted backgrounds, sky, notes and props |
| `src/gl.js` | The page: paper tooth, ink density, watercolour edges, CMY halftone, line boil, wet black ink, window light, page curl, focus |
| `src/shots.js` | The eleven scenes, cut to 144 BPM |
| `src/main.js` | Player and the `__frame(t)` entry point |

Some things to look for:

- The pelican moves at 24 frames a second while his lines are redrawn 8 times a second, like a pencil test.
- The black ink is made of every other colour. One tear proves it.
- The ladybird is the dot of an "i" in the first second and again in the last.
- The pencil wing reaches for the bicycle and passes through it. The painted wing holds on.
- The page on the desk is made from the panels of the film.

The scene-by-scene plan, with what each moment sets up and pays off, is in [`STORY.md`](STORY.md).

## Sound

The score was generated with ElevenLabs Music v2.5 through Higgsfield. The sound effects come from Epidemic Sound through Higgsfield. `audio/mix.py` places all of it on the film's clock. The mixed soundtrack is in this repository; the separate recordings are not, so `mix.py` is there to read rather than to run.

## Credits

- The idea of a comic-page character who breaks out of his panels comes from [a video by @dvorahfr](https://x.com/dvorahfr/status/2133111005911638211). This film has its own story, character and drawings, and uses no footage from it.
- Three posts by fofr shaped the techniques: [words inside any shape](https://fofr.ai/drawing-words-inside-any-shape), [posters and album art in Python](https://fofr.ai/posters-and-album-art-in-python) and [painting 1990s anime in Python](https://fofr.ai/painting-1990s-anime-in-python).
- Made by [@chetaslua](https://x.com/chetaslua) with Claude Code.

## Licence

The code and drawings are under the [MIT licence](LICENSE). The soundtrack (`audio/mix.m4a`, also embedded in the HTML file and the videos) is not covered by it.
