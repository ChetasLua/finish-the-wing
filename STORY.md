# Finish the Wing — 60 s, 24 fps, 144 BPM (1 beat = 10 frames, 1 bar = 40 frames)

A sketchbook artist stops for the day and leaves a pelican with one wing still in pencil.
The note in the margin says "finish the wing". Nobody comes back to do it, so the pelican does.

| time | bars | feeling | cause → effect | planted / paid off |
|---|---|---|---|---|
| 0.00–6.67 | 1–4 | ANTICIPATION | pen writes the note, drips, leaves. Pelican wakes, sees gulls, winds up, runs | pencil wing · ink drip · note · gulls · window shadow |
| 6.67–10.0 | 5–6 | SURPRISE | leaps; the pencil dashes fall off; drops through the panel border | lands on a doodled bike on the DROP |
| 10.0–20.0 | 7–12 | JOY | downhill, tyres paint the ink world; ground spells WHEEE; scoops fish on the beat | the pouch takes anything · bike rings its own bell · lamp = eye |
| 20.0–23.3 | 13–14 | DISGUST | scoops the artist's ink drip too; band stops; BLEGH | spit = ink · drip paid off |
| 23.3–30.0 | 15–18 | FEAR | the spat blot wakes up, eats panels, becomes a wave | caused by him |
| 30.0–35.0 | 19–21 | TRUST | page ends; pencil wing is useless; bike rings; he shuts his eyes and lets it jump | bike throws him clear, sinks |
| 35.0–43.3 | 22–26 | SADNESS | empty sheet, no bike; one tear hits the black and it opens into colour | black ink is made of every colour |
| 43.3–50.0 | 27–30 | ANGER | ink swallows the colour; he dives and drinks the whole flood, GULP | pouch paid off; TING from inside, lamp glows through |
| 50.0–56.7 | 31–34 | JOY again | the bike bursts out first and watches; he paints his own wing with the ink (FLY); now he carries the bike, into a painted 90s sky | dashes, gulls, note |
| 56.7–60.0 | 35–36 | — | desk: the page's panels are one giant pelican wing; note is ticked; his real shadow crosses the desk | everything |

## The small things (v2)

| time | what happens | why it is there |
|---|---|---|
| 0–3 | he only moves when the pen looks away; a ladybird sits where the dot of the "i" belongs, then flies to his head | he is alive, and he has company |
| 5–9 | pebbles drop from the cliff; a white feather stays hanging in the air | weight, then no weight |
| 10–20 | sheep hop, laundry flaps, grass bends, leaves lift, a paper boat rocks in his spray; puffs rise from the letters he rides on | the world answers him |
| 23–30 | panel borders pluck like strings as he rides through | the page is a thing he can touch |
| 34.2–34.6 | close-up: the pencil wing reaches for the falling bicycle and passes through it | the reason to finish the wing |
| 35–43 | the ladybird sits with him | comfort before the tear |
| 43–50 | drawn lines bend toward his mouth during the gulp | the pouch has a pull |
| 50.5–50.9 | the bicycle comes back; hug, small heart | love |
| 51.0–52.1 | F, L, Y are painted on as feathers | he finishes it himself |
| 52.5–52.9 | close-up: the painted wing holds the handlebar | answers 34.2 |
| 53–57 | the sea carries his reflection | both wings are in it |
| 57–60 | one rainbow feather falls and writes the red tick with its quill; the page corner lifts in his wake; the ladybird lands as the dot in "wing" | everything is finished |

## Springs

The head, pouch, crest, tail, pencil wing, saddle, tyres and lamp are second-order springs (`src/dyn.js`). They need a past, so a jump to a random time first replays up to 20 drawings without painting them.

## Files

- `dist/finish-the-wing.html`: live, one file
- `src/`: drawing code
- `audio/mix.py`: score and sound effects on the film's clock
- `tools/render.sh [--4k]`: build and render the mp4
- `tools/cap.mjs`, `tools/look.sh`, `tools/flow.py`: stills and contact sheets for checking
