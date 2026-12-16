# The Cartographer's Second Atlas — spot-the-difference hunt on 2,592 twin-chart plates, 36,288 slips and 160 named kinds; BANK or CARRY ×2, wrong tap -5s and carry lost, blind-tap EV -4.5s

[![make.fun bounty](https://make.fun/badge/best-spot-the-difference-game-20261216-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400)
[![make.fun rank](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/Abkhas/spot-fb1-r3-20261217/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400)
[![make.fun reward](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/Abkhas/spot-fb1-r3-20261217/reward.svg)](https://make.fun/leaderboard)

A twin-chart spot-the-difference hunt drawn entirely in Canvas 2D with no libraries, no build step and no network requests.

## Scale

- **2,592** unique plates (72 × 36 atlas grid, 8 charts of 324 plates)
- **36,288** slips (14 per plate), every plate a unique kind set and a unique base panel
- **160** named difference kinds across 8 categories, all catalogued in the in-game Codex
- Validator: `node tools/validate-atlas.mjs` prints `AUDIT OK` with the exact counts and rejects duplicate plates

## How it plays

Each plate shows two near-identical map rooms side by side. Click a slip on either panel to find it; the slip log names every slip exactly (`harbour buoys 3 -> 2`).

- **Find a slip**: carry grows by 120 × streak (streak caps at x9).
- **BANK** (`B`): locks the carry into your banked score and resets the streak.
- **CARRY** (`V`): arms a ×2 payout on your next find; if you miss, the whole carry is lost.
- **Wrong tap**: -5s, streak resets to x1, carry is lost. Blind-tap expected value is (2 + 13 × -5) / 14 = -4.5s.
- **UV lamp** (`H`, -10s): reveals all open slips for 8s with dashed rings.
- **Loupe** (`Z`): 2.2x magnifier that follows the pointer.
- **Rival**: a named rival removes one unfound slip every 18s; the stolen slip stays in the log, struck through.
- **Tide clock**: 280s per plate. When it runs out, the unbanked carry is lost.

## Screens

- **Hunt**: twin panels, numbered gold rings on found slips, UV rings, rival pill, streak, tide clock, BANK/CARRY box, slip log, scale counter.
- **Codex** (`C`): all 160 kinds with category colours and exact from → to counts.
- **Atlas** (`A`): all 2,592 plates in one grid; click to select, double-click or `Enter` to hunt that plate.

## Run

```
node serve.ts
```

or serve `game/` with any static HTTP server and open `index.html` in desktop Chrome. Keyboard and mouse only; no network requests.

## Screenshots

`screenshots/1-cover.jpg` (live hunt, plate 0001), `2-codex.jpg` (all 160 kinds), `3-atlas.jpg` (all 2,592 plates), `4-hunt2.jpg` (second hunt, plate 0743).

## License

MIT. See `LICENSE`.
