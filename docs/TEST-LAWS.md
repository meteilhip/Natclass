# TEST LAWS — Nateiva School Game (NATEIVA WORLD)

Every release MUST pass `node scripts/world-smoke.mjs` in **all four configurations** before push:

| Config | Command | Screen simulated |
|---|---|---|
| Desktop landscape | `node scripts/world-smoke.mjs` | 1920×1080-class desktop |
| Phone tall | `PORTRAIT=1 node scripts/world-smoke.mjs` | 412×915 |
| Phone standard | `PORTRAIT=390 node scripts/world-smoke.mjs` | 390×844 |
| **Tiny phone 250px** | `PORTRAIT=250 node scripts/world-smoke.mjs` | **250×540** |

## The 250px law (and every phone width)

**No overflow and no overlap/overshadow — of boxes, writing, images, symbols or text — on any screen, down to 250px wide.** Concretely, enforced by the suite on every door of every island at 3 class bands (MAT / CE1 / CM2):

1. **Whole-box edge law**: every tappable element's full box (rect/ellipse/circle extents, accumulated transforms), not just its centre, must sit inside the TRUE visible window, derived from the viewport (`sc = max(w/850, h/1500)`, crop = `(850 − w/sc)/2`).
2. **Desktop crop law**: on landscape screens nothing tappable may start below stage y 780 (the 1920×998 crop line).
3. **Self-healing guard** (in the game itself, `clampBand()`): on portrait phones, any tappable box that would cross the screen edge is auto-nudged back inside after every scene build or mutation (cap 320px). The suite runs the guard, then verifies the healed scene — the law tests what children actually see.
4. **Fluid HUD law**: the top bar is sized with `clamp()` from the viewport so all 7 buttons + the star pill hold ONE row at every width; at ≤330px the star pill may wrap and the mission pill drops below it — never over game content.
5. **Map pitch law**: a map station's visual height (crown −66 … level-line +150 ≈ 216px) must be smaller than the row pitch; subtitles sit BELOW the full island name, shrink with length, and are never cut below 33 characters.
6. **Chrome overlap law**: the mission pill and HUD may never cover question text; the pill is wiped and un-mini'd on every zone entry and on Home.

## Other standing laws in the suite

- **Door differentiation law**: `ZONE_MENUS[zone](0)` vs `(6)` must differ on every multi-class island — babies and CM2 never get the same door set (GAME-MATRIX.md is the burn-down list for still-shared mechanics).
- **Mic never-block law**: with speech recognition failing (`not-allowed`), tapping the mic must still produce tappable fallback cards.
- **Grand Défi format law**: the Défi runs and accepts answers in both DOM-quiz and SVG-balloon formats; readiness contract = taught ∪ practised topics only.
- **Release guard**: `APP_VERSION`, `package.json` and both `sw.js` cache names must match before push; live `sw.js` is fetched after deploy to confirm.

*Added 1 Dec 2026 on Noah's order: the 250px no-overflow/no-overlap/no-overshadow test is a permanent, documented release gate.*

**Owner-asks gate**: every test report also checks `docs/OWNER-ASKS.md` item by item (Dec 6 rule).
