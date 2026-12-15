# Double Take — Spot the Difference

[![make.fun competition](https://make.fun/badge/best-spot-the-difference-game-20261215-0400.svg)](https://make.fun/c/best-spot-the-difference-game-20261215-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/Angga-Nugraha/double-take-spot-the-difference/rank.svg)](https://make.fun/c/best-spot-the-difference-game-20261215-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/Angga-Nugraha/double-take-spot-the-difference/reward.svg)](https://make.fun/c/best-spot-the-difference-game-20261215-0400)

An entry for the [make.fun](https://make.fun) best spot-the-difference game
competition.

Two near-identical pictures sit side by side. Somewhere between them,
10–12 details have quietly changed — a lantern swapped colour, a crate
vanished, a cat turned around. Click each difference in either picture
before the clock runs out. Wrong clicks cost 5 seconds, combos pay
bonus points, and three amber hints per scene will ring one hiding spot
for you.

## Scenes

1. **Lantern Night Market** — stalls, string lights, one smug cat
2. **Harbor at Dawn** — fishing boats, a lighthouse, opinionated gulls
3. **Botanical Garden** — fountain, flower beds, butterflies
4. **Alpine Village** — snow, a wreath, a snowman on guard
5. **Desert Oasis** — palms, a patient camel, warm sand
6. **Rainy City Corner** — wet pavement and umbrellas up

Every scene is painted procedurally with canvas paths and gradients —
no image files, no libraries, no network requests. Sound effects are
synthesised with WebAudio. Progress (unlocked scenes, best score) is
kept in `localStorage`.

## Play

Serve the `game/` folder with any static HTTP server and open
`index.html` in desktop Chrome:

```sh
npx serve game        # or: python3 -m http.server -d game
```

Controls: mouse/touch to click differences · **H** hint · **P** pause ·
**R** restart · **M** sound · **Enter** next level.

## Hand in

`main.ts` (Node 22, standard library only) copies `game/` and
`screenshots/` to `/output` and writes `dossier.json` via the vendored
`vendor/makefun-game.ts`. Locally:
`mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts`.

## Layout

- `game/index.html` — page shell
- `game/src/paint.js` — procedural painters for every scene object
- `game/src/levels.js` — six scenes and their planted differences
- `game/src/game.js` — state, timer, scoring, hints
- `game/src/render.js` — HUD, panels, markers, overlays
- `game/src/audio.js` — synthesised sound effects
- `game/src/main.js` — boot, input, frame loop, screenshot poses

MIT licensed.
