# The Cartographer's Second Atlas — spot-the-difference hunt on 2,592 twin-chart plates, 44,064 tide-hidden differences and 160 named kinds; BANK or CARRY ×2, wrong tap -5s and carry lost, blind-tap EV -4.5s

[![make.fun bounty](https://make.fun/badge/best-spot-the-difference-game-20261216-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400)
[![make.fun rank](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/Abkhas/spot-fb1-r3-20261217/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400)
[![make.fun reward](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/Abkhas/spot-fb1-r3-20261217/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400)

A twin-chart spot-the-difference hunt drawn entirely in Canvas 2D with no libraries, no build step and no network requests. You hunt the **right-hand chart** while **THE TIDE LINE** rises and falls across it: differences under water cannot be clicked until you ebb the tide.

## Scale

- **2,592** unique plates (72 × 36 atlas wall, 12 sets of 216, 4 tiers)
- **44,064** differences (14 / 16 / 18 / 20 per plate by tier), every plate a unique kind set and unique twin panels
- **160** named kinds across **13** transformation families, all catalogued in **THE CHARTMAKER'S CODEX**
- **12** sets with rule-changing affixes (slack, gilded-count, fair-lantern, spring, eclipse, ledger, neap, gilded-mirror) and one locked deepest tier: **TIER IV · THE ABYSS**, unlocked by clearing 24 charts in Tier III
- Validator: `node tools/validate-atlas.mjs` prints `AUDIT OK plates=2592 differences=44064 kinds=160 families=13 sets=12 tiers=4 diffs_per_plate=14..20 blind_ev=-4.5`; `--self-test` proves duplicate plates are rejected. The same audit runs at boot in the browser.

## Theme

- **THE TIDE CLERK** — the rival. Every 16s (faster in deeper tiers) the Clerk erases one exposed sounding; the theft is struck through in red in **THE SOUNDING LOG** and the carried stake drops.
- **THE SURVEY LIGHT** — the named timer. 280 seconds per plate; it turns coral under 30s. If it goes out the plate ends, the found log is preserved, and the result card names every slip.
- **THE SOUNDING LOG** — one line of named finds, erasures, banks and mistakes, shared across plates.
- **THE CHARTMAKER'S CODEX** — all 160 kinds with original-vs-changed thumbnails, family, times found and the plate each was first found on; unfound kinds stay silhouetted with a `?`.
- **THE ATLAS OF 2,592 CHARTS** — the 72 × 36 wall grouped by set, with stars, best streak, banked total, a set selector and the locked Tier IV veil.

## How it plays

Click either panel to mark a difference. Found slips get numbered gold rings on both panels.

- **Find a difference**: carry grows by 120 × streak multiplier. Streak ladder: ×1 → ×2 → ×3 → ×5. Each find also adds +2s to the Survey Light.
- **BANK** (`Space` / `Enter` / `B`): locks the carry into your banked score, resets the streak and restocks one hint (max 5).
- **CARRY** (`C` / `V`): doubles the carry immediately and arms it; a wrong tap or a Tide Clerk theft drops the whole carry.
- **Wrong tap**: -5s, streak resets to ×1, carry is lost. Blind-tap expected value is (2 + 13 × -5) / 14 = **-4.5s**.
- **Tide** (`Q` ebb / `E` flood, or `←` / `→`): the right chart's water rises and falls on its own; drowned differences are hidden under water and cannot be clicked. The Tide Clerk only steals exposed differences.
- **Hint** (`H`, -10s, 3 to start, max 5): dashed ~150px circle over one exposed unfound difference for 8s; never points at a found or erased slip.
- **Loupe** (`Z`): 2.2× magnifier that follows the pointer with mirrored markers on both panels.
- **Codex** (`K`) and **Atlas** (`A`) open from the hunt; `Esc` returns. Progress (stars, codex unlocks, best streaks, banked total) persists in `localStorage`; reset from the Atlas RESET pill or `Backspace`.
- Sound is synthesised in WebAudio: rising find chime, wrong bonk, rival tick in the last 3 seconds, bank lock, carry heartbeat.

## Screens

- **Hunt**: twin gold-framed panels, numbered gold rings, red wrong-tap x, dashed white rival ring, dashed hint circle, rival pill with live countdown, header with title, plate name, timer, score and streak, footer with the Sounding Log, nine medallions, giant differences-left counter, scale block, tool pills and the BANK vs CARRY cards.
- **Codex**: 16 × 10 grid of 160 kind cards with paired thumbnails, names, family verb and count, giant header count, detail strip.
- **Atlas**: giant 2,592 header, 12 set cards with cleared counts, 72 × 36 wall, Tier IV lock veil with unlock rule, RESET pill.
- **Result**: outcome title, stars, time left, streak peak, banked vs carried-lost, every slip named by kind, key legend.

## Run

```
node serve.ts --port 8148
```

or serve `game/` with any static HTTP server and open `index.html` in desktop Chrome. Static files only; no build step, no network requests.

## Screenshots

`screenshots/1-cover.jpg` (live hunt, Amber Anchorage, 5 found · 1 erased · 8 left), `2-codex.jpg` (all 160 kinds), `3-atlas.jpg` (all 2,592 charts, Tier IV locked), `4-hunt2.jpg` (second hunt, Obsidian Deep, Tier III, tide at 44%).

## License

MIT. See `LICENSE`.
