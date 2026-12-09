# TEST LAWS — Natclass (Nateiva School Game)

Every release MUST pass ALL of these before push:

| Gate | Command | What it covers |
|---|---|---|
| **All-games gate** (v1.73) | `node scripts/all-games.mjs` | **10 screen shapes × every class (MAT→CM2) × every activity** (446 activities) |
| New-games play-through | `node scripts/new-games-test.mjs` | Word Arena, Kofi's Fields, Code-Cartoon, Languages played to the end, FR + EN |
| Legacy world smoke | `node scripts/world-smoke.mjs` (+ `PORTRAIT=1`, `PORTRAIT=390`, `PORTRAIT=250`) | quiz fuzz, map, intro, mic fallback, Grand Défi |
| Chess duel | `node scripts/duel-test.mjs` | vs-AI chess: coach, select, move, AI reply, hint |
| **Lesson gate** (v1.75) | `node scripts/lesson-test.mjs` (+ `WIDTH=1366`) | **LESS law** over every topic × band × template (≈3 300 lessons): TRUE (the worked example uses the question's own shape, numbers and unit and states its exact answer), SYNC (every picture cue has a spoken phrase in FR and EN), CLEAR (no number or word overlaps another or leaves the picture, pills included), VOICE (pauses at , : . …, never inside 2,5; phrases play in order) |
| **Map gate** (v1.75, real Chrome) | `node scripts/map-gate.mjs` | **MAP law**: 12 screens × MAT/CE1/CM2 × FR/EN — no HUD button, counter, title, progress pill, version tag, buddy chip or class dock overlaps another; every class pill fully on screen and tappable; island labels inside the screen, never on another label, ≥ 9 px |
| **Race test** (v1.75, real Chrome + race server) | `node scripts/race-test.mjs` | **RACE law**: teacher creates → 3 devices (one 250 px) join → identical seeded questions → live board ranks points then finish → parent watches live → podium medals + promised prize, sticker for all, history for parents → offline same-tablet race |
| **Journey test** (v1.75, real Chrome) | `node scripts/journey-test.mjs` | **JOURNEY law**: phone + laptop × MAT/CE1/CM2 — enter every island, open every chapter, watch its voice-synced demo, the game stage really draws, ⬅ returns to the menu then the map, intro ⬅ leaves, zero page errors |
| **Hero + save test** (v1.76, real Chrome + sync server) | `node scripts/hero-test.mjs` | **HERO law**: first launch asks the country, then the hero designer; presets, colours, a cap with the child's name and a flag are kept and drawn in the game; the hero can be changed later; switching country and back restores each country's own progress. **SAVE law**: a downloaded save file brings the progress back; a cloud code restores it on a second device; finishing an activity backs the progress up to the cloud by itself (autosave). Run at 250 px, phone and desktop. |
| **Pay test** (v1.76, real Chrome + sync server) | `node scripts/pay-test.mjs` | **PAY law**: payment is off by default; the Super Admin sets prices and the trial; after the trial the child sees a friendly card with no prices; a grown-up check opens the parents' page; a Mobile Money test payment is confirmed by the server and unlocks play; a school payment returns a school code; a paying group creator's group is free to join; a signed Stripe webhook is accepted and a forged one refused. |
| **Play test** (v1.77, real Chrome) | `node scripts/play-test.mjs` (`GRADES=0,3` to narrow) | **PLAY law** on a tall 320×735 touch phone, MAT/CE1/CE2/CM2, every island × every chapter (v1.80 adds **SCROLL**: a real finger drag must scroll every tall panel and the country / Prépa lists; nothing tappable may sit below the screen out of reach), played like a child: STUCK (there is always something to tap; checked again after opening 💡 → 🎬 demo mid-game), AUTO (a game never waits on a next / continue / finish tap, and the end-of-chapter card opens the next chapter by itself), EDGE (nothing tappable cut by the screen edge), PROG (the progress strip shows the round and how many are left, and never covers the game). |
| **CI** (v1.75) | `.github/workflows/ci.yml` | every push, PR and Monday: logic job (all jsdom gates) + browser job (map, race, journey, every button, 250 px) |
| **Curriculum gate** (v1.74) | `node scripts/curriculum-gate.mjs` | **CURR law**: 9 countries show their own 7 class names; 26 class anchors (FR, US, ON, QC, IT, ES, BE, CH) can reach the maths taught that year; *Mon pays* never asks a European/American child about Cameroon (sources: `docs/CURRICULA.md`) |

## The 10 screen shapes (all-games gate)

| Name | Size | Why |
|---|---|---|
| tiny | 250×540 | smallest phone we support |
| phone360 / phone390 / phone412 | 360×740 · 390×844 · 412×915 | common Android/iPhone |
| fold | 860×850 | squarish fold phones (Noah's screenshots) |
| tabletP / tabletL | 768×1024 · 1024×768 | tablets both ways |
| phoneL | 844×390 | phone turned sideways |
| laptop / desktop | 1366×657 · 1920×969 | browsers with toolbars |

## The no-overflow / no-overlap law

**No box, writing, image or symbol may be cut by a screen edge, hidden under the HUD, or printed over another — on any screen from 250px phones to desktops.** Enforced per activity:

1. **VIS** — every piece of writing and every tappable box lies fully on the visible screen (real viewBox, accumulated transforms).
2. **BAND** — nothing sits under the reserved HUD/caption band.
3. **BOX** — outlined UI boxes (cards, pills, panels) are never cut by a screen edge (clipped art inside jigsaw pieces is exempt: it is cut on purpose).
4. **OVER** — no two pieces of writing overprint each other (the frog "Tu es sur / a + b" bug class).
5. **DUP** — two activities of one island at one class are never the same game.
6. **DEMO** — every activity has its OWN worked-example demo (never the island's generic one), and every demo step renders.
7. **FLOW** — finishing an activity completes it exactly once: the cheer card shows, no new round spawns behind it, the "next chapter" is never the same activity (the "game restarts after completion" bug).
8. **CRASH** — no JS error while building any activity.

## How the game itself guarantees it (v1.73 game frame)

- **Adaptive stage** (`mkStage` + `stageFit`): the design rect is fitted into the screen area *below* the HUD band; squarish screens automatically use the wide layout when it draws the game bigger. Only tall phones keep a small side crop, healed by `clampBand()`.
- **Reserved bands**: row 1 = HUD (⬅ back, 🏠, FR·EN, 🔊, 💡, 🗣, ⋯, ⭐, companion); row 2 = progress gems + 2-line caption. On wide screens both share row 1's middle lane.
- **Background bleed**: full-stage backgrounds extend to every screen edge, so letterboxes never show.
- **Text auto-fit** (`fitTexts`): any line wider than the visible screen shrinks (to 55% min) and slides back inside, measured with real glyph widths on devices.
- **Back button** on every game (and the phone/browser back gesture) returns to the chapter list, then the map.

*1 Dec 2026: 250px gate made permanent. 7 Dec 2026 (v1.73, Noah's order "check all games at all levels"): the 10-screen × all-classes × all-activities gate replaces the 4-config door sample.*

**Owner-asks gate**: every test report also checks `docs/OWNER-ASKS.md` item by item (Dec 6 rule).
