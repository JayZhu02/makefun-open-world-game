# Ember Vale — Open World Courier

[![make.fun](https://make.fun/badge/best-open-world-game-20261224-0000.svg)](https://make.fun/bounty/best-open-world-game-20261224-0000)
[![rank](https://make.fun/badge/best-open-world-game-20261224-0000/JayZhu02/makefun-open-world-game/rank.svg)](https://make.fun/bounty/best-open-world-game-20261224-0000)
[![reward](https://make.fun/badge/best-open-world-game-20261224-0000/JayZhu02/makefun-open-world-game/reward.svg)](https://make.fun/bounty/best-open-world-game-20261224-0000)

Entry for make.fun bounty **Make the best open world game**:
https://make.fun/bounty/best-open-world-game-20261224-0000

A complete, original open-world game that plays offline in a desktop browser
from its own files. You are the lantern courier of Ember Vale: cross a
3200×2200 world of roads, river, lake, forest and eight named landmarks —
Lantern Port, Clocktower Town, Pine Observatory, Mushroom Hollow, Ember
Forge, Mirror Lake, Windmill Fields and Sky Bridge — on foot or riding the
lantern cart, delivering seven parcels along a glowing route with compass,
minimap and full map.

## Play

Open `game/index.html` in a desktop browser. No network needed.

- WASD / arrow keys — move
- Shift — run
- E — ride / leave the cart, deliver at the glowing landmark
- M — full map
- Space — ring the courier bell

Screenshot states: `game/index.html?shot=town`, `?shot=map`, `?shot=cart`.

## Dossier

`mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts` copies `game/` and
`screenshots/` to `out/` and writes `out/dossier.json` with `buildDossier`
from `vendor/makefun-game.ts` (official kit copy, unchanged; Node 22.18+).

## License

MIT — see LICENSE.
