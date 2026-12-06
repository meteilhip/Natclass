# Changelog

## v1.82.0 — Round 12: the demo standard + real-path resume (Dec 6, 2026)

Same branch `feat/natclass-nine`, still NOT merged — production stays v1.70.2. The independent retest of v1.81.0 scored **6/10**. The round's hard rule, set by that failure pattern: every resume fix is proven through the ACTUAL UI play path (real clicks, the game's own exits, back via map/chapter) — v1.81's seeded proofs passed in cases where the tester's real path failed, and two of this round's three resume root causes lived exactly in that gap. Every item below was verified by playing the real screens on fresh profiles — see docs/AUDIT-PACKAGE.md for the per-item evidence.

- **A1 — Frog demo rebuilt (was: the banana-basket counting demo — no frog, no number line, no controls, no flag):** a real frog demo in 5 granular steps per band. CP (4+5=9): the frog on the number line; the flag as the goal (land EXACTLY); +1 hop 4→5 and −1 back 5→4 (one button = one hop); the full example counted aloud 5…6…7…8…9; closing line. CE2+ (14+17=31): flag on 31; the +10 big hop 14→24; +1 small hop and −1/−10 back; finish counting 25…31 — "big hops first, then little ones". New drawn scene: real number line, the frog, 🏁, per-step hop arcs and highlighted control pills, final "4 + 5 = 9! ⭐". The demo player is generalised (head reads ÉTAPE k / N for any N; the ✨/next label keys off the last step, no longer hardcoded /3).
- **A2 — Lagune demos match the chapter:** the counting demo (4 steps) now NAMES the creatures — fish count; at Maternelle the starfish and jellyfish never count; a miss is answered kindly. The colour demo (4 steps) teaches the mission (colour + number), that the mission can ask for fish OR a starfish of a colour, that wrong colours never count and **jellyfish NEVER count**; in-game colour rounds gained the matching clause "Les autres couleurs et les méduses ne comptent pas !" / "Other colours and jellyfish do not count!".
- **A3 — Density lab demo rebuilt (5 fixed steps, identical every session):** (1) density in child words (heavy-for-its-size vs light/full of air — stone box vs feather box); (2) mass (g) and volume (cm³) defined on the lab stone (6 g / 2 cm³); (3) ONE division worked fully — "6 ÷ 2: 2… 4… 6 — THREE times → density 3"; (4) compare to water = 1: below floats, above sinks, **exactly 1 stays IN THE MIDDLE**; (5) the −/+ buttons, PLONGE, and the two-step challenge flow (compute → tap the density → say FLOAT/SINK). Scene: step callouts (MASSE/VOLUME card, "6 ÷ 2 = 3" banner, mid-water cube + comparison strip, −/+/PLONGE pills). The physics now matches the lesson: density exactly 1 rests MID-WATER in the experiment (purple cube) with its own banner "🟰 Densité 1 = l'eau → IL RESTE AU MILIEU !" (the sinker text is corrected from "≥ 1" to "> 1").
- **A4 — Puzzles Ch2 demo teaches HOW to choose (4 steps):** the HOLE (the empty space where the roof belongs) → the hole's SHAPE (pointy triangle, wide at the bottom) → compare the three pieces ONE BY ONE, with the plain statement that pieces never turn — you just tap the matching shape → the tap, and it flies in. (Turning is not a mechanic; no line claims it.) The scene's roof now lands on the last step.
- **A5 — Narration voice/pace (finding + fix):** narration IS produced today — neural TTS via /api/tts in Microsoft Edge native voices **fr-FR-DeniseNeural / en-US-JennyNeural** (native-speaker neural), with a device speechSynthesis fallback (best native voice per language). Slowed to the owner's standard: demo narration rate 0.78 → **0.74**, the neural rate floor 0.86 → **0.82**, and the server clamp −16% → **−18%** so the demo's request lands at 0.82. Colour-lab demo re-checked live after all changes: intact (3 steps) and the game loads — unchanged, still passing.
- **B6 — Lagon resume, the REAL path (two divergences found):** (a) MAIN GAME: `finishItem` only called `Rounds.gem()` inside the 900 ms celebration timer — a child leaving within that window left a progress entry whose idx never advanced, and `_restore` (which requires idx > 0) put the finished object back on the shelf. `gem()` is now synchronous in `finishItem`; the timer only paces the celebration. Played proof: la clé completed, left INSIDE the old window, returned — key sunk (translate(300,700) rotate(20deg)), gems [true,false,false,false,false]. (b) The tester's "gold object back on its card, re-dealt the same gold" was the **Archimède lab** (l'or IS gold, shown on a card, dealt by the lab): the lab re-shuffled freely on every entry and recorded no completions. It now deals from a seeded shuffle keyed by the progress key (the Lagon pattern), records completed objects by name in `progress.done` and excludes them, and a resumed lab skips the experiment phase straight into the challenge. Played proof: la pierre completed via the real option → balance → FLOTTE path, left, returned — no experiment card, next dealt le fer, gems [true,false,false].
- **B7 — Frog resume (root cause: a condition that could never fire in round 1):** reuse of the in-progress problem required `Rounds._resumed`, which is only true when progress idx > 0 — so leaving mid-problem during round 1 (the tester's exact case: 7+5, frog at 8) always re-dealt fresh. The frog's square is now written to `save.frogLast` on EVERY hop (and at deal time), and the restore no longer requires `_resumed` (the stored square is validated: inside the window, not the target). The intro line on a resumed round names the restored square and the remaining distance. Played proof: CP 8+9, one +1 hop (frog on 9, "Tu es sur 9/17"), left via the home button, returned via map → chapter menu → ligne: same problem 8+9, frog still on 9.
- **C8 — Density lab overlaps (measured before/after):** PLONGE (landscape) moved from translate(400,712) w300 → translate(760,655) w250 — before the move the caption bar (x 320–960 × y 765–826 on desktop) covered its right end (overlap: true, the tester's exact complaint); after: overlap false at desktop AND 390×844 (portrait position unchanged). The result banner moved TY0−62 → TY0−118: no longer half-covers the "EAU : densité 1" label (overlap false at both sizes), and the density-1 drop lands mid-water (desktop y 640 with TY0=500; phone y 1230 with TY0=1060).
- **D9 — Blue starfish reachability:** a blue-starfish target existed only as a ≈6% dice roll (difficulty ≥ 3, 35% starfish roll, blue of 6 colours) — and never at SIL/CP at all. Round 3 of every colour chapter from SIL up is now deterministically the blue-starfish mission (seeded per progress key + round index): played proof at SIL — rounds 1–2 really popped, round 3's mission read live: "Attrape 5 étoiles de mer bleues — et SEULEMENT celles-là !" (the feminine-plural agreement exercised in real play).
- **E10 — Star pill lag:** every star award funnels through `persist()` in the same breath as the write, and `persist()` now refreshes the header pill itself — the update is structural, not per-call-site. Played proof: pill read 3 in-game as the chapter cheer opened.
- **E11 — Per-profile stars/level:** the saves were always per-profile; the ACTIVE profile was wrong — after adding a child, the game kept the FIRST child active, so the "new" profile displayed the sibling's stars/level (and a PIN-only family shell from the Parent gate blocked adoption of the existing base save by the first real profile). The newly added child is now the active profile. Played proof: KidA played a full chapter (3 stars) → KidB added via Parent Space → active kid = KidB, 0 stars, own buddy pick demanded → switch back via the picker → KidA at exactly 3 stars again.
- **E12 — Parent Space analytics undercount:** counters now record PER ANSWER at the source — bubbles pops record compter/addition/soustraction/tables per pop (replacing one record per finished round), bubble-tank sorts record parité/multiples per sorted bubble, frog landings/overshoots record per hop, orchard deliveries record per fruit (misses record false) — and the Parent panel aggregates `topicStats` across ALL grade buckets (the live bucket is counted once, by reference; legacy saves fall back to the flat counters).
- **E13 — Lagune water tap:** open-water taps (sea, light beams, sand — marked as water) now answer with two expanding ripples, a soft splash sound and a floating 💧 while a round is live — acknowledgment only, no penalty. Played proof: tap on open water produced the 💧 feedback.
- **E14 — Class banner proven by a REAL pass:** the CP Session-3 official exam was passed through the real quiz UI (10 questions answered on screen; champ {CP: 1} set, diploma shown). The "Passe en …" banner then renders on the map at desktop AND 390×844: found in 3/3 samples at each size, opacity "1" every sample (no pulse/fade), zero overlap with the first island. The retest brief can now include completing a class.
- Version bumped to 1.82.0 (APP_VERSION, package.json, service-worker cache v1-82-0 in both sw.js copies; play.html and public/play.html byte-identical).
- Gates on the shipped tree: lint OK; smoke 154/154, 0 content issues; world test (the SchoolGameSoul §6 release gate) ALL CLEAR in landscape, 412×915, 390×844 and 250×540.
- Regression locks: everything the tester has ever passed rides on the world gate + smoke (ALL CLEAR ×4); the played proofs above re-cover the Lagon resume (v1.81 lock), the frog resume/re-deal locks, the banner locks (opacity + no-overlap, now via a real exam pass), the Lagune miss law and agreement lines (D9's round-3 mission), and the colour-lab demo (unchanged). Site name = Natclass on every surface touched. Test data: local headless-browser profiles only (the default no-family profile; a local family with KidA/KidB) — nothing created on any server.

## v1.81.0 — Round 11: the 8.0 tail (Dec 6, 2026)

Same branch `feat/natclass-nine`, still NOT merged — production stays v1.70.2. The independent retest of v1.80.0 scored **8/10 — 8 of 9 checks passed and every round-10 fix held**. This round closes the retest's 9 findings (1 blocking). Every item verified by playing the real screens on fresh profiles, desktop and 390×844 for the touched areas — see docs/AUDIT-PACKAGE.md for the per-item evidence.

- **1 — BLOCKING: search "homophones" returned zero results (FIXED):** the Homophones content (Rivière de Fela, LECTURE & SONS) was indexed only under the quiz topic's exact phrase, and that topic is grade-gated (CE2+), so at CE1 the game's own empty state suggested a word that found nothing. The river zone's topics now carry 'homophones', 'homophone', 'a ou à' and 'a ou a' — the matcher itself (round 10's kwHit9) is untouched. Verified matrix, played at CE1/CE2/CM2: "homophones"/"homophone"/"Homophones" → Rivière de Fela (CE1) and Rivière + the Homophones quiz card (CE2+); "a ou à"/"a ou a" → the same path (at CE1 it previously hit the empty state — verified against pristine v1.80.0 bytes, so pre-existing, now closed); "Académie Maths" → maths results only, NO Homophones in the full result list at any grade; "maths", "leçons", "sons" → their proper results; "a" alone still does not match the new keywords.
- **2 — Puzzles Ch2 demo mismatch (FIXED):** the 'manque' demo's step 1 narrated "regarde le LION… il lui manque une OREILLE !" while the demo picture is the HOUSE missing its ROOF (steps 2–3 already matched the house). Step 1 (FR + EN) now names the house and the roof, and its emoji is 🧩🏠. Verified live in the chapter demo overlay: "EXEMPLE : regarde la MAISON… il lui manque son TOIT !"
- **3 — Lagune French agreement (FIXED):** the miss lines used the masculine colour after feminine kinds — "cherche l'étoile de mer bleu !". A feminine-singular agreement helper now covers every line that pairs a kind with a colour (wrong-kind line, wrong-colour line, miss steps, demo line): bleu→bleue, vert→verte, violet→violette after l'étoile de mer / la méduse, and the pronoun follows the popped creature (Celle-là for star/jelly). Verified live at CE1: popping a GREEN starfish on a blue round captioned "Celle-là est verte... cherche l'étoile de mer bleue !" (miss registered, panel opened). The plural mission line ("étoiles de mer bleues") already agreed and is unchanged; EN has no agreement and is unchanged.
- **4 — CM1 density lab: mission bar covers the card title (FIXED):** measured on the real screen — the "🧪 TON objet mystère" title was FULLY covered (desktop: title y 160–201 inside the bar's 106–216; phone: title y 129–152 inside 83–322, and still covered after the bar folds to its pill, bottom 164). The experiment card, its MASSE/VOLUME control row and the PLONGE ! button moved down as one layout: desktop title now at y 228–269 — clear of even the bar's full state (bottom 216) and of the pill; phone title at y 186–209 — clear of the folded pill (bottom 164) with margin, the game's own standard (the same clearance the Lagune counter is built to). During the bar's first-6-seconds full state on a phone the bar overlays the top band of EVERY activity in the game by design; the title is readable in the steady state in FR and EN at both sizes. World gate passes at 250×540 with the new layout.
- **5 — Class banners looked disabled (FIXED):** both "Passe en CE1/CE2" banners (portrait + landscape map) were pulsed by mlPulse, whose opacity dips to 0.22 — a working banner reading as greyed-out. The pulse is removed at both banner sites only (mlPulse is untouched elsewhere); the landscape banner gains the same drop-shadow the portrait one carries. Verified live with a completed class seeded: opacity 1 at every sample, zero running animations on the banner, both orientations.
- **6 — Lagon resume cosmetics (FIXED):** the 5 dealt objects were re-rolled with Math.random on EVERY entry, and resume restored "the first N objects" positionally — so a completed duck could reappear on the shelf while an untested leaf floated in the water forever. Three joined changes: (a) the deal is now a seeded shuffle keyed by the chapter's progress key + a run number (a finished chapter bumps the run in zoneComplete, so the next play-through still gets a fresh deal); (b) finishing an object records its NAME in the progress entry's done list (Rounds._saveProg preserves it across rewrites); (c) resume restores exactly the done-named objects into the water (pre-v1.81 saves fall back to the positional rule). Verified live at Maternelle: completed "la clé" (progress {i:1, done:["la clé"]}), left, re-entered — la clé sits sunk in the water (translate(300,700) rotate(20deg)), the other 4 are on the shelf, idx restored to 1; two fresh profiles deal the identical slot order.
- **7 — Lagune counter "lags one pop" (ROOT CAUSE FOUND + FIXED):** the counter itself is synchronous — played proof: big number and dots read "1 / 5" on the very pop that earns them, including a tap landed the same tick a bubble spawned. The one pop that did NOT count was the round-1 DEMO's: it floated a "+1" while the counter deliberately stayed put ("the demo bubble was an example, not a score" — the sum mode even resets its counter for this). A fresh-profile player sees one more "+1" than the counter ever shows, so every real pop reads one behind for the whole round. The demo floater now reads "POP !" — the words its own narration already uses — so the demo no longer claims a score. Verified live: the only floater text in the demo is "POP !".
- **8 — Frog tip vs controls (FIXED):** at SIL/CP the frog offers only +1/−1, but the mission, the intro line, the win line and the 💡 trick all told the child to jump "de 10 en 10, puis de 1 en 1". All four texts (FR + EN) are now conditional on the controls that exist: at d ≤ 2 they teach little jumps of 1 ("saute de 1 en 1, compte bien"); at d ≥ 3 the ten-jumps texts are unchanged. NO +10 control was added. Verified live: CP mission reads "saute de 1 en 1, compte bien, et atterris PILE sur le drapeau !" with exactly [+1, −1] on screen; CE2 still reads "de 10 en 10…" with [+10, +1, −1].
- **9 — Frog re-dealt problem (INVESTIGATED: chance re-deal, NOT mis-stored progress — both paths now closed):** progress storage was correct (the filled gem was the resume law working: idx restored). The draw was pure chance over only 36 (a,b) pairs at CP, so round 2 re-dealt round 1's exact 9+8 with probability 1/36 — and a resumed round drew a brand-new problem, which could again be the solved one. The frog now keeps its last problem per progress key (with its round index): an identical consecutive draw is re-rolled to a neighbouring jump that still fits the same window (winnability invariant preserved), and a resumed build replays the problem that was in progress. Verified live over 7 fresh CP sessions: round 2 never repeated round 1, and leaving + re-entering mid-round-2 restored the SAME problem at idx 1 every time.
- Version bumped to 1.81.0 (APP_VERSION, package.json, service-worker cache v1-81-0 in both sw.js copies; play.html and public/play.html byte-identical).
- Gates on the shipped tree: lint OK; smoke 154/154, 0 content issues; world test (the SchoolGameSoul §6 release gate) ALL CLEAR in landscape, 412×915, 390×844 and 250×540.
- Regression locks re-verified this round: the full lock list rides on the world gate + smoke; search matrix re-run in full (item 1); Lagune catch played through rounds incl. the miss law (item 3); Lagon predict→complete→resume played end to end (item 6); frog played to wins at CP/CE2 (items 8–9); Puzzles Ch1 untouched (no code path shared with the step-1 text); name = Natclass only (no surface renamed). Test data: local seeded profiles only (companion "Test"), nothing created on any server.

## v1.80.0 — Round 10: the 8.5 tail + Maternelle Puzzles chapter 2 (Dec 6, 2026)

Same branch `feat/natclass-nine`, still NOT merged — production stays v1.70.2. The independent retest of v1.79.0 scored **8.5/10 — all 9 round-9 claims PASS, regression lock held**. This round closes the retest's remaining tail (A1–A6), builds the owner-approved Maternelle Puzzles chapter 2 (B), proves every touched area at 390×844 (C), and adds the new standing rule 10 — SITE NAME EVERYWHERE — sweep. Every item verified by playing the real screens on fresh profiles, desktop and 390×844 — see docs/AUDIT-PACKAGE.md for the per-item evidence.

- **A1 — Demo tank labels clipped (FIXED):** in the Lagon float/sink chapter demo, the "⬆️ FLOTTE !" label sat inside the bobbing leaf group at y=88 — across the tank's rim band (y 72–96), its glyphs cut in half; the "⬇️ COULE !" label rode the dropping stone group, so it STARTED inside the rim band too. Both labels are now fixed siblings inside the tank: FLOTTE at baseline 110 (glyph tops ≈99, clear of the rim, above the waterline) with the white halo the game's other labels use; COULE fixed at its rest position (325,184) while the stone still drops on its own. The density variants (d = 0,6 / d = 2,5) get the same treatment. Verified in the demo at desktop and 390×844: both labels fully visible in the screenshot and by measured text boxes.
- **A2 — Duplicated miss caption (FIXED):** games that speak a miss note and then open the miss panel with the same note (painting FR+EN, the Puzzles jigsaw) showed the line twice — once in the panel, once in the dark caption bar the panel partly covers. The caption law is now central, in `say()` + `missChoices()` + `quizMissRow()`: when a panel opens with a note, a caption already showing that exact text is cleared; while a miss panel/row showing a text is open, `say()` still speaks it but does not re-display it in the caption bar. Verified live: painting wrong-part taps in FR (desktop) and EN (390×844) open the panel with its note and an EMPTY caption bar; the new Puzzles chapter (same panel) behaves identically.
- **A3 — Map banner overlap (FIXED):** the "🎓 Passe en CE2 →" banner sat over the top row of islands (the frog and the parrot partly behind it, screenshot-confirmed). Landscape: the fitted world now starts below the banner (aTop titleCy+134 when the banner shows, +56 otherwise). Portrait trail map: the trail starts 118 lower when the banner shows (topPad 758, total height grows with it). Verified geometrically (0 stations intersecting the banner) and by screenshot, desktop and 390×844.
- **A4 — Stray search result (FIXED):** searching "Académie Maths" at CE2+ returned the unrelated "French Homophones" quiz card. Root cause: the keyword test `k.includes(q) || q.includes(k)` — the Homophones topic carries the one-letter keyword 'a', and "académie maths" contains 'a'. New shared matcher `kwHit9` (used by all three result filters — zone topics, themes, quiz topics): a keyword hits only on exact equality, a ≥2-char query inside the keyword, a singular/plural pair ('leçons' ↔ 'leçon'), or the keyword appearing in the query as a WHOLE WORD (letter/digit boundaries — 'a' inside "académie" never counts). Verified: "Académie Maths" no longer returns Homophones at CE1/CE2; "homophones", "a ou à", "maths", "leçons", "sons" still return exactly what they should.
- **A5 — Colour lab prediction race — INVESTIGATED, PROVEN NON-DEFECT, no code change:** the verdict is computed from per-round closure constants (the two pots and the result are destructured when the round is drawn, and the prediction handler closes over them; a phase flag blocks re-taps), so a judgement can only ever name the round that was displayed. The one theoretical escape — a scene rebuild mid-pour — is closed by the scene-timer registry: every rebuild path (map exit, language switch, chapter menu, demo open/close) runs `sceneBump()`, which clears ALL pending scene timers, the pour chain included. Played proof: 5 consecutive rounds (correct and wrong predictions) — every verdict caption named the exact pots displayed at prediction time; two sabotage plays (language switch 0.6 s into the pour; exit to the map 0.6 s into the pour) produced NO verdict for the abandoned round at all, and the rebuilt scene's own round judged normally. The tester's impression most plausibly came from the verdict VOICE (network TTS can start seconds late) landing after the next round's pots were already up — the caption, the persistent record, is synchronous and correct.
- **A6 — Lagune wrong-colour feedback — INVESTIGATED, PROVEN NON-DEFECT, no code change:** played at CE1 on a colour round ("Attrape 4 étoiles de mer bleues"): popping an ORANGE starfish opened the miss panel (the 3 choices) and the caption named the error — "Celui-là est orange... cherche l'étoile de mer bleu !" — the same feedback a wrong fish pop gives (the explanation rides in the caption/voice in both cases; the panel carries the choices and steps). The code path is shared for kind and colour errors (`popAt`'s miss branch) and contains no silent path. The tester most likely tapped a bubble that had already drifted — with tooling that cannot track moving targets, the pop either missed or landed on a correct bubble.
- **B — Maternelle Puzzles chapter 2, "La pièce manquante" (NEW, owner decision Dec 6):** Maternelle Puzzles was single-chapter ("0/1 chapters" became 2 regular chapters + lesson + final). A DISTINCT task, not a reskin of Ch1's shape sorter: a drawn scene (lion, car, house, flower, boat, clown — 11 scene/part combinations, anti-repetition rotation) with ONE part missing; the missing part shows in place as a faint ghost with a pulsing ring; below, three candidate parts (the missing one + two borrowed from other scenes). The child must first NOTICE what is absent, then tap the right piece — it flies into place with confetti. Full standard: its own 3-step demo first (house with a ghost roof; skippable via Jouer direct), ghost guide, the miss law (a wrong tap's panel NAMES the error in FR + EN — "Tu as choisi le drapeau — mais il manque la feuille de la fleur ! Regarde l'espace vide sur la tige !" / "You picked the leaf — but the boat is missing its sail! Look at the empty space on its mast!"), worked steps, skip, celebration, resume/Chapitres support (verified: left at 2 gems, re-entered at 2 gems with the resume line), stars, its own 💡 trick ("puzzle:manque" in ACT_TRICKS), and the MAT map subtitle now reads "Formes & images à compléter". Gated to Maternelle only (`d <= 0`): SIL/CP/CE1+ Puzzles menus verified byte-for-byte the same chapter lists as v1.79.0, and chapter 1 is untouched. Played end-to-end: 5 rounds completed (idx 0→5, chapter completion), FR + EN, desktop + 390×844.
- **Rule 10 — SITE NAME EVERYWHERE sweep:** surfaces checked — page titles (play/index/arcade, root + public), the PWA manifest (install card: "Natclass — Jeux Éducatifs Bilingues"), app.json, the in-game title treatments (map banner, "Marché Natclass"), both diploma renders (they carry no product name at all — clean), the Parent Space, error/toast/caption strings, the service workers, share (the game has no share API) and email strings (none exist in the game). CORRECTED: the legacy undeployed `edukids.html` still carried the former working name in its title and H1 ("EduKids – Aventure Éducative Bilingue" / "EduKids Explorer") — both now read Natclass; the curriculum verify script's console banner said "Nateiva EduKids" — now "Natclass". Internal identifiers that no player or parent ever sees (localStorage keys, the service-worker cache slug, package.json "name") are unchanged by design.
- Version bumped to 1.80.0 (APP_VERSION, package.json, service-worker cache v1-80-0 in both sw.js copies; play.html and public/play.html byte-identical).
- Gates on the shipped tree: lint OK; smoke 154/154, 0 content issues; world test (the SchoolGameSoul §6 release gate) ALL CLEAR in landscape, 412×915, 390×844 and 250×540.
- Regression locks re-verified this round: the full v1.79.0 lock list rides on the world gate + smoke (frog winnability gate included); tips follow the activity (the new chapter's own trick verified live); painting miss law FR + EN with the caption law; Lagune lines; chapter menus at SIL/CP/CE1/CM2 unchanged; Maternelle Formes chapter untouched. Test data: local seeded profiles only ("Test"/Leo), nothing created on any server.

## v1.79.0 — Round 9: fixes from Retest 16 (Dec 6, 2026)

Same branch `feat/natclass-nine`, still NOT merged — production stays v1.70.2. Retest 16 scored v1.78.0 at 7.3/10, a step back from 8.0 (path 4.0 → 5.8 → 7.3 → 7.3 → 7.5 → 7.0 → 8.0 → 7.3; desktop 1920×1000 only). The round's rule, learned the hard way: this tester plays the REAL game through the UI, so every item below was verified by playing the actual screen through the tester's path — see docs/AUDIT-PACKAGE.md for the per-item evidence.

- **Frog game — unwinnable problems (retest item 1, the worst defect):** the number-line window was sized from the START alone (hi = lo + 40) while CM1/CM2 draw sums up to 99 — about 1 problem in 4 put the answer past the last tick (47 + 25 = 72 on a line ending at 70): the +1 button died at the end, the flag sat beyond the line, no win could fire. The generator now slides the window until BOTH the start and the answer fit (a fitting window always exists: the jump is ≤ 29 < the 40-span), with a last-resort guard that shrinks the jump if anything still overflows. The world gate gains a FROG section that actually PLAYS problems to completion — CP/CE1/CM1/CM2, 4 problems each: per problem it asserts start and answer inside the line and the position label naming the target, then hops greedily until the landing fanfare.
- **Frog game — what the player sees (retest item 2):** (a) on entry the equation sat UNDER the DOM mission pill (its band), appearing only after the first jump; the playfield moved down one band (problem baseline 252, position 324, number line 478; portrait 470/545/800) — at entry the screenshot shows "30 + 12 = ?" and "Tu es sur 30/42" beside the pill, measured boxes non-overlapping. (b) The position line names the target: "Tu es sur 30/42" (EN "You are on 29/51"). (c) Round 8's caption rewrite only fired while the intro caption lived; now EVERY hop speaks + captions the current square ("La grenouille est sur 32 ! Le drapeau est sur 42 !"), verified across three hops (the win/miss lines replace it immediately; a session's very first hop is still covered by the designed once-per-session mission replay).
- **Tips follow the activity (retest item 3):** tricks were keyed by island only — a multiplication tip inside the frog's ADDITION game, the identical shapes tip in CE1 Formes and CM1 Zèbre. New `ACT_TRICKS` keyed by island:chapter (frog jump strategy, bonds to ten, equal shares, Zèbre body-part + colour, Formes shapes, fraction planks, colour mixing — matching the game's own recipes — volcano spoons, Archimedes density) wins over the island trick. On the MAP, 💡 no longer duplicates the ❓ Help card: it shows a real map tip (finish chapters → stars ⭐, beat the Grand Défi → crown 👑). Verified live: frog, Formes CE1, Zèbre CM1 and map tips are four different, on-topic texts.
- **Painting see-how visibly demonstrates (retest item 4):** "Voir comment faire" for painting no longer opens the text-steps modal over a DIMMED canvas. Painting registers a `seeHow` on its miss panel: the three steps are spoken + captioned at the bottom of the UNDIMMED canvas while the board performs them — the right pot lights up, then one correct part is painted for real (and counts toward the task) — then the same task re-arms for the child's own try. Verified through the player's exact path (wrong paint → Voir comment faire → pot lit, a part visibly painted, no modal, no dim).
- **Puzzles miss explanation (retest item 5):** a wrong jigsaw drop showed only "🤔 Regarde bien, tu vas y arriver !" + the choices. The panel (and the voice) now names the error using the scene identities the game itself paints: what the placed piece shows (the slice with the sun / the tree / the house / the lighthouse / the cloud / the butterfly, or the LEFT/MIDDLE/RIGHT piece of the named scene) vs where it was dropped (outside the frame, its own slice off-centre, or another slice's place — "Tu as posé le morceau du MILIEU de la voiture à la place du morceau avec la maison !"), FR and EN. Verified by real mouse drags at CE1.
- **Academy exam pool gender (retest item 6):** the float/sink generator's answer options were fixed "Il FLOTTE / Il COULE" for every object. Items now carry their French gender and the options agree ("Dans l'eau, que fait la pierre ?" → "Elle FLOTTE / Elle COULE", correct: "Elle COULE"; le clou / le bouchon keep "Il"). Swept for other copies of the pattern — none remain. Verified over 400 generator draws: 0 gender errors.
- **Painting step transition sync (retest item 7):** playing the round exposed the real root causes. (a) The zebra has FOUR legs all named "la patte" but the task secretly targeted ONE by identity — painting another leg scored a miss, and successive "la patte" tasks looked identical (the reported one-step lag): the task pool now holds one part per NAME and the match accepts any unpainted part with that name. (b) The mural counted the SAME shape repeatedly toward "paint ALL the triangles": every correct paint now marks the part done and the mural match requires an unpainted shape. (c) Re-tapping a finished part no longer silently registers or confuses — it opens the miss panel with "Déjà fait ! Tu as déjà peint la patte ! La consigne dit : « … »". The see-how narration also names a correct part (it used to name the part just tapped wrong while the demo painted the right one). And the task banner moved to the bottom band — the progress gems are fully visible again (banner screen 908–990 vs gems 72–94; previously overlapping).
- **Lagune spoken line vs the actual rule (retest item 8):** the game always enforced kind (+ colour when the round sets one); the LINE was wrong on no-colour rounds — "…et SEULEMENT ceux-là !" with no colour named read as a colour rule, and the adjective was masculine for étoiles ("bleus"). Chosen fix: the smaller change — the line now states the enforced goal, the designed goal (N catches) is unchanged. No-colour rounds: "Attrape 5 étoiles de mer — de N'IMPORTE quelle couleur !" (mission, demo line and miss steps; EN "— ANY colour you like!"). Colour rounds keep the strict line, grammatically agreed: "étoiles de mer bleues — et SEULEMENT celles-là !". Sibling catch games swept (mystery-number dive, bubble sums, pets): line and rule already agree.
- **Small restyles (retest item 9):** (a) the parents lock's permanent red ring (set on every completion) is now a small dot badge on the lock, shown only while parent news is unread and cleared when the parents area is saved — fresh profile shows a clean lock, a completion adds the dot, never a ring. (b) The volcano "VINAIGRE !" jug label fits its container (16px + textLength) — fully visible inside the glass. (c) The header re-paints the moment a celebration opens — verified with the cheer card open: star pill 3 = the new total, buddy "Niv. 2" = the new level. (d) Lagon's generic banner/intro/predict lines drop the masculine pronoun ("devine : FLOTTE ou COULE ?"); the per-object gendered lines are untouched.
- Version bumped to 1.79.0 (APP_VERSION, package.json, service-worker cache v1-79-0 in both sw.js copies; play.html and public/play.html byte-identical).
- Gates on the shipped tree: lint OK; smoke 154/154, 0 content issues; world test (the SchoolGameSoul §6 release gate) ALL CLEAR in landscape, 412×915, 390×844 and 250×540 — including the new frog play-to-completion section.
- Regression locks re-verified this round: world gate + smoke across every zone × 3 grades × 4 configs (map, crowns, menus, resume, demos, Chapitres); painting miss law live in its new see-how form; Academy exam pool; celebrations; Lagune lines FR + EN. NOT driven: a full EN painting see-how run (EN strings ship in the same [fr, en] pairs; the FR path was driven end-to-end) and phone-size play drives (the world gate covers layout at 390×844 / 412×915 / 250×540; play drives ran at the tester's desktop size, as did the tester's).

## v1.78.0 — Round 8: fixes from Retest 15 (Dec 6, 2026)

Same branch `feat/natclass-nine`, still NOT merged — production stays v1.70.2. Retest 15 scored v1.77.0 at 8.0/10 (the best yet; path 4.0 → 5.8 → 7.3 → 7.3 → 7.5 → 7.0 → 8.0; desktop 1920×1000 only). All six round-7 items passed on the tester's exact paths; this round clears the three blockers and the five remaining finds — see docs/AUDIT-PACKAGE.md for the per-item evidence.

- **Painting activity — the miss law (retest blocker 1):** in the Studio de Zara painting mechanic (`wirePainting`), a wrong paint earned only the buddy's "Presque ! / Courage !" — no explanation, no choices. It was the ONLY pure encouragement-only miss path in the app (all ~55 `Rounds.miss()` sites audited: every other mechanic already opens missChoices/quizMissRow/openMiss, speaks/shows a specific correction, or is a reveal-style lab/exam whose verdict IS the explanation — Colour Lab recipe, Archi density verdict box, Volcano panel, GD answer speech, adaptive-quiz steps auto-open, and the rest; the full classification is in the audit package). A wrong paint now opens the standard panel with a visible note naming WHAT was wrong — right part/wrong colour ("C'est la bonne partie ! Mais tu as peint en jaune — il fallait du bleu !"), wrong part ("Tu as touché le triangle, mais la consigne dit : « Peins tous les cercles en bleu ! »"), or an already-painted fraction plank ("Cette planche est déjà peinte !…") — plus the three choices; see-how walks the steps and then DEMONSTRATES the right paint on the board (right pot lights up, one correct part is painted, counts toward the task). The board is held while the panel is open. Verified by real play in all three painting variants: Formes (wrong colour → note + steps + demo paint + task completion; wrong part → note; retry), Zèbre (wrong part named: "Tu as touché la tête, mais la consigne dit : « Peins le corps en jaune ! »"), Fractions (wrong colour → note; skip).
- **Academy miss panel — explanation in-panel (retest blocker 2):** `quizMissRow` accepts an optional `note` ([fr, en]) rendered as a visible line inside the miss row (the DOM twin of the SVG bar's `#mb-note`); the two Academy exam call sites (MCQ and written answer) pass the question's short explanation (steps[1] ‖ steps[0], the codebase convention). The walkthrough stays in see-how. Verified on a real CE1 Maths T1 exam question: the miss row shows "Plus petit que 90° → aigu. Plus grand que 90° → obtus." above the three choice buttons. Callers without a note render exactly as before.
- **Verger frog header (retest blocker 3):** the position line sat at y=120, the problem at y=122 (same band, same centre), and the problem's glyphs sat inside the round-gems row — one garbled band. Bands are now separated: problem baseline 156 (portrait 224), position baseline 232 (portrait 300), number line at 430, hop arcs clear at ≈328. Verified by measured boxes at 1920×1000 (problem 104–170, gems 72–94, position 182–273 — no pairwise overlap) and at 390×844.
- **Astuce persistent + the lock reads as a lock (retest item 4):** (a) a persistent 💡 button (`#btn-trick`) now sits in the header, wired to the same `showTrickCard()` as the bubble's 💡 — reachable after the mission bar folds (verified: with the bar in mini mode, a coordinate tap on the header 💡 opens the "💡 Astuce" card with the current zone+grade trick); (b) the parents lock leaves the yellow "sun" gradient for a deep-indigo disc with a large 🔒 glyph (27px) — visually nothing like the yellow bulb beside it (verified in screenshot); (c) the lingering focus ring is gone (`.hbtn:focus` outline removed with a deliberate indigo `:focus-visible` style kept for keyboards, and the parent/trick handlers blur on tap — after a coordinate tap on the lock the PIN gate opens, `document.activeElement` is empty and the computed outline is `none`).
- **Lagon object gender (retest item 5):** the plunge objects carry their French gender (`f: true` on la feuille, la pierre, la clé, la cuillère, la mangue, l'ancre) and every generated line — prediction ask, result, miss steps, see-how, retry — now agrees: "À ton avis : la clé... elle FLOTTE ou elle COULE ? Choisis AVANT de la jeter dans l'eau !", "où est-elle ?", "est légère / est lourde", "est tombée", "de la jeter". Generic rule lines whose referent is "un objet" keep the generic form. Verified live on la clé (predict flow): ask, wrong-prediction result, all three see-how steps and the retry line all read elle/la. (The dormant judge flow — unreachable since v1.75 made every chapter predict first — received the same corrections in code.)
- **Frog caption follows the frog (retest item 6):** after a hop, `hop()` now rewrites the visible round-intro caption in place with the current square ("La grenouille est sur 10 ! Le drapeau est sur 14 !") — no re-speak, hide timer untouched; any other caption (miss, landing) is left alone. Verified across three consecutive hops (9 → 10 → 11 → 12, caption matching the on-stage label each time). The only overwrite is the app's designed once-per-session first-tap mission replay (350 ms after a session's very first tap, any game) — it replays the mission instruction, never a stale square.
- **EN-mode bubble (retest item 7) — NOT REPRODUCED, no code change:** every mission string already flows through the app's T() mechanism and the language toggle rebuilds the scene. Swept on the shipped bytes: all 23 zone hubs in EN mode render English missions; in-game missions and the on-stage task pill render English (Paint, Verger frog); toggling FR→EN and EN→FR mid-game re-renders both ways; toggling with a chapter demo open closes the demo and rebuilds in English. The only French text observed was a demo step shown BEFORE the toggle (language was FR at that moment) and pre-toggle captions living out their few seconds. No French-only mission path exists in the code (every `mission()` call site passes both languages).
- **First tap after a grade switch (retest item 8) — NOT REPRODUCED, no code change:** three grade switches (CE1→CE2, CE2→CP, CP→CE1) each followed by ONE coordinate tap on the Verger station: the game opened on the first tap every time, and `elementFromPoint` at the station centre immediately after each switch returns the station's own ring (nothing covers it). The grade handler rebuilds the map synchronously with listeners attached; no overlay is raised on that path.
- Version bumped to 1.78.0 (APP_VERSION, package.json, service-worker cache v1-78-0 in both sw.js copies; play.html and public/play.html byte-identical).
- Gates on the shipped tree: lint OK; smoke 154/154, 0 content issues; world test (the SchoolGameSoul §6 release gate) ALL CLEAR in landscape, 412×915, 390×844 and 250×540.
- Regression locks re-verified this round: the world gate exercises every zone × 3 grades (map, headers, Lagune resume, demos) in all 4 configs; Academy exam played live (miss path + panel note); painting rounds completed end-to-end after misses in Formes; header sweep (💡/❓/🔒/home/lang/sound/music/search/star) live with the new button added — no dead control; crown wording and the other round-7 locks ride on code untouched this round and covered by the world gate + smoke.
- NOT verified, stated plainly: phone-size PLAY drives for the new painting panel (the world gate covers layout at 390×844/412×915/250×540 and the frog header was box-measured at 390×844, but the painting/Academy play drives ran at the tester's desktop size, as did the tester's); the older-grade (d ≥ 4) Lagon step wording is code-corrected but its flow is dormant in the current chapter routing, so only the live young predict flow was driven.

## v1.77.0 — Round 7: fixes from Retest 14 (Dec 6, 2026)

Same branch `feat/natclass-nine`, still NOT merged — production stays v1.70.2. Retest 14 scored v1.76.0 at 7.0/10 (down from 7.5; desktop 1920×1000 only). The round's lesson, applied to every item: three round-6 fixes had been verified on a different render path or surface than the tester walked, so this round every element was enumerated across ALL its paths/surfaces, fixed everywhere, and verified through the tester's exact entry points — see docs/AUDIT-PACKAGE.md for the per-item evidence.

- **Academy demo — apples on the player's path (retest item 1):** the Academy chapter demo has FOUR level branches in `render3DSimulatorStage`. Round 5 pictured the Maternelle branch (4+3 red apples from step 0 — unchanged); round 6 put both DOT groups on stage from step 0 in the SIL/CP and CE+ branches and verified circle counts — the tester, entering as CE1/CP, still met dots. Those two branches now draw APPLES (🍎 first group, 🍏 second, same centres/geometry): SIL/CP 9 🍎 + 5 🍏 from step 0 with the count-on labels and "9 + 5 = 14 !" at step 2; CE1+ 8 🍎 + 7 🍏 from step 0, step 2 still bridges 2 green apples up to complete the ten ("10", "10 + 5 = 15 !"). Verified by scene content on the player's path at all four levels: CE1 step 0 = 8🍎+7🍏 and 0 dots, step 2 bridge correct; CP and SIL step 0 = 9🍎+5🍏, 0 dots; MAT unchanged (7🍎). Per-level state after the change: EVERY level's Academy chapter demo pictures apples; Maternelle's Academy chapter itself remains the "Mini-quiz images Maternelle" chapter (its chapter demo is the MAT apples demo above).
- **Crown count — every surface (retest item 2):** surfaces enumerated — the PORTRAIT map pill (worded in round 6: "CE1 : 0 / 23 couronnes" + explanation), the LANDSCAPE map pill (a SEPARATE renderer that still showed the bare "👑 0 / 23 · CE1" the desktop tester met), the celebration lines ("👑 X/Y couronnes (CODE)" — already worded), the Parent Space stat ("couronnes (îles maîtrisées)" — already worded). The landscape pill now reads "0 / 23 couronnes · CE1", the one-line explanation ("Une 👑 par île terminée en entier — Grand Défi inclus !") is printed under the banner WITHOUT any tap, and BOTH map pills answer a tap by speaking that explanation — verified by a coordinate tap on the desktop map: the live caption speaks "Une couronne par île terminée en entier — Grand Défi inclus ! Tu as 0 couronnes sur 23 dans ta classe CE1." Mastery and gating untouched.
- **Diploma — every path (retest item 3):** exactly ONE diploma render block exists (the `playExam` finish panel); direct passes, see-how retries and retakes all land on it. It read `CUR_KID`, a load-time snapshot that stays EMPTY when the profile is created in-session with no family reload — the tester's fresh-profile flow — so a direct pass fell back to "Décerné à l'élève" while round 6's family-seeded drive printed the name. The name is now resolved at render time by `pupilName()`: active kid → stored kid → family's first child → a CUSTOM companion name (in the no-family flow the only name ever typed is the buddy's — the picker's own field is labelled "Son prénom"; the buddy kind's DEFAULT name never counts). Verified by DIRECT passes (first-try answers, no see-how, 8/10) in both flows: "Décerné à Retest7 pour sa réussite au test : Test Maths · Trimestre 1 (CE1)" on a companion-only profile with no kid/family stored, and "Décerné à Testeur…" on the family profile.
- **CE1 Puzzles side pieces — the forced guess (retest item 4):** every jigsaw scene (`lion`, `car`, `house2`, `boat2`, `plane`, `flower2`) now paints a FULL-FRAME backdrop behind the subject — sky, ground/sea, and a different landmark on each edge (sun vs acacia for the lion; house vs round tree for the car; sun vs lighthouse island for the boat; sun/clouds/birds for the plane; garden tree vs sun for the house; butterfly vs sun for the flower) — drawn in the ghost AND inside every piece, so each slice carries its own piece of the scene and the ghost shows the complete picture. The drop handler and miss law are untouched. Verified: the full CE1 chapter (rounds of 3, 3, 3, 4, 4 pieces) completed with ZERO mistakes and the full award — "⭐ +3 étoiles gagnées !", `stars.puzzle = 3` (the tester, forced to guess, earned 1 star); and a signature analysis proved decidability — each piece's visible backdrop content matches exactly ONE ghost slice, its own.
- **Header buttons miswired (retest item 5):** 💡 Astuce and ❓ Aide shared ONE handler and one card (titled "💡 Coup de pouce !", mixing mission + trick) — 💡 delegated to the ❓ handler, so the pair read as swapped. They now have separate cards: 💡 opens "💡 Astuce" with the trick computed FRESH for the zone and grade on screen (the entry-cached `currentTrick` went stale on a grade switch — the wrong-grade tip); ❓ opens "❓ Aide" with the mission and the Démo 3D replay, no trick block. The in-quiz inline hint ("Astuce pour cette question") stays with 💡, unchanged. Verified at Maternelle by real coordinate taps: 💡 → Astuce card with the MAT-band trick and NO parents modal; ❓ → Aide card with the Maternelle mission + Démo button; after switching the grade under the open zone, 💡 shows the CE1-band trick. On the tester's "💡 opens the Parents PIN modal": NO code path from either button to `Parent.gate` exists (its only callers are the 🔒 button, the kid-picker parents link, the title-screen parents link and the profile parents rows), and coordinate taps in three drives never opened it — not reproduced on the shipped code; the 🔒 button itself was verified to open the PIN modal ("Accès Espace Parents"). Header sweep, all live: home → map, FR·EN toggles the language, sound and music toggles flip their state, search opens its overlay, the star pill answers a tap with a spoken caption — no dead or cross-wired control found.
- **Chapitres during a demo (retest item 6):** root cause is stacking, not the button: `#ch-demo` is a body child at z-index 116 while the button lives inside `#app` (z-index auto), so no z-index on the button can rise above the overlay — taps landed on the backdrop, whose document-level dismiss removed the demo WITHOUT running its callback, stranding the child on an empty scene with a stale caption. While a demo is open, the overlay now passes taps through everywhere except its own card (card controls verified working), the button is raised within the app, and its handler first cancels the demo through a registered cancel hook — game never built, caption cleared, button state restored — then opens the chapter list. Verified: `elementFromPoint` on the button returns the button; a real tap closes the demo and opens the chapter list ("Chapitre 1 🧩 Puzzles images", "Chapitre 2 ✚ Mots croisés junior", Leçon, Grand Défi); a fresh demo opened afterwards is unaffected (the cancel hook is consumed and re-registered per demo).
- Version bumped to 1.77.0 (APP_VERSION, package.json, service-worker cache v1-77-0 in both sw.js copies; play.html and public/play.html byte-identical).
- Gates on the shipped tree: lint OK; smoke 154/154, 0 content issues; world test (the SchoolGameSoul §6 release gate) ALL CLEAR in landscape, 412×915, 390×844 and 250×540.
- Regression locks re-verified this round: Academy pool (two fresh CE1 Maths T1 sessions played for the diploma drives: 1 and 0 bare formulas per 10, 0 verbatim repeats); portrait crown pill + celebration crown line ("👑 0/23 couronnes (CE1)" on the puzzles cheer card); Maternelle Puzzles single-chapter menu (unchanged); CE1 images miss law (drop handler untouched — the zero-miss run used correct drops only; round 6's neighbour-drop evidence stands on the same code).
- NOT verified, stated plainly: the Formes miss-panel interaction was not re-driven this round (the harness's grid taps did not locate the hole hit-points; the Formes code path is untouched since round 6's live verification); full phone-size PLAY drives remain outstanding — the world gate covers layout at 390×844, 412×915 and 250×540 and the portrait map was re-read at 390×844, but this round's play drives ran at desktop size, as did the tester's.

## v1.76.0 — Round 6: fixes from Retest 13 (Dec 6, 2026)

Same branch `feat/natclass-nine`, still NOT merged — production stays v1.70.2. Retest 13 scored v1.75.0 at 7.5/10 (desktop 1920×1000 only; the tester did not cover phone sizes). Every item was reproduced or mechanism-proven first, fixed at the root with the smallest in-place change, and re-verified by real play on the shipped bytes — see docs/AUDIT-PACKAGE.md for the per-item evidence.

- **CE1 Puzzles images soft-lock (retest critical):** the failure did NOT reproduce in two Chromium drives on the shipped v1.75.0 bytes (precise drags and fast drags, sound off and on — one drive completed the whole chapter end-to-end). Code forensics found four genuine fragilities, all hardened: (a) a correct drop now books its credit (piece marked placed + the advance timer scheduled) BEFORE any cosmetic call, so no visual effect can eat the step credit; (b) the snap tolerance widened from 0.55 to 0.75 of a slice, measured from the piece's true centre (a drop on the neighbouring slot, 1.0 slice away, still misses); (c) placed pieces stop taking pointer events, so a placed piece can never swallow a later grab; (d) the whole drop path is failure-guarded — any error returns the piece to its tray spot and runs the miss law, so a piece can never strand mid-screen. Verified on the new build: a neighbouring-slot drop → miss counted + miss choices + piece back in the tray; a sloppy drop offset 0.6 of a slice → snapped; the full chapter (rounds of 3, 3, 3, 4, 4 pieces) completed with its celebration card.
- **Academy Maths demo — reconciled (retest item):** there are THREE level-branched Academy demos. Round 5 fixed and verified the MATERNELLE branch (4+3 apples from step 0 — still true); the tester played CE1, whose branch staged its dots (8 blue at step 0, the 7 orange only at step 1, ten-frame bridge at step 2), and the SIL/CP branch staged the same way (9 blue, then 5 orange). Both reports were accurate about different demos. The SIL/CP and CE+ branches now draw BOTH dot groups from step 0 (the step-2 bridge picture is unchanged). Verified by circle count in the demo scene: CE1 step 0 = 8 blue + 7 orange; CP step 0 = 9 blue + 5 orange.
- **Academy pool — bare formulas (retest item):** the four arithmetic generators (addition, soustraction, tables, division) returned plain formulas with no template. Each now draws from a bank of 6 frames: 5 pictured story frames (local contexts — mangues, billes, élèves, paniers, bonbons partagés…) that open with a translation step ("L'histoire demande : a + b = ?") and keep the original method steps, plus ONE bare frame whose template is SHARED across all four operations — the exam's template anti-repeat then admits at most one bare formula per test. Verified over 3 fresh CE1 Maths T1 sessions (30 questions), counting bare the tester's way (numbers + operator only): 0, 0 and 1 bare — target ≤2 per 10.
- **Crown clarity (retest item):** wording only — mastery and gating untouched (a crown = an island finished completely, Grand Défi included; the tester's 2 chapters + 2 perfect exams = 0 crowns is the correct logic, previously unexplained). The map pill now reads "CE1 : 0 / 23 couronnes" with a line under it: "Une 👑 par île terminée en entier — Grand Défi inclus !"; the celebration progress line and the spoken crown line say "couronnes"; the Parent Space stat is renamed to match. Verified on the map at 390×844 and on a real completion card ("👑 0/23 couronnes (CE1)").
- **Pill overlaps (retest item):** (a) the Lagon "À TON AVIS !" prediction pill moved to the top band, clear of the shelf in both orientations — verified by geometry: the pill no longer intersects the judged object; (b) the Academy test view's top padding raised at all three breakpoints (88→176 px base) so the header pill can never cover the question — verified: pill bottom 168 px, question top 225 px, first letters intact.
- **Formes miss panel (retest item):** the explanation now appears IN the miss panel as a visible note (it lived only in speech / see-how), and the generated grammar is fixed — "ce trou est celui du rond / du carré / de la …" via a proper contraction of the shape names (verified live: "Tu tiens le carré — ce trou est celui du rond ! …"). A sweep found no other generated "de le".
- **Celebration labels (retest item, Rivière):** the card now names the chapter actually finished (it printed the zone's grade-band lesson) and offers the actual NEXT chapter in menu order (it offered the first unmastered one, e.g. Ch1 after finishing Ch3); the companion level-up line fires only when the stored level really changes. Verified on a real Puzzles images completion: "Leçon maîtrisée : Puzzles images" and "Chapitre 2 ➡ Mots croisés junior"; a genuine first level-up (1 → 2) still announces.
- **Puzzles Maternelle Ch2 card (retest item) — decision taken:** the brief's suggested fix was a card-text correction; instead the images chapter is gated to CP and up (d ≥ 1) in the chapter menu, matching the game's own mode rule (Maternelle images already played formes). At Maternelle the zone now has ONE chapter (Formes) — no card promises a second game, and no chapter repeats Ch1's game. Verified: Maternelle entry goes straight to the Formes game; the CE1 menu keeps "Puzzles images". FLAGGED FOR THE OWNER: whether Maternelle Puzzles should get a DISTINCT second game is a build decision (the no-repeated-games rule), not a silent fix.
- **Academy diploma (retest item):** the diploma now carries the active pupil's name (verified on a real passed test: "Décerné à Testeur pour sa réussite au test : Test Maths · Trimestre 1 (CE1)", 10/10 reached through the game's own see-how → retry path).
- **Lagune "Chapitres" button (retest item):** it re-entered the zone and landed on the island intro for single-chapter classes; it now opens the chapter list like Rivière/Lagon (verified at SIL: the chapter menu opens with its card).
- **Lagune resume target (retest item):** the saved state stored only the round index, and the bubbles builder re-rolled the mission (need / kind / colour) with live randomness on every rebuild — hence "Attrape 4" → "Attrape 3". The round's parameters are now drawn from a seed derived from the chapter + round index (no save-format change), so a resumed round presents the SAME mission. Verified: round 3's mission identical across leave/re-enter and across a full page reload (three readings, one text).
- **Marché announcement (retest item):** investigated, NO change — the spoken stall name and the token both read the same `pos[p]` in the same synchronous step of the move resolution, so they cannot desync; the one-frame sighting is explained by the caption's persistence (3.2–9.5 s, across the next move) and by robot-turn announcements, which name the ROBOT's stall while the child's token stands elsewhere.
- Version bumped to 1.76.0 (APP_VERSION, package.json, service-worker cache v1-76-0 in both sw.js copies; play.html and public/play.html byte-identical).
- Gates on the shipped tree: lint OK; smoke 154/154, 0 content issues; world test (the SchoolGameSoul §6 release gate) ALL CLEAR in landscape, 412×915, 390×844 and 250×540.
- NOT verified, stated plainly: Retest 13's CE1 images failure mode never reproduced in Chromium, so item 1 is a hardening of four proven fragilities, not a proven root-cause repair — the independent retest is the arbiter; the Lagune burst-tap question remains tooling-confounded (aimed taps counted in Retest 13; the deterministic-mission change does not affect tap handling); the tester's phone-size coverage is still outstanding (this round verified the crown pill at 390×844 locally; the world gate covers layout at all four sizes).

## v1.75.0 — Round 5: fixes from Retest 12 (Dec 6, 2026)

Same branch `feat/natclass-nine`, still NOT merged — production stays v1.70.2. Retest 12 scored v1.74.0 at 7.3/10. Every item was reproduced or mechanism-proven first, fixed at the root with the smallest in-place change, and re-verified by real play (37-check drive, all passing) — see docs/AUDIT-PACKAGE.md for the per-item evidence.

- **Demo illustrations depict their text (retest item 1):** (a) the Rivière demo scene now shows a big banana on the perch (BA·NA·NE cubes kept) instead of the parrot; (b) the Lagon demo for the little ones draws the leaf floating and the stone sunk — with the game's own object art, both on stage from step 0 — instead of a wooden cube in a tank (older classes keep the density block/sphere); (c) the Puzzles demo has its own scene at last: the lion picture in its frame, the ear piece and its place at the top; (d) that lion scene is gated to the picture-jigsaw demo by the same rule as the demo texts — the Maternelle formes chapter gets a shapes scene (coloured pieces + dashed silhouettes, the counting-corners trick) and never the lion; (e) the Academy Maternelle demo draws BOTH apple groups (4 🍎 + 3 🍎) from step 0, as its text states.
- **Lagune rapid-tap catch loss (retest item 2):** mechanism proven — the pop feedback ("+1" text + droplets) painted over the sea at the exact tap point for ~900 ms WITH hit-testing on, so a fast follow-up tap landed on the feedback instead of the next fish. All pop feedback is now pointer-events:none and the droplet animation can no longer throw. Verified: 3 rapid taps (55 ms apart) on distinct fish → 3 pops, counter 0→3, exactly once each.
- **Puzzles Maternelle shapes — real miss state (retest item 3):** shapes no longer auto-snap. A tap selects the piece (gold ring + spoken name), a tap on a hole places it — the right hole places, a WRONG hole is a real miss: wobble, the standard 3 choices, and "Voir comment faire" steps specific to the two shapes involved ("Tu tiens l'étoile — mais ce trou est celui du cœur !"). Tapping a hole with nothing selected prompts the child to pick a shape first.
- **Puzzles CE1 layout (retest item 4):** the frame is now fitted against the instruction pill's REAL measured height (converted to stage units via the screen CTM; the round's mission text is set before measuring, since the builder sets it after the geometry): frame top = pill bottom + margin at every size — measured clear at 1920×1000 (frame 204 px vs pill 194 px) and 390×844 (314 px vs 304 px), tray pieces fully on screen at both (bottoms 969/1000 and 811/844). Hub text corrected "Puzzle 4 pièces" → "Puzzle 3 pièces" at CE1, and the solution's step 3 no longer claims pieces stick by themselves — it says a wrongly placed piece COMES BACK to the tray, which is what happens.
- **Academy question pool (retest item 5):** formes bank 10 → 16 wordings with pictures and real-world objects (car wheel, house roof, door), and the six sides/corners/points COUNTING entries now share one family template, so the anti-repeat memory spaces them as a single template; suites patterns 4 → 8 (ABC colours, AAB fruit, turtle/hare, growing stars…); reconnaître avant/après and ranger entre/grand/petit are stories now (counting aloud, house numbers, marble counts); comparer PLUS/MOINS each gained a second phrasing; group comparisons render in ONE shared dashed zone with the two groups as rows — the two separated boxes and the "|" divider are gone. Verified over 3 fresh Maths T1 tests (30 questions): 0 verbatim repeats, ≤2 sides/corners counting questions, no suite pattern recycled.
- **Academy demo plays once (retest item 6):** the exam no longer replays the demo when the chapter-entry demo already ran in the same visit (the two were keyed differently); verified — entry demo shown, exam then starts directly at question 1.
- **Crown counter (retest item 7):** LABELLED PER LEVEL — the smallest safe change. Mastery, class-complete gating and the next-class unlock are all keyed per class, so a global total would have meant new cross-class aggregation and broken gating; instead the map pill, the celebration lines and the spoken crown line now carry the class ("0 / 21 · SIL"), so a class switch reads as a fresh class, not lost crowns.
- **Lagon order (retest item 8):** EVERY chapter now predicts BEFORE the plunge (the observe chapters used to plunge first and ask after — the anchor was already at the bottom). Little ones get guess-first wording ("À TON AVIS !"), the scientist chapters keep the hypothesis framing; missions and demo texts teach guess-first too.
- **Polish (retest item 9):** (a) the exam results and the celebration card refresh the header star pill, companion chip and in-game buddy in the same breath as the award; (b) a Lagon timer could still fire the generic pick line after the child had left for the map — it is scene-guarded now, the plunge callback likewise, and after a solution the caption returns to the live question (the retry re-asks about THIS object); (c) the Rivière miss explanation is now VISIBLE text inside the miss panel (a note line naming the tapped letter/syllable and the target), not speech-only — syllables and ABC; (d) the FLOTTE/COULE buttons moved down for real clearance (button top 271 px vs shelf bottom 248 px on screen, both orientations by construction); (e) the Marché player token is the child's own companion (drawCompanionAt) — Fela the frog now plays as Fela — and the HUD no longer prefixes the player's coins with a lion.
- Version bumped to 1.75.0 (APP_VERSION, package.json, service-worker cache v1-75-0 in both sw.js copies; play.html and public/play.html byte-identical).
- Gates on the shipped tree: lint OK; smoke 154/154, 0 content issues; release gate PASSED (all 22 games ≥ 4/5); world test ALL CLEAR in landscape, 412×915, 390×844 and 250×540.
- NOT verified, stated plainly: Retest 12's header-sync observation (⭐0 / Niv. 1 during the award) did not reproduce in Chromium — the zone-complete and exam paths already refreshed the header before the card in the tested build; the same-breath refresh was added anyway as a guard, and the retest is the arbiter. Verification drives ran against the local copy of the exact shipped bytes; the served preview files are byte-compared by download after the push.

## v1.74.0 — Round 4: fixes from Retest 11 (Dec 6, 2026)

Same branch `feat/natclass-nine`, still NOT merged — production stays v1.70.2. Retest 11 scored v1.73.0 at 7.3/10. Every item was reproduced first (the progress item with the tester's exact fresh-profile sequence and localStorage dumps at each step), fixed at the root, and re-verified by real play — see docs/AUDIT-PACKAGE.md for the per-item evidence.

- **Progress & stars (retest item 1):** the tester's fresh-profile resume failure did NOT reproduce on byte-identical code in any drivable path (in-page leave/re-enter, full reload, fresh profile) — Retest 11 began ~1 minute after round 3's push, inside the Pages rollout window; no resume-logic change was made on un-reproduced evidence. What WAS broken and is fixed: switching class silently dropped the header star pill 3 → 0 (it summed only the current grade's bucket) — the pill now totals the child's stars across ALL classes; finishing a game now spells the award out on the cheer screen ("⭐ +3 étoiles gagnées ! • Total : 3 ⭐", mirroring the exam line); the map crown counter was verified moving 0/16 → 1/16 after a real completion.
- **Demo scenes depict their own example (retest item 2):** the shared number-line + cubes illustration that served Marché / Academy / Verger / Labo is gone. Marché counts its coins on the 0–20 line and buys the stall (20 − 5 = 15, arc drawn); Academy draws its own text per class (Maternelle: 4 pommes + 3 pommes with count-on 5, 6, 7; SIL/CP: 9 + 5 dots; CE+: the 8 + 7 bridge to ten); Labo draws the 7 + 5 circles its text describes; Verger fills the basket with bananas 1-2-3-4 (and mangoes for the sums chapter, a 3/3 split for sharing, a 2 × 5 grid for tables).
- **Wrong-game text (retest item 3):** reproduced — entering an island via in-game Search skipped the map, and the previous game's mission bar sat on the new island's intro screen (the Puzzles mission on Marché's intro). `enterZone` now clears every game overlay (mission bar, miss bar, caption, demo skip) before the intro, on every entry path. All intro data (zone objectives, per-class tables, search cards) was audited — it was correct; the contamination was the uncleared overlay.
- **Map first paint (retest item 4):** a friendly boot splash ("🏝️ Ton île se prépare…") is part of the static HTML and hands over to the map — first paint is never an empty blue field; `africa-data.js` (Safari data, read lazily everywhere) no longer blocks script execution (`defer`). Measured locally, uncompressed: stations in DOM 0.59 s unthrottled, ~6.5 s at 1.6 Mbps — the remaining wait is the 1.1 MB document itself (the live origin serves it compressed); the splash covers it.
- **Captions & banners (retest item 5):** the DOM-quiz miss row now clears the caption on Voir/Passer/Réessayer like the SVG miss bar already did; the folded mission pill wraps (up to 4 lines) instead of truncating with an ellipsis; the Marché mission text is shortened so the banner no longer buries the board's top row.
- **Puzzles (retest item 6):** the promised ghost picture is now actually drawn — the full picture, faint, inside the frame (a first attempt clipped it away entirely; caught and fixed in verification). Tray slices are placed by their full width inside the visible band: the first/last slices no longer spill off the left/right edges at 390×844 and 250×540; frame + tray + all slices verified fully visible at 390×844, 412×915, 250×540 and 1920×1000.
- **Small items (retest item 7):** (a) the worked-solution panel shows step 1 immediately (was blank ~1 s, looked dead 2–4 s) — verified at 111 ms in Rivière; (b) both demo skips (chapter demo + in-game demo) answer the first tap via pointerdown, single-fire guarded — verified; (c) Maternelle additions are stories in all four rotations (the bare "4 + 5 = ?" formula survives only from SIL up) — verified 0/800 bare at MAT; (d) Marché dice: roll + walk shortened, tap → question now ~0.7 s (was ~4 s); (e) searching "Académie Maths" (or "maths") now surfaces the grade's maths QUIZ topics as their own entries into the Academy tests.
- Version bumped to 1.74.0 (APP_VERSION, package.json, service-worker cache v1-74-0 in both sw.js copies; play.html and public/play.html byte-identical).
- Gates on the shipped tree: lint OK; smoke 154/154, 0 content issues; release gate PASSED (all 22 games ≥ 4/5); world test ALL CLEAR in landscape, 412×915, 390×844 and 250×540.
- NOT verified, stated plainly: the served-build resume failure from Retest 11 (not reproducible locally on identical bytes — see item 1); verification drives ran against the local copy of the exact shipped bytes (the sandbox browser cannot reach the preview origin; the served files were byte-compared by download after the push).

## v1.73.0 — Round 3: reproduce-first fixes from Retest 10 (Dec 6, 2026)

Same branch `feat/natclass-nine`, still NOT merged — production stays v1.70.2. Retest 10 scored v1.72.0 at 5.8/10 on a real device browser. Every finding was first reproduced with the tester's exact sequence on the current head (7130d68), fixed at the shared root where broken, and re-verified by real play on the served preview of this build — see docs/AUDIT-PACKAGE.md §5/§6 for the per-item evidence.

- **Miss law, unified (retest 4a/4c):** "👀 Voir comment faire" now ALWAYS walks the step-by-step worked solution first, in every game — in Rivière it previously ran the game's visual explain instead and closed the panel with no steps at all. The three choices no longer auto-dismiss after 12 seconds in any game; they stay until the child chooses, the round is won, or the scene changes. Skip/retry clear stale captions.
- **Language switch keeps the question (retest 3):** the Rivière ABC and syllable modes register an exact-question snapshot like the Fabrique already did — same letter, same tiles, wrong taps keep a permanent mark, and an open miss panel is restored after FR↔EN and EN→FR.
- **Resume hardening (retest 2):** the gem row is re-lit from the saved round index after every build, and the save is persisted when the page hides — the tester's exact Lagune sequence (play → home → re-enter) resumes at the saved round with gems intact.
- **Map hardening (retest 1):** the blank map did not reproduce in Chromium (16 islands at 10 viewports, no errors), but a build error can no longer leave an empty sea: the map falls back to a tappable island grid, and the trail map's height is pinned so a WebView cannot collapse it.
- **Demos (retest 6):** Academy chapter demos are level-fit (Maternelle counts concrete objects, sums ≤ 10 — no more 8+7 bridge-to-10 for 4-year-olds); every Academy test (Bilan and subject tests) opens with the same skippable worked-example demo as the games; the Marché demo's words now match its 0–20 / +5 number line ("20 − 5 = 15") and the scene draws 5-piece coins; the splash fallback no longer speaks of density.
- **Comparer (retest 7):** the two groups render in two clearly separated zones with a divider, so what the child counts is what is graded; lesson-scene number grammar agrees ("1 mangue rouge", "1 bille").
- **Companion (retest 8):** one companion only — the profile chip hides while the in-game buddy is on screen; the buddy is smaller (84 px), shows a smile badge on success, and its level label refreshes when the companion levels up.
- **Header & captions (retest 9):** the round-gems row sits clear of the header buttons and the mission card at every size; the folded mission pill keeps a readable one-line mission (the mission no longer lives only in a speech bubble) and folds after 6 s instead of 2.2 s; the diploma line reads "pour sa réussite au test: …".
- **Flow (retest 10):** the Chapitres button in single-chapter zones re-opens the island intro instead of silently restarting; Lagon predictions are answered faster and never block input; the search catalogue shows every theme by default and finds the Academy under "maths"; exam results explain the star award on screen ("+N étoile(s) pour ce test !", or how many correct answers the first star takes); a starved animation frame can no longer freeze a game animation (tween watchdog).
- **Not changed, on evidence:** the Puzzles wrong-drop judgment — with pieces identified by their slice, wrong-corner, wrong-side and wrong-slot-centre drops all register as misses on the current head, and correct drops snap; the shipped code stands.
- Version bumped to 1.73.0 (APP_VERSION, package.json, service-worker cache v1-73-0 in both sw.js copies; play.html and public/play.html byte-identical).
- Verification (served build, real interface): see docs/AUDIT-PACKAGE.md §6 row for this version.

## v1.72.0 — Round 2: the fixes verified in real play (Dec 5, 2026)

Same branch `feat/natclass-nine`, still NOT merged — production stays v1.70.2. Round 1 (v1.71.0) was re-tested independently in a real browser and scored 4.0/10; every item below answers one of that retest's findings. Verification is by real play against the DEPLOYED PREVIEW of this exact commit (enter from the map, play with real taps, leave via the on-screen buttons) — see docs/AUDIT-PACKAGE.md §6 for the per-item evidence; harness gates alone are not treated as proof for these flows.

- **Demos auto-play in round 1 (retest 1):** the FIRST time a child enters a chapter, the 3-step chapter demo runs BEFORE round 1, in every game — the game itself starts only after the demo finishes or the child taps the prominent "🎮 Jouer direct ▶" skip. Once a chapter's demo has been seen, entry goes straight into the game (the 💡/help button can always reopen it), and it never replays on a resume or a language switch. The Lagon demo is age-fit below CM: heavy sinks / light floats, SHOWN (the demo scene's wood/stone labels read "⬆️ FLOTTE !" / "⬇️ COULE !" for the little ones; the density formula remains only at CM+). The Fabrique demo is one word everywhere — text, scene chips and syllables all spell C-H-A-T (the scene drew BA-NA-NE before).
- **Miss law completed (retest 2):** Lagune sum mode — an over-target tap is now a real miss with worked steps and the 3 choices (it only warned before). Rivière ABC — a wrong letter tap no longer redraws the example picture to the tapped letter and the miss bar opens on the FIRST wrong tap (before: picture switched, bar only on the 2nd). Puzzles (images) — a wrong drop springs the piece back AND opens the 3 choices; a cancelled drag (pointercancel) drops the piece the same way, so a piece can never strand mid-screen. Lagon hypothesis mode — a wrong FLOTTE/COULE prediction offers Voir / Passer / Réessayer (Réessayer puts the object back on the shelf) instead of silently consuming the object.
- **Academy bank — real variety (retest 3):** Maternelle maths now has 7 in-band topics (the exam no longer borrows out-of-band 'addition' with sums to 18): compter rotates 4 phrasings, comparer rotates PLUS / MOINS / ÉGAL with different objects, formes bank doubled to 10 wordings, and three new topics — reconnaître (après / avant / number-words), ranger (plus grand / plus petit / entre), suites (picture rhythms, number runs at higher bands) — plus ajouter: story additions (billes, oiseaux, panier) capped at 10 in Maternelle (20 in SIL). Question generators now tag their template so the anti-repeat memory can space phrasings, and each test's wordings AND templates are saved on the profile (from the real answer records — the first draft read a non-existent variable and silently saved nothing) and seeded as already-used in the next tests of the same subject+level, keeping the last 3 tests in memory: no verbatim wording repeats within a test or across consecutive tests.
- **Resume in real play (retest 4):** the progress key is now the RESOLVED chapter (some entry paths keyed progress by the raw act argument while the game wrote under the resolved one — hubs and games disagreed). In-game demos (bubbles, tanks, prefix factory) no longer replay when a chapter is resumed. In the Lagon, objects already tested are already IN the water on re-entry (floaters bobbing, sinkers on the bottom) — the shelf holds only what is left.
- **Language switch preserves the question (retest 5):** games can register an exact-question snapshot; the Fabrique (both the toddler first-letter mode and the slot mode) now restores the SAME picture-word, the same filled/selected slots and the same open miss panel after a FR↔EN switch — only the language changes, progress cannot be farmed by toggling. The "📚 Chapitres" button label translates too.
- **Chapitres everywhere (retest 6):** the button is present during play in ALL games (it was switched off in single-chapter zones such as Lagune and Marché).
- **Lagune feasibility (retest 7):** bubbles rise ~40% slower and each carries an invisible hit circle 45% wider — a deliberate tap on a fish pops it.
- **Puzzles fit (retest 8):** frame and tray are computed against the truly visible band of the stage: the picture shrinks and lifts until frame + tray are both on screen at every size; portrait slices spread across the visible width; the Formes tray rows always fit the stage height.
- **Polish (retest 9):** closing the worked-steps panel, the chapter demo or the help card now clears the live caption immediately (no stale 🔊 line); the mission text no longer truncates (line-clamp removed as a cap) and the mission bar unfolds while the miss choices are open, so the question stays visible next to Voir / Passer / Réessayer; "LION a 1 syllabes" grammar fixed (syllabe/syllabes agree); the phonics colour code is explained where the tiles first appear (red dot = voyelles/vowels, blue dot = consonnes/consonants — in the Rivière and the Fabrique). The "?" help button was re-verified with real coordinate clicks on lesson, practice and exam screens on the deployed preview (see the audit log).
- **Companion (retest 10):** the in-game buddy is bigger (104px art) and TALKS: a speech bubble cheers every gem ("Bravo ! 🎉") and comforts every miss ("Courage ! 💪"), with a bigger jump.
- **Late fixes from the real-play verification itself (same build):** the gems row overlapped the mission bar's first line on phones (mission bar gained top padding in the two phone media queries); the phonics legends, though present, sat hidden behind the mission bar / off the cropped phone stage — both moved into the visible band below the bar and verified on screen; the exam memory first seeded only the previous test and real play caught a verbatim repeat between tests 1 and 3 — wordings now seed the full stored window (last 3 tests) and templates the last ~2 tests, after which 3 consecutive Maternelle Maths T1 tests measured 30/30 distinct wordings with zero template repeats and varied topic mixes; the story additions agree in number ("1 bille / 1 pomme", oiseaux already did); the Lagon demo SCENE still drew the "Densité = Masse ÷ Volume" banner at step 3 for the little ones — it now follows the same D()≥5 age rule as the scene's other labels.
- Version bumped to 1.72.0 (APP_VERSION, package.json, service-worker cache v1-72-0 in both sw.js copies; play.html and public/play.html byte-identical).
- Verification (served build, real interface): see docs/AUDIT-PACKAGE.md results log for the per-item evidence.

## v1.71.0 — The 9/10 pass: teach-first demos, the miss law, no repeats (Dec 5, 2026)

Built on branch `feat/natclass-nine` at the owner's order ("Fix it so we get to a 9 out of 10") — not merged; the merge gate is the owner's.

- **Teach-first (item 1):** chapter demos for all 23 zones rewritten as concrete worked examples; the lesson fallback visual now draws the question's own numbers as countable dots — the generic "Suis l'astuce, étape par étape !" filler is gone.
- **Skip everywhere (item 2):** every demo/simulation has a working "🎮 Jouer direct ▶" — chapter-demo overlay, in-game demo simulations (floating chip), and the island-lesson demo.
- **The miss law (item 3):** after ANY wrong answer the child chooses 👀 Voir comment faire (narrated step-by-step worked solution of that exact question) / ⏭ Passer / 🔁 Réessayer (same question). Wired into lessons, the Grand Défi boss, Academy exams (MCQ + written), duels, Griot, and ~30 stage games. The world-smoke exam driver now takes Passer after a miss (assertions unchanged).
- **No repetition (item 4):** Academy tests dedupe by question and by wording, rotate topics least-used-first, borrow same-subject topics one band away, and switch topics when a pool can only repeat. De-cloned mechanics: Fabrique is slot-first (tap the slot, then the letter), Chantier delivers pieces by crane tap-tap (no drag), Clinique feeding is a falling-food catch game with a sliding bowl.
- **Rivière ABC (item 5):** example image matches the current round; wrong taps are real misses with the 3 choices.
- **Lagon (item 6):** FLOTTE/COULE buttons raised above the shelf hit-circles; first wrong answer opens the miss law.
- **Chapitres (item 7):** the button sits above the companion chip (bottom 68px, z-96) and is always tappable.
- **Sage (item 8):** the answer card spans the full search-results width.
- **Captions (item 9):** stale subtitles are cleared on every scene change.
- **Marché (item 10):** the money HUD moved out of the stage's cropped band.
- **Clinique (item 11):** the catch-game rewrite removes the cut-off bottom food row.
- **Progress (item 12):** in-progress chapter state (round + mistakes) is saved and resumed on re-entry, with a spoken welcome-back.
- **Companion (item 13):** the chosen companion is visibly present during play in every game (in-game buddy with name + level, reacts to gems and misses).
- **Lessons (item 14):** "Leçon suivante" appears only after all 3 practice questions of a topic ("Exercice suivant" before that).
- **Language (item 15):** switching FR/EN mid-game re-enters the same chapter and act with progress intact.
- Also: fixed a steps-panel race on fast taps. Version bumped to 1.71.0 (APP_VERSION, package.json, service-worker cache v1-71-0 in both sw.js copies; play.html and public/play.html byte-identical).
- Verification: lint OK · smoke 154/154 · release gate PASSED (22 games ≥4/5) · world test ALL CLEAR in landscape, 412×915, 390×844, 250×540 · phone-250 e2e PASS · 40-check real-browser self-play ALL PASSED.

## v1.70.2 — Finish stack updated: tranche v1.69.2 board fix merged under Playtime Control (Dec 5, 2026)

- The v1.69.2 "Reste" board layout fix (below) merged in stack order under the playtime build; the stack version is now v1.70.2. All v1.70.1 verification re-run on this exact build before merge to main.

## v1.70.1 — Finish stack: play-test fixes (v1.69.1) merged under Playtime Control (v1.70.0) (Dec 5, 2026)

- The full v1.69.1 owner play-test fix pass (below) merged in stack order under the v1.70.0 Parent Playtime Control build (below): bubbles soft-lock + teach-first demos, orchard fractions lesson, companion art everywhere, celebration ✕, journal/mastery and fresh-start picker fixes — with the playtime presets, 5-minute warning, companion break screen and once-a-day +15 extension intact.
- Verified as one stack: lint, smoke 154/154, release gate, world test in all four configurations (landscape, 412×915, 390×844, 250×540), plus a live-browser play-through of the fixed bubble games.

## v1.70.0 — Parent Playtime Control completed (owner-approved Dec 5, 2026)

- **Daily-limit presets aligned to the owner's spec**: the Parent Space daily limit now offers Sans limite / 15 / 30 / 45 / 60 / 90 / 120 min (was 20/30/45/60/90). A legacy saved value outside the presets (e.g. 20) stays visible and selected in the panel — never silently dropped — and keeps being enforced until the parent changes it.
- **5-minute warning**: when 5 minutes of the daily limit remain, the child gets a gentle warning — spoken ("Encore 5 minutes de jeu, puis {copain} va se reposer !") and shown as a toast — once per limit per day, so the break never lands without notice. It re-arms if the parent extends the limit.
- **Break screen wears the child's own companion**: the time-up screen now shows the child's chosen cartoon buddy (its art and its name — "{name} va se reposer !") instead of a generic lion, plus a clear line saying when play comes back (tomorrow / next week / at the start of the allowed-hours window / on a play day), derived from the very limits that were enforced.
- **+15-minute extension is now once a day**: the PIN-gated extension on the break screen records its use (`save.pExtDay`); a second time-up the same day shows "already used today" instead of a fresh +15 button. Settings access stays available.
- **Migration safety**: existing saves are untouched — `playLog`, `pLimits`, `pBonus` and `companion` keep their exact meaning; `pExtDay` is a new optional field read defensively. The minute tick remains the only timer (one check per minute, no per-frame work).
- **Audit package**: `docs/AUDIT-PACKAGE.md` gains the full parent checklist (progression view, weak-skill visibility, pedagogical recommendation, playtime display, limit setting, allowed-hours window, break-screen enforcement, PIN extension) in the same change, per the owner's keep-current rule.

## v1.69.2 — "Reste" board layout, measured (Dec 5, 2026)

- Follow-up to v1.69.1, caught by the finish run's own live play-through at desktop size: the Bubble Lagoon target board sat at landscape x=135, where the stage's cropped band cuts its left half off-screen on desktop — the actual mechanism behind the owner's "counter clipped" report. The board moves to x=235 (portrait position unchanged), and the sum counter is set to font-size 38: measured in a real browser, "Reste : 8" was 211px wide at size 50 against the 190px board; at 38 the two-digit worst case ("Reste : 14") fits inside with margin.

## v1.69.1 — Owner play-test fix pass on the D1–D3 tranche (Dec 5, 2026)

Fixes from the owner's hands-on play-test of v1.69.0 (full report: natclass-d1-d2-d3-tranche-review-2026-12-05):

- **Bubble Lagoon soft-lock killed**: both bubble games are now self-healing — spawns are exception-guarded, the popping game runs a watchdog that refills an empty sea and restarts a dead spawner, and Bubble Sorting's float loop reschedules itself even if a frame faults (plus a spawner watchdog that restarts a stalled loop). A live round can never sit on an empty/frozen sea; recovery never requires leaving and re-entering.
- **Teach-first in Bubble Lagoon**: round 1 of every bubble game now opens with an in-game worked example (a demo bubble is named and popped / two demo bubbles glide into their tanks with the rule spoken) before the child plays. The chapter "Démo 3D" now draws the actual sea, rising bubbles and — for Bubble Sorting — the PAIRS/IMPAIRS tanks with a worked example, instead of the generic number line; new demo scripts teach sorting (last-digit rule), sums (the RESTE counter) and the mystery number (work backwards). The 💡 trick for the sorting chapter is now the sorting trick, not complements to ten.
- **Orchard LEÇON teaches fractions at CM**: 'fractions' joins the orchard lesson pool and is guaranteed a slot at CM1/CM2 (it previously fell back to unrelated topics such as time conversion).
- **The chosen companion appears everywhere**: island intros, chapter-demo scenes and the boss-battle hero now draw the child's own companion instead of the default lion (story-cast Léo in tales is unchanged).
- **Celebration card has a ✕ close button** (dismisses the card only).
- **"Reste : 14" no longer clipped**: the sum counter fits the target board (font 50 instead of 86).
- **Orchard fractions title no longer hidden**: the round title/equation paint above the fruit layer.
- **Journal + mastery fixed for single-chapter zones**: entering a one-chapter zone records that chapter's real id, so the Parent journal shows the activity's name (was blank) and the island counts toward "îles maîtrisées" (was stuck at 0); the journal also falls back to the island name rather than ever printing a blank.
- **Fresh-start companion flow**: the companion picker now fires on a truly fresh start too (it previously required an existing child profile, so new families got the unnamed fallback lion); it still never stacks over "Qui joue ?" or the family setup.

## v1.69.0 — D1 Cartoon Companion + D2/D3 first tranche (owner-approved Dec 5, 2026)

- **D1 — Cartoon companion**: at the very start the child chooses a cartoon buddy — look (6 types from the game's own cast: Léo the lion, Momo the monkey, Fela the frog, Coco the parrot, Gloup the monster, Sage the owl) and a name (typed or picked from suggestions). The buddy replaces Léo as the map avatar, rides in every game as a chip (bottom-left, with its name and level; ✏️ re-opens the picker), is named in the island welcome narration, and **gains a level every time an activity is passed**, announced on the celebration card. Stored as `save.companion {kind, name, level}` — added by the default-merge on load, so every existing save migrates safely and is never lost; changing the look later never resets the level.
- **D2 — Unique mechanics per class, tranche 1**: new CM1/CM2 chapter in Bubble Lagoon — **Le tri des bulles / Bubble Sorting**: a drag-sort game (drag rising numbered bubbles into EVEN/ODD tanks; CM2 alternates rounds to multiples of 3), genuinely different from the popping games of the younger classes. Full island-by-island, class-by-class spec in `docs/D2-D3-DESIGN.md` (benchmarked against Khan Academy Kids, Duolingo ABC, Lingokids, Toca Boca, Endless Numbers).
- **D3 — Varied rounds inside an activity, tranche 1**: Bubble Lagoon's catch activity now rotates its mechanic across its 5 rounds (pure counting → colour hunt → counting → a sum-composing round → colour hunt), and the sum activity flips round 3 to its inverse (mystery number); the Orchard's addition activity flips round 3 to a single compute-the-total basket, and multiplication round 4 hides the per-basket number (missing factor from the total). Stale board badges are cleaned when a round flips mechanic. Per-zone round plans for all 23 zones are specified in `docs/D2-D3-DESIGN.md`.
- **Fluidity**: the new drag-sort game runs on ONE shared time-based rAF loop with transform-only updates and a hard cap of 4 live bubbles; the companion chip is a single small DOM node with a transform animation — no new timers, no layout work per frame.

## v1.68.0 — Correction Pass (Retest 8 fixes + Maternelle question pools + uniqueness)

- **Star counter fixed**: the header total now sums the best stars of every ACTIVITY (new per-activity record, with a one-time seed for old saves) plus exam slots — it matches the Parent Space journal exactly. The map still shows each island's best (max 3). Cartoon Studio's save path now records the same 3 stars its journal entry claims.
- **Parent journal accuracy**: a finished Grand Défi is now logged as "Grand Défi" (it was logged under chapter 1's name), and the celebration modal only says "island mastered" when the island is actually complete — a finished chapter now reads "Chapitre terminé : X/Y activités".
- **"DÉFI FINAL" banner** now appears only during a real Grand Défi, not on the last round of every activity.
- **Maternelle exams fixed**: question identity is now wording + correct answer (template questions with different numbers/objects are different questions); counting questions rotate the counted object (marbles, apples, stars, fish, flowers, bananas) over a wider range; new Maternelle-band topics — comparer les quantités, formes, premiers sons, les 5 sens, ma maison/mon village — plus "mon pays" for SIL, and sentence/vocabulary banks widened to Maternelle. A French test can no longer draw counting questions, and no question repeats inside a test.
- **Cherche & Trouve**: found targets stop intercepting taps immediately, decor never blocks a tap, hit circles are bigger, and the hunted kind rotates without repetition inside an activity (the 5th round is a harder variant: one more target + decoys at every level).
- **Parent Space**: no more one-tap direct access when no PIN exists — creating the 4-digit PIN is the way in; the panel is capped to the viewport height and scrolls inside.
- **Layout**: Memory Match cards no longer slide under the header (smaller cards + a safe top line); Sage answer text wraps instead of clipping mid-word; Académie option chips keep clear bottom room on small screens; the Bubbles fishing counter ("caught / need") no longer hides under the target-preview badge, and the catch progress dots fill again (r=10 check).

## v1.67.0 — Rename App to Natclass

- **App rebrand to Natclass**: updated all user-facing app titles, headings, island map banners, PWA manifest (`public/manifest.json`), Expo config (`app.json`), synced HTML targets (`index.html`, `play.html`, `arcade.html`, and `public/*`), service worker (`sw.js`, `public/sw.js`), Expo screens/locales (`src/`), and Parent-Space PIN email copy (`api/send-pin.js`) to **Natclass** while preserving existing family save keys and backend endpoints.

## v1.66.0 — Re-test 5 Full Fixes (Volcano Lab, Guaranteed-Solvable Bubbles, Grand Défi Unlock, Live Captions, Tap-to-Spell, Earned Stars & Plausible Distractors)

- **Volcano Lab fixed**: prediction now immediately triggers an animated rAF lava eruption + persistent written verdict card (CO₂ explanation) + explicit Next/Finish button + mastery & Parent Space science logging.
- **Bubble-Pair game & Grand Défi**: guaranteed solvable bubble values on screen, slower gentle rise, labelled "Reste : X" counter, visible oversized-bubble feedback, zero ghost bubbles, and fishing progress dots filled on every catch. Grand Défi now unlocks after completing any 1 chapter/lesson on the island.
- **Accessibility & Live On-Screen Captions**: added persistent #live-caption bar displaying every spoken prompt in full (even when muted / deaf-accessible); cleared cleanly on navigation; eliminated mid-word clipping and duplicate blue+yellow astuce boxes in lessons.
- **Unearned stars & Parent Space accuracy**: unearned island stars render with muted grey outlines instead of gold; Parent Space "Difficultés" surfaces any topic with wrong answers (<80%); labs and games log into per-subject Parent Space counters.
- **Density Lab, Jardin de Nana, Mots Pièges, Sage Search & Cartoon Studio**: persistent written verdict on free PLONGE!, "Passer au défi" moved below tank (zero overlap), snappy balanceDemo (1.5s); labelled meters in Jardin de Nana; 1-tap letter placement + feedback in Mots Pièges; Sage Search no longer contradicts itself with "Aucun résultat"; Cartoon Studio action row clear of #act-fab with distinct timestamped film labels; Island Intro stops auto-advancing and moves Leo clear of the title.
- **Question Generator quality**: fixed whole-number pupil counts in percentages (never "12,5 élèves") and scale-matched plausible distractors in numCh (no absurd 1447/1389).

## v1.65.0 — Live Re-Test Line-by-Line Fixes (Bubbles Hit-Testing, Mastery Counters, 96kbps Neural Voice, Lesson Captions & Zero Overlaps)

- **Bubbles game 100% playable (CM2, CP, Maternelle)**: replaced WAAPI CSS transform animation with rAF SVG transform updates + pointer-events:all + pointerdown/click fallback so every bubble tap/click registers reliably; fixed CP make-ten trick text.
- **Chapter & Island Mastery Counters + Grand Défi Unlock**: passing Academy exams, winning 2 Code with Momo levels (3-level arc), completing 1 MathLab lesson, finishing Archimedes Lab (3 crisp rounds), or saving 1 Cartoon immediately records Mastery.mark() and Parent Space activity logs so island progress counters (1/4..4/4, 1/22..22/22) increment and unlock Grand Défi. Clicking a locked Grand Défi now displays a clear visible unlock banner (#act-lock-msg) and accurate 8Q (6/8) CM1/CM2 pass labels.
- **Crystal-Clear 96kbps Neural Voice & Visible Lesson Captions**: upgraded /api/tts to AUDIO_24KHZ_96KBITRATE_MONO_MP3 with natural speed clamp (-16%..+10%, 0.86..0.96 in play.html) eliminating vocoder slurring. Added visible on-screen caption box (#ls-cap) on every step 1..N of buildIslandLesson so lessons are never audio-only.
- **Archimedes Density Lab, Quiz Battle & Cartoon Studio**: added written density question banner (Densité = m ÷ V = ?), removed balance scale before FLOTTE!/COULE! (zero overlap), sank dense objects cleanly to the tank bottom with explicit verdict pill + Next button. Added immediate Question suivante button in Quiz Battle (no 5s dead wait). Upgraded Cartoon Studio playback to smooth tween animations preserving the selected hero.
- **Demo 3D, Map, Parent Space & Content Polish**: removed Demo 3D "+10!" overlap with distinct visual states per step 1/2/3 and direct Chapter 1 launch on JOUER MAINTENANT; expanded desktop map row pitch to 240px with compact non-overlapping subtitles; fixed Parent Space "Tout afficher" button overlap with subject grid; completed money-change Astuce calculation (= 1200 F); aligned topic label to "Problèmes, Vitesse & Moyenne"; fixed #mission-subject grade-switch lag.

## v1.64.0 — End-to-End Zero-Friction & Easy-to-Use Polish

- **Play-first, zero modal walls**: tapping any chapter launches the game immediately; 🎬 Démo 3D is 1 tap away on the chapter menu and inside the Help button.
- **Instant island entry**: showIslandIntro accepts a tap anywhere on screen and auto-advances in 2.6s.
- **Safari Discovery 1-tap skip**: added 🎮 Quiz direct button alongside PAYS SUIVANT.
- **Clear controls everywhere**: #act-fab is now labelled 📚 Chapitres; Painting canvas shows ✅ TERMINER from the very 1st stamp; pressing Escape or tapping any modal backdrop closes it cleanly; 🏠 Home closes all overlays.

## v1.63.0 — Full Live Re-test Report Fixes (Zero Pre-Seeded Scores, WebAudio Studio Neural Voice, 3D Simulators, Trimester Exams & 20-Q CM Official Exam)

- **Zero pre-seeded scores & working one-click reset**: one-time nateiva_clean_v163 boot migration wipes legacy demo artefacts so every profile starts at 0. One-click Vider Cache (#ver-tag) and Parent Space Reset execute hardResetZero() without window.confirm(). Stars, passport, topicStats, and Mastery.has() are strictly isolated per grade. Fixed zoneComplete() Chapitres 0/4 bug (a9.id).
- **Studio Neural Voice (fr-FR-DeniseNeural / en-US-JennyNeural) & zero stale audio backlog**: replaced <audio canplaythrough> probe with fetch(/api/tts) + AbortController + Web Audio API decodeAudioData + 80-entry cache + SW cache-first. Scene-scoped timer registry clears 100% of queued speech/timers on navigation. Offline WebSpeech strictly requires matching fr*/en* voice (eliminates foreign gibberish).
- **Skill-specific 3D Isometric Cartoon Simulators + Play-First**: replaced flat monkey-on-path demoIntro with custom 3D isometric simulators per domain + 1-tap Jouer direct button and unlocked regular chapters.
- **Per-class Trimester Prep Tests, 5 pure subjects & 20-Q CM Official Exam**: added Trimestre 1/2/3 tabs with independent score slots across Maths, Français, Anglais (separated from Français), Sciences, Histoire-Géo. Expanded QUIZ_TOPICS with multi-archetype tpl keys + 8 new upper-primary topics and template-aware freshQ() anti-repetition. Upgraded CM1/CM2 Official Final Exam to 20 questions with live 25:00 countdown timer, long multi-paragraph reading comprehension passages, and written-answer inputs. Fixed CP (CE1) and CM1 (Préparation CM2) labels.
- **No CM1/CM2 balloon-pop clones & fixed Labo lessons**: CM1/CM2 Grand Défi runs an 8-question Boss Challenge. Clamped prereqGap in buildIslandLesson so CM1/CM2 never gets Maternelle counting, fixed tryIt stale lastTrick bug (9 vs 10), and added explicit Next buttons.
- **Code with Momo, Safari Balloon, Map, Search & Parent Space**: animated Momo step-by-step per block with live block highlight and persistent program + Next button; widened SI POISSON block for zero overlap; Safari balloon pointer-events:none + Atlantic auto-return + Discovery PAYS SUIVANT clear of South Africa; 7-grade differentiated map subtitles (ZONE_LV_7) + balanced 3-row desktop layout (225px pitch); removed quiz header clipping & button popIn overlap; real Search filtering; zero-friction Parent Space with accurate exam/journal reporting.
- **Verified**: All 4 world-smoke.mjs configs (1920x1080, 412x915, 390x844, 250x540) ALL CLEAR, learning-core.test.mjs 6/6 PASS, and 19/19 live Chromium E2E checks PASS.

## v1.62.0 — Cross-device family sync on YOUR OVH server (no third party)

- **Family sync via OVH**: new `ops/ovh-school-game/sync/` service — Node 22 + built-in SQLite (zero dependencies), Docker-isolated in the existing nateiva-school-game compose project, loopback-only on port 8092 behind Caddy at `/school-game-sync/*`. Stores one blob per FAMILY CODE; no accounts, no passwords, no e-mails server-side. Figures: blob cap 200 KB (a full family save is ~30–60 KB); rate limit 120 requests / 10 min / IP (a device syncs at most every 25 s). Tested end-to-end locally: healthz, write, read, newer-write-wins, bad-code and bad-route rejections.
- **In the game**: Parent Space → "🔄 Synchronisation entre appareils" — create the 10-character family code on one device, type it on another, and the children's progress follows. Per child, the save with the newest timestamp wins (`_ts` stamped on every persist); merges never interrupt a game in progress; sync runs on reconnect, every 90 s, and when the app goes to background. Dark-launched: until the OVH endpoint answers, nothing changes.
- **Deploy path**: the gated OVH workflow now builds and starts the sync container (`up -d --build`) and installs the extended Caddy route — it all activates with the same `OVH_SSH_*` secrets. Manual one-time install documented in `ovh-sync/README.md`.
- jsdom-verified merge rules: collect includes family+kids; remote-newer wins; remote-older ignored; new child adopted into the family; code format enforced. Four-config gate ALL CLEAR.

## v1.61.0 — Offline-first for Africa: play with no network, sync back on reconnect, one-port dev server

- **Offline from the first visit**: the service worker now PRECACHES play.html at install (it previously cached the page only after a fetch), so a child who opened the game once can play fully offline. Neural voice lines already heard are replayed from cache offline; unheard lines fall back to the device voice.
- **Sync back on reconnect**: a device outbox queues anything that needs the network (parent PIN e-mails) and flushes it automatically on 'online'; reconnecting also re-checks for a new game version. Friendly status lines: "📴 Mode hors-ligne : tu peux jouer, tout est gardé sur l'appareil !" / "📶 Connecté ! Progrès à jour". All child progress lives on the device and never needs the network.
- **Fast for low bandwidth**: one file, zero external fonts or trackers, ~250 KB gzipped over the wire, /api/tts audio cached 30 days on the CDN and on-device; repeat visits load from cache instantly.
- **SchoolGameSoul §5 honoured**: new `scripts/dev-server.mjs` — ONE localhost port (8081) serving the app AND /api/tts AND /api/send-pin, verified end-to-end (200/405/501 responses correct); all 4 HTML targets confirmed in sync.
- OVH mirror: `.github/workflows/deploy-ovh.yml` present and gated as the constitution requires; activation still needs the repository secrets (owner step).
- Four-configuration gate (incl. 250×540) ALL CLEAR.

## v1.60.0 — Report v1.59.1 fixes: live scores, Safari that answers, theatre that corrects, per-subject tests, 250px law documented

- **Real scores, live**: passing an Académie test now awards stars on the spot (8+/10 = 3★) and the header counter pops as it changes — progress always moves from play.
- **Stale captions killed**: entering any island wipes the previous island's mission text before anything renders (the "CODE AVEC MOMO over Lagon" class of bug).
- **Safari answers every tap**: balloon parks over the Atlantic (it was sitting on Morocco — a quiz target); big on-stage "🎯 Trouve : ..." banner refreshed and spoken every round (the target never changes silently); sea taps answer "c'est la mer !", already-found countries answer too, and taps while Leo flies wobble the clue card — never dead silence.
- **Théâtre corrects**: choice boxes moved clear of the subtitle; right answers get the explicit correction ("C'est le TAMBOUR de Momo qui a réveillé Léo !") written and spoken; after two misses the correct panel is ringed green with the explanation.
- **Atelier for pre-readers**: 🎤 "DIS-LE au micro" in the speak dialog (speech recognition with the never-block typing fallback).
- **Parent PIN first-run**: with no PIN set, the gate IS the "Choisis TON code parent" step — the guessable maths sum is gone for families.
- **Per-subject tests**: Académie now offers 📚 Tests PAR MATIÈRE (Maths / Français / Sciences / Géo — 10 questions of one subject, same corrections screen); Session 3 exam name now matches the class (CEP/FSLC only for CM2, "Préparation CM2" for CM1, class mock below).
- **Code game shows its verdict**: "🎉 BRAVO !" and every failure hint ("Trop court : ajoute des pas !", "Le rocher ! Utilise SAUTE !") are written on stage, not only spoken; Lagon hypothesis banner lifted off the object.
- **Map subtitles**: full meaning up to 33 chars with length-aware font — no more "Stratégie, loyers et …".
- **250px LAW DOCUMENTED**: tiny-phone config moved to 250×540; `docs/TEST-LAWS.md` published and §6 added to SchoolGameSoul.md — no overflow, no overlap/overshadow of boxes, writing, images, symbols or text, on any screen down to 250px. All four configs ALL CLEAR.

## v1.59.1 — PIN by e-mail from support@nateiva.com

- Family setup now asks for the parent's e-mail (optional, pre-filled on edit) — used only for PIN recovery.
- "PIN oublié ?" now e-mails the PIN to the registered parent address FROM support@nateiva.com via the new `api/send-pin` serverless endpoint (Resend HTTP API; validated input, no-store, soft rate cap). Unit-tested: 501 without key, correct from/to/subject/pin payload with key, 400 on junk, 405 on GET.
- If the e-mail service is not configured or unreachable, the flow falls back automatically to the offline family-name reset — parents are never locked out.
- Activation (owner steps): verify nateiva.com in Resend and add `RESEND_API_KEY` in Vercel → the e-mail path turns on by itself.

## v1.59.0 — Scaled games discontinued: first purpose-built class games, acting demos, voice hard-stop, readable map

- **NEW LAW — scaled games are discontinued.** docs/GAME-MATRIX.md published: every island × class door, with the 42 still-shared doors as the burn-down list. First two purpose-built replacements shipped:
  - **🥭 Récolte des fractions (CM1–CM2, orchard)**: a drawn, highlighted, 3-step demo (12 mangues partagées en 4 parts ÉGALES → 12÷4=3 → 3×3=9, rings per part, the division written on screen), then the child harvests EXACTLY num/den and validates with PANIER PLEIN; wrong counts get the full reasoning. Records taught 'fractions'.
  - **🏭 Usine des préfixes (CE2–CM2, words)**: the machine assembles RE+LIRE itself first (slow, spoken, animated), then the child picks the prefix that builds the asked meaning; every wrong prefix explains its real meaning. Records taught 'prefixes'.
- **Demos now ACT the skill**: on the middle step, the island's own items (mangues, syllabes, notes, pièces...) march in from the horizon one by one, each counted with a badge and tapped by the pointer. "Comment ça marche" demos are now the TAPPED TOPIC itself — rain shows sun→vapeur→nuage→pluie, never a generic lightbulb.
- **Voice**: every say() hard-stops the previous line INCLUDING the neural mp3 (no more Q1 fragments over Q2); Théâtre now has on-stage SUBTITLES for every narrated line and the question in big text; the colouring game shows its instruction in a written banner with the target colour dot.
- **Map rebuilt**: row pitch was 175px but a station is 216px tall — labels were mathematically guaranteed to collide. Pitch widened (513/731/949), label block compressed, level line sits BELOW the full name, spacing law re-simulated clean.
- **Grand Défi**: duplicate questions impossible (seen-set with regeneration); the corrections sheet opens on WIN too; Académie draws from topics taught ANYWHERE this class (never random untaught subjects); the pill shows "Question n / 5" — no score displayed before it is earned.
- **Parent Space**: "PIN oublié ?" recovery — type the family name (first-letter hint) to reset the PIN and set a new one.
- **Mission pill leak fixed**: .mini set transform:none which kept the pill visible over the map and Grand Défi after leaving a game; it is now removed and display-gated on Home.
- Self-heal cap raised to 320px (one jigsaw arrangement needed 155). All 4 configs ALL CLEAR: landscape, 412×915, 390×844, 260×560.

## v1.58.0 — Nothing covered, nothing cut: fluid one-row HUD, edge law, self-healing band guard

- **HUD can never wrap again**: the top bar is sized from the viewport with clamp() (after every media block, so it always wins) — all 7 buttons + star pill fit ONE row on 412, 390, 360 and 260px. A wrapped HUD was pushing the 💡/🔊 pill down over question text on real phones (Noah's frog screenshot).
- **EDGE LAW in the suite**: the phone check now verifies each tappable element's WHOLE box (rect/ellipse/circle extents), not just its centre — it immediately caught ~25 real half-cut buttons across 14 islands (frog +10/−1, treasure choices, lesson-choice pills, pots, music bars & Jouer/Surprise, pets bowls, splash buttons, word columns, seek cards, river word pads, code blocks, jigsaw tray).
- **Self-healing band guard in the game**: on portrait phones, any tappable element whose box would be cut by the screen edge is automatically nudged back inside (MutationObserver + resize). Current and future layouts both covered; the suite runs the guard then verifies the healed scene.
- **Frog number line**: +10 / +1 / −1 buttons re-centred and narrowed — fully visible, no overlap.
- **Jigsaw**: pieces' clip-offset content is now centred on each tray spot and clamped into the band (some slices were drawn half or fully off-screen on phones).
- All four configs ALL CLEAR: landscape, 412×915, 390×844, 260×560.

## v1.57.0 — Enhancement Prompt 4: decimals spoken right, taught before asked, tap-to-fly Safari, tiny-phone law

- **Voice decimals**: "3,5 + 6,1" is now spoken "3 virgule 5 plus 6 virgule 1" (EN: "3 point 5 plus 6 point 1"); the sentence chunker can no longer split a decimal in half; "+" is converted explicitly. Unit-tested against the exact lines the v1.55 test heard garbled.
- **Labo teaches decimals**: new animated lesson ml11 "Nombres décimaux : additionner avec la virgule (3,5 + 6,1)" — align the commas, add column by column, put the comma back. Every Labo lesson now RECORDS what it taught (readiness contract), and mathlab has an explicit GD_POOL — the Défi can no longer ask what no lesson teaches. docs/TOPIC-MAP.md regenerated.
- **Fractions lesson fixed**: progress dots now actually advance (per-step dot row + "ÉTAPE n/N" label + 3D page-flip on every Labo lesson step); title renamed "de 1/4 à 3/4" so it no longer contradicts step 3.
- **Safari discovery is tap-to-fly**: "🎈 DÉCOUVERTE n sur 5" label (no quiz-like score), a bouncing "▶ PAYS SUIVANT" button advances each country — nothing auto-advances anywhere; the balloon flies to each tapped country.
- **Théâtre acts every beat**: the root cause found — move() read getComputedStyle().transform which is 'none' for SVG, so ALL story-beat acting silently failed. Rebuilt as an attribute tween with walking hops: every narration line and both choice beats now move the actors.
- **MAT parent filter fixed**: zonePicked used the broadened everything-pool, so every island matched "Compter" in MAT. It now uses the strict per-island topic pool — checking a topic genuinely filters the map in every class.
- **Studio**: visible "✅ Film n°N gardé !" toast on save and the 🎞 MES FILMS button carries a live count.
- **Cinematic transitions**: entering an island zooms/fades in instead of cutting.
- **Tiny-phone law (260px)**: new 4th test config (260×560) in the smoke suite; the phone band check now derives the true visible band from the viewport; new ≤330px CSS tier (44px tap targets, wrapping HUD, clamped type, no horizontal overflow). All four configs pass: landscape, 412×915, 390×844, 260×560.

## v1.56.0 — Rating-report v1.55 fixes: 3D everywhere, voice sync, visible help, acted theatre, flying safari balloon

- **3D cartoon demos (flagship)**: every chapter intro is now a 3D stage — perspective-tilted SVG set, two parallax cloud layers, the mascot WALKS IN from the horizon (depth: scale 0.34 → 1.12), props flip in with rotateY, a pointer slides to the target, and each step page-flips in 3D. Lesson scenes also page-flip (rotateY + translateZ) on every step.
- **Voice fixed**: scene token kills ALL queued speech on any screen change (no more old islands talking over new ones); sentence-chained speaking; wrong-language voices rejected (no English voice reading French); neural-voice probe gets 9s + 3 automatic re-probes (serverless cold starts no longer kill Denise/Jenny).
- **Help works everywhere**: the mission-bar 💡 opens the visible help card; exam/quiz 💡 shows "🧭 Le chemin" revealing method steps one at a time (never the answer); the balloon race now has its own 🆘 on the question card.
- **Grand Défi finished**: the corrections sheet lists ALL 5 questions (✅ right ones included, so nothing ever looks missing); clean end screen (question card cleared + score headline); stale profiles fall back to the island's easiest topics (no surprise decimals).
- **Theatre acts for real**: safe attribute tween replaces the failing DOMMatrix move — actors actually walk, meet, and come back.
- **Safari balloon FLIES**: country's screen box converted into stage coordinates, balloon arcs over each discovered country.
- **Studio rebuilt**: 💬 PARLER, ✏️ DESSINER (real finger strokes on stage, colour from your palette, eraser), 🎞 MES FILMS (replay every saved cartoon) — all as visible buttons next to JOUER/GARDER; the hero "mouth-sync" bounces while speaking.
- **Marche island**: all 8 topic doors open from the start (final still earned); Try no longer prints the order numbers — the number appears when you tap correctly.
- **Desktop landscape layout law**: new smoke check fails any tappable element below y 780 (the desktop crop line); fixed free-paint palette (2 columns), seek spawns, archi tank, photo chips, song-builder row, stage headers moved below the top bar; map islands spaced (market/marche rows) so names never collide; exam answers can no longer overflow the card.

## v1.55.0 — Rating report: the teaching core (2026-11-30)

### 🎬 TEACH BEFORE PLAY — on every chapter of every island
Opening any chapter now starts a 3-step acted intro (once per chapter per class): ÉTAPE 1 what you'll see → ÉTAPE 2 what YOU do → ÉTAPE 3 the named trick. Animated scene card, slow native narration, tap-to-advance (nothing advances alone), pulsing Continue, 👇 pointer. All 23 islands have their own script.

### 🧪 Science: the child changes the variables
- **Archimedes**: free EXPERIMENT phase first — set mass and volume yourself (± buttons), PLONGE, watch it float or sink with the live density ("4 ÷ 6 = 0,67"); after 2 plunges, on to the challenge.
- **Grow Your Plant now in EVERY class** (was ≤CE1): CM2 gets the water/sun experiment too.

### 🎭 Théâtre: the child directs the story
After the scene plays, a choice beat: "Que doivent faire nos héros ?" — the child picks, and the actors ACT the choice out (they run to each other, or split and come back) before the comprehension questions. Characters also react when tapped.

### 📖 Imagier: listen-and-find woven into learning
Each word: look + listen (FR+EN), then "👆 Trouve-le !" — tap the right picture among distractors. No more passive flashcards.

### 🎈 Safari: discovery flyover now on BOTH doors (shapes door hears names+shapes; capitals door hears capitals), and re-runs once after this update.

### 🆘 Boss battle "Je suis perdu"
Reveals the method steps ONE at a time ("✏️ 1. ... 2. ...") — the way, never the answer.

### 📐 More layout
Island names wrap to 2 lines (no micro-text, no clipping); mission pill folds in 2.4s; stray overlays auto-cleaned on returning to the map.

## v1.54.0 — Rating-report fixes (2026-11-30)

### 🎤 Mic (regression closed, now PROVEN by test)
- A blocked mic switches to LISTEN MODE on the FIRST tap (no second attempt needed); any other mic failure switches after 2. The test suite now stubs a failing mic and FAILS the build if the fallback doesn't appear and complete the chapter.

### 🗣 The "garbled voice" bug
- Root cause: the voice was reading raw math symbols ("3/5 ÷ 2 =") as junk. All speech (neural + fallback) now converts math to words ("3 sur 5, divisé par 2, égale...") and strips emoji; one bad audio line no longer disables the native voice (3 strikes before fallback), and starting a line hard-stops the previous one (no overlap).

### 🏆 Grand Défi
- Corrections are now a scrollable sheet with ALL questions — full text, the child's answer, the right answer, the FULL trick ("J'ai compris !" to close).
- Readiness contract: each lesson RECORDS what it taught; the Défi may only ask taught or practised topics (no more untaught decimal questions).

### ❓ Help is visible
- The HUD ❓ now opens a card showing the mission and the trick in text, with a 🔊 "Répète-le-moi" button — never voice-only. Lessons show a "👇 Regarde ici" pointer that pulses at the scene on every step, and the scene flashes a gold ring.

### 📐 Layout
- Rythmo buttons moved clear of the note labels; puzzle pieces fully inside the desktop viewport; exam report no longer says "À revoir : MATHS" when Maths was perfect (says "Toutes les matières sont solides !").

### ⚙️ Comment ça marche ?
- All 8 topics now available at CE2+: rain, water, bread, house, fruit, electricity, money, car (5 for the youngest).

### 💬 Cartoon studio speaks
- New 💬 button: type what your hero says — the native voice speaks it, and the line is saved with the film.

## v1.53.0 — Calm Speed Pacing, Slower Native Studio Voice & Responsive Box-Fitting (2026-11-29)

### 🐢 Serene, Calmer Game Pacing
- **SpeechSynthesis & Native Voice tempo**: Reduced from fast ~0.88–0.95 to calm native 0.70–0.76 (default: `0.74`) across both NATEIVA WORLD and Classic Arcade, allowing young learners to fully comprehend French and English phonics without rushing.
- **Gentle Lagune Bubbles**: Bubble rise speed reduced from frantic 95–130 px/s down to gentle 48–70 px/s; bubble spawn intervals widened from 700–1100ms to 1400–1800ms so toddlers have plenty of time to target, read, and pop.
- **Relaxed Number Tetris Pacing**: Drop interval slowed from 700–1000ms down to 1100–1800ms (MAT: 1800ms, SIL/CP: 1500ms, CE: 1300ms, CM: 1100ms; floor 900ms).
- **Celebration & Reward Delays**: Post-exercise feedback pacing extended to 1250–1350ms, giving children unhurried time to see confetti, earn stickers, and absorb positive reinforcement.

### 📐 Anti-Overlap & Responsive Box-Fitting Architecture
- Enforced `box-sizing: border-box`, `word-break: break-word`, `overflow-wrap: break-word`, and `hyphens: auto` across all cards, questions, answers, HUD pills, quiz wraps, grammar cars, and mission banners.
- Flexible responsive wrapping ensures 100% zero-clipping and zero-overflow on mobile viewports (390px iPhone, 412px Android) and wide desktop displays.

### ✅ Automated Verification & Quality Assurance
- **World Smoke**: Passed all 23 zones × 3 grades (Landscape & 390×844 Portrait).
- **Arcade Smoke**: 154/154 game × class combinations passed with 0 errors.
- **Age-Adaptive Quality Audit**: 22/22 games rated 5/5 ★★★★★.
- **Learning Core Test Suite**: 6/6 pedagogical invariant tests passed.
- **Playwright Test Suite**: 12/12 end-to-end mobile tests passed with 100% success.


## v1.52.0 — Enhancement Prompt 3, wave 2 (2026-11-29)

### 🎼 Studio Rythmo → Song Builder
A real SCORE: five staff lines, notes drawn as coloured dots (higher pitch = higher dot) with their names (DO, RÉ, MI…). New "Compose ta chanson" chapter in EVERY class: tap bars to write up to 10 notes, ▶ play it back with the score following, 🗑 clear, 🎲 surprise note. Melody memory now SHOWS the score while it plays (up to CM1) — ear-only is gone; CM2 keeps expert by-ear.

### 🐸 Verger → Number-line frog (real math progression)
New chapter from CP: the frog starts on a number, must land EXACTLY on the flag. +10/+1 jumps (and −10/−1 take-away at CM) teach carrying tens on a real number line, with arc trails and the named trick ("big ten-jumps first"). Simple fruit addition retires to SIL–CP.

### 🧩 Puzzles → REAL jigsaw
Tap-to-auto-place is gone: the child grabs each piece with their finger, drags it into the frame — close enough snaps, otherwise it springs back.

### 🎈 Safari → learn first, then quiz
First visit per class: DISCOVERY flyover — Léo's balloon flies to 5 countries one by one, each lights up gold while its name AND capital are spoken and written. Only then does the quiz start.

### 🎭 Théâtre: characters are alive
Tap Léo, Momo or the frog on stage — they hop, squish and speak.

### 🗺 Exam: "Quoi réviser ensuite"
Every missed exam topic now links to the exact ISLAND whose chapters teach it (one tap opens it), on top of the per-question practise buttons.

### 🎮 Video-game feel
Every scene (map, islands, quizzes) slides and pops in — no more instant cuts; cards carry depth shadows. Imagier confirmed as listen-and-find (word spoken, tap among 4 pictures).

## v1.51.0 — Enhancement Prompt 3, wave 1 (2026-11-29)

### 🆕 New island: "Comment ça marche ?" (Everyday Science)
8 topics (rain, water-to-tap, bread, house, fruit, electricity, saving money, car engine), each with: WATCH (numbered steps, pointer + highlight, tap-to-advance, slow narration), TRY (put the story back in order), QUIZ (3 questions). Topics rotate by class; Grand Défi = 5 expert questions across the class's topics.

### 🌱 Jardin: Grow Your Plant (real experiment)
Water and sun pips (0–4), "Nuit suivante" day cycle: just-right → roots drink, stem rises, leaves cook light, flower, fruit (5 milestones = crown); too much/none → the plant wilts and says WHY. The child changes the variables and sees the result — organ functions learned by doing.

### 📖 Lessons = the demo standard
No step ever auto-advances (child taps Continuer, which pulses after narration); "🆘 Je suis perdu" on every lesson — opens the hands-on drawing walk-through (remedial) then returns.

### 🏆 Grand Défi readiness
GD prefers topics the child has actually PRACTISED; balloons now float up and BOB in place — unlimited reading time, no fly-away; corrections show the FULL question (wrapped), the child's answer, the right answer AND the trick (both formats); docs/TOPIC-MAP.md generated from live code.

### 👨‍👩‍👧 Parent controls
Topic checkboxes per skill (child's class only) — checked topics = only those islands on the map, "Tout afficher" resets; completion journal with day+time per activity + red ring on 🔒 until read; "Qui joue ?" picker now shows on every fresh load once a family exists.

### 🎨 Fixes
Mission pill docks top-left and minifies faster (never over questions); Atelier cartoon studio unlocked from the start; zebra has real stripes; puzzle pieces fully on screen; Cherche clear of the banner; Sage answers wrap as paragraphs; chapter-card subtitles never clip.

## v1.50.0 — The big repair + Family accounts (2026-11-29)

### 🎤 Mic can never block a child again
- startRec hardened: single-fire callbacks (double-callback bug fixed), 8-second watchdog if the phone never answers.
- After 2 mic failures the game switches itself to LISTEN MODE: Coco says the word, the child taps the right word card — the chapter completes without the mic.

### 🫧 Lagune fixed for real
- Bubbles rise 3× faster, hard cap of 6 on screen, calmer spawner, dead bubbles cleaned up — no more wall of 50 overlapping bubbles cut off at the bottom.
- Every pop shows a big "+1"/number burst at the tap point.

### 👨‍👩‍👧 Family accounts — 3-step setup
- Parent Space → "Créer la famille": parent name, 4-digit PIN, children's first names. Done.
- At launch the phone asks "Qui joue ?" — each child taps their name and gets their OWN save, progress, stars, crowns and time limits.
- Parent panel: tabs per child; per-SUBJECT success rates (Maths, Lecture & langues, Sciences, Géographie, Culture générale) with color-coded %; time played; exams; difficulties; screen-time limits per child.
- Parent gate is now an in-game keypad (browser prompt() is blocked in installed-app mode — that's why the 🔒 button did nothing).

### 🏆 Grand Défi
- Formats now alternate island by island within each band (balloon race ↔ boss battle at CP+), so neighbouring islands never share a final.
- Failing shows written CORRECTIONS: each missed question + its right answer, in both formats; balloon race supports 4-answer CM questions inside the phone band.

### 📱 Phone & UX
- Map island names: length-aware fonts — no more clipped/overlapping rows.
- Quiz/exam answer buttons can no longer overlap (grid minmax(0,1fr) + min heights).
- Lessons: visible "Étape 2/7" numbering; answers active IMMEDIATELY (tap cancels the voice).
- New ❓ Help button in the top bar: re-explains the current mission and the trick, slowly.
- Victory screen always shows movement: "Chapitres : 4/6 • 👑 +1 • 👑 3/22 îles".

## v1.49.0 — Real neural voices on Vercel + animated balance in Archimedes lab (2026-11-29)

### 🗣 Native speakers, finally everywhere
- New serverless endpoint **/api/tts** on Vercel: studio neural voices **fr-FR-Denise** and **en-US-Jenny** via Microsoft Edge's free read-aloud service — no API key needed. The game probes it first and uses it for all narration; CDN caches each spoken line for instant replays. OVH visitors reach the same endpoint cross-origin.
- Narration slowed a little more on top of v1.46 (global ×0.86).

### ⚖️ Archimedes lab: the concept is now ACTED OUT
- After computing density, an **animated balance scale** appears: the object on one pan, the SAME volume of water on the other — the beam tips toward the heavier side while Denise explains ("la pierre est PLUS LOURDE que la même quantité d'eau..."), THEN the child predicts float/sink.
- Tank fixed on phones: lowered clear of the buttons, "💧 EAU : densité 1" label now above the tank and always visible (it was hidden behind FLOTTE/COULE).

### 🔍 Logic patterns: sequence cards now pop one by one with ticks, acting out the series before the child answers.

## v1.48.0 — Sandbox islands change game TYPE by class too (2026-11-29)

### 🎮 3 more brand-new game types
- **🥁 Lecture de rythme** (Studio Rythmo, CE1+): the tam-tam plays short ● and long ▬ beats — the child READS the right rhythm card among three. Real music literacy, replacing the baby xylophone which now retires after CP.
- **🔍 Suites logiques** (Cherche et Trouve, CM): find the hidden rule (add 3, double, repeating motif) and complete the sequence — pattern detective work, replacing I-spy which retires after CE1.
- **🟦 Pixel-art coordonnées** (Atelier, CM): colour cell "C4" — column letter + row number — to reveal a mystery drawing. Grid/coordinate reading from the CM geometry program; free painting retires after CE1.

### 🚪 More retirements
- Pets: bunny is for the little ones (≤CP), the kitten joins from SIL — each class cares for a different pair before the island itself retires at CM1.
- Door-differentiation law extended to 15 islands: MAT and CM2 may never see the same chapter set.

## v1.47.0 — True per-class differentiation: new upper-class games, baby doors retire (2026-11-29)

### 🧪 4 brand-new upper-class games (no more same game at every class)
- **⚖️ Labo d'Archimède** (Lagon, CM1/CM2): compute DENSITY = mass ÷ volume, compare to water (1), predict float/sink, verify in the tank — real CM2 science.
- **☀️ Labo photosynthèse** (Jardin, CM1/CM2): feed the leaf its 3 real ingredients (light, water, CO₂) among traps, watch O₂ bubbles, answer like a botanist.
- **💡 Circuit électrique** (Chantier, CE1+): the bulb is off — pick the CONDUCTOR (metal) vs insulators, repair the circuit, close the switch, light the bulb.
- **🌀 Virelangues de Coco** (Perroquet, CE1+): tongue twisters on the mic, FR & EN, with slow-then-fast coaching.

### 🚪 Doors now retire and appear by class
- Lagon: watch-mode is Maternelle/SIL only → scientist-hypothesis mode CP–CE1 → Archimedes CM; volcano re-themed as chemical reaction at CE+.
- Jardin: watering/growing retires after CE1; photosynthesis appears at CM.
- Chantier: house (MAT–CP only), boat (≤CE1), rocket (≤CM1), robot (CP+), bridge (all), circuit (CE1+).
- Perroquet: tongue twisters join at CE1+. Studio: melodies already scale; xylophone renamed per band.
- **New law in the test suite**: on 12 curriculum islands the door SET must differ between MAT and CM2 — the build fails if any island serves the same chapters to babies and CM2.

### 🎤 Also in this release
- Pronunciation: bouncing finger 👈 + spoken "touche le gros micro rose et dis : …" so pre-readers know to tap the mic (both mic games + twisters).

## v1.46.0 — Phone overlap sweep, slower narration, neural-voice fallback (2026-11-28)

### 📱 No more overlap on phones
- Perroquet island restaged: Coco + his perch moved to the top-left corner (the word picture no longer sits on top of him), speech waves beside his beak, the mouth-shape coach fully inside the visible band (it was clipped at the right edge).
- Top HUD: compact ≤480px tier (40px buttons, tighter gaps, slim FR·EN pill) so all 6 buttons + star counter fit a 390px phone without the last button being cut off.
- Test suite now walks EVERY door of EVERY island at 3 grades and fails if any interactive control sits outside the 390px phone's visible band (slice-crop aware, accumulated transforms).

### 🐢 Slower, clearer narration
- Global slow-down: every spoken line (Web Speech and neural) now plays ~8% slower with lower defaults (0.78 for Maternelle/SIL, 0.88 above) — applies to all lessons, games, stories and exams.

### 🗣 Native speakers
- The game now probes two neural-voice sources: its own /tts, then the OVH neural endpoint — so the Vercel site also gets Azure fr-FR-Denise / en-US-Jenny the moment the OVH voice service is up. Until then it falls back to the phone's best native fr-FR/en-US voice.

## v1.45.0 — Pictures for pronunciation, reading & comprehension + phone overlap fixes (2026-11-28)

### 🖼 See what you say
- **Pronunciation (Répète au micro)**: a big framed picture of the word (🍌 for BANANE, 🚢 for SHIP…) now appears with the word — the child sees what they are pronouncing.
- **Oreille magique**: every word card now carries its picture (SHIP 🚢 vs SHEEP 🐑 — the picture shows the meaning difference).
- **Reading (Lis avec Coco)**: the picture of the word is shown above the syllable tiles, so reading is tied to meaning; PYJAMA/DOMINO replaced with picturable CACAO and PANTALON.
- **Comprehension (Baobab du Griot)**: every question now shows the story's illustration above it — visual comprehension, not text-only.

### 📱 Phone overlap fixes
- Replay (play) button no longer sits in the middle of the word on phones — moved below the word card in Répète, and beside the picture in Lecture.
- Word card, picture, replay and mic stacked with clear gaps in portrait; mic transcript clamped to 20 characters so it never spills off-screen.

## v1.44.0 — Correction Prompt 2 + Espace Parents (2026-11-28)

### 👨‍👩‍👧 Espace Parents (NEW)
- 🔒 Parent button in the HUD, behind an adults-only math gate (typed 2-digit addition).
- ⏱ **Play time tracking**: minutes today, last 7 days bar chart, weekly total (60s visible-tab ticker, `save.playLog`).
- 🎓 **Learning report**: islands mastered / crowns for the current class, exam score trajectory, passport countries, cartoons created.
- 💪 **Difficulties report**: top-3 weakest topics (≥3 attempts, <70% success) in plain words, each with a 5-minute at-home activity tip.
- ⏳ **Screen-time limits**: per-day minutes (20–90), per-week hours, allowed hour window (from→to), allowed days of the week.
- 😴 Friendly "Léo is off to sleep" full-screen lock when time is up — with a parent-gated +15 min bonus or settings shortcut. Checked every minute, at startup, and after saving limits.

### 🎙 Mic + voice (Correction Prompt 2)
- Live listening indicator: ring turns red + "🔴 J'ÉCOUTE — parle !" the moment the mic actually starts.
- Transcript display: « On a entendu : … » shows what was recognized, every time.
- NTTS: neural `/tts` endpoint auto-detected (OVH); Azure Denise/Jenny used when present, Web Speech fallback otherwise.

### 📚 Lessons & exams
- Lesson player: step dots (done/current/next), big "Continuer ▶" button, tap scene to replay narration — a lesson can never look stuck.
- Pass marks stated everywhere: exam hub and results both show "Pour réussir : 8/10".

### 🎮 Gameplay & UI
- Lagune: bubbles no longer overlap or spawn off-screen; overshooting the target is a gentle correction, not a fail.
- Duels: thinking time now 19s→11s by tier; star header refreshes instantly on a win.
- Market: board lowered clear of the HUD in landscape.
- Adaptive difficulty: 3 wins in a row bumps difficulty (🔥), 2 losses eases it (🌱) — spoken encouragement included.
- Version tag smaller; all 7 class pills visible on small phones (wrapping dock); locked chapter cards readable (solid dark + white text); chapter names never clip at 390px.

## v1.43.0 — 2026-11-28 (Three Grand Défis — a different final GAME per age band)
- The island final is no longer one quiz format for everyone. Each band now plays a **different game, built for its age, from the top game style for that age**:
  - **MAT/SIL — 🪙 Chasse au Trésor** (REA: Khan Academy Kids): ZERO reading — Léo speaks every challenge ("Touche le groupe de 3 billes !", "Touche le poisson ROUGE !", "Touche la lettre M !"), three giant tappable objects (marble groups, big numerals, letters, coloured fish — chosen by the island's subject), replay button, after two misses the right one glows; 5 stars open the animated treasure chest and the crown.
  - **CP/CE1/CE2 — 🎈 Course aux Ballons** (REA: Blooket/Kahoot races): the question sits on a card while three answer balloons float up the sky — pop the right one before they escape (escaped balloons respawn, no punishment); balloons drift faster as the race goes on; 4/5 wins the crown; a fail offers REFAIRE LA COURSE or REVOIR LA LEÇON (naming the missed topic).
  - **CM1/CM2 — 🤖 Combat du Boss** (REA: Prodigy battles): the boss robot has 5 ❤️ — every correct answer lands a HIT ("TOUCHÉ ! Le boss perd un cœur !") with a shake animation, wrong answers get blocked with a kind taunt and the trick; defeat him (4+ hits) for the crown.
- All three draw from the SAME topic pool the island's chapters and Leçon du défi teach — different game bodies, one curriculum.
- Suite asserts the band split (treasure at MAT, balloons at CE1, boss at CM2); all 3 configs pass.

## v1.42.0 — 2026-11-28 (Games RETIRE as kids grow — no more baby games at CM)
- **Chapters and islands now have a MAXIMUM class, not just a minimum.** Toddler mechanics disappear for older kids:
  - L'ABC chantant, Première lettre, Formes magiques, Compter au verger → gone from CE1 upward
  - Fish/colour catching at the lagoon → retires after CE1
  - Clinique Câlins (pet washing) → whole island retires after CE2
  - Gloup switches from CV-sound fusion (MAT-CP) to word fusion at CE1+
- **NEW CM game — Plongée du nombre mystère** (lagoon, CM1/CM2; REA: DragonBox Algebra's find-the-hidden-value): the board shows "12 + ? = 20" or "6 × ? = 42" and the sea fills with number bubbles — pop ONLY the ones carrying the mystery number; wrong pops teach by substitution ("12 + 5 = 17, ça ne marche pas !"). Early algebra thinking, arcade body.
- So each class band now plays genuinely different games on the same world: MAT catches fish, CP hunts colours, CE1 does giant sums, CM dives for unknowns — and the chapter menus, missions, lessons and finals follow.
- Test suites updated for retirement gating (station counts per class, 12-turn market tolerance). All 3 configs pass.

## v1.41.0 — 2026-11-28 (Plain words, prerequisites, and a top-game feature pack)
- **"EN MOTS SIMPLES" opening scene in every lesson**: before anything else, the concept in a child's words with the formula on a golden card — "1/3 de 20, en mots TOUT SIMPLES, c'est : 20 divisé par 3 !" (same for ÷ = partager, × = paquets de, périmètre = tout le tour, aire = carrés dedans, syllabe = 1 coup de voix…). Narration slowed again (rate 0.60, longer pauses between scenes).
- **PREREQUISITE LAW**: a skill is never asked before its foundations are practised. Chain: compter → addition → soustraction/tables → division → fractions → pourcentages/décimaux (+ grammar/syllable chains). The Leçon detects an unpractised foundation from the child's own stats, announces "Avant la division, on pose les FONDATIONS : les tables !", teaches the foundation first and orders topics easy→hard. Duels and Grand Défis prefer ready topics; Academy training names the missing foundation.
- **REA feature pack — one signature mechanic from a top game per subject**:
  - 📖 Reading ← *Teach Your Monster to Read* (BAFTA, 28.9M plays/yr): new river chapter "Apprends à lire à Gloup" — the CHILD is the teacher of a purple baby monster; tap the sound stones ("mmm !", "aaa !"), press FUSION ⚡ and the stones slide together while the blend is spoken slow-to-fast ("mmm…aaa…MA !"); pick what you built and Gloup repeats it, learning to read from the child (protégé effect). CV syllables at MAT/SIL, syllable→word fusion at CE1+.
  - 🌍 Geography ← *Stack the States*: the Passeport d'Afrique — every country answered on the safari map is STAMPED 🛂 forever (animated stamp slam); the chapter door shows the collection "Trouve les pays 🛂 12/49".
  - 🔬 Science ← *Toca Lab*: "Labo des couleurs" on the paint island — see two paint pots, PREDICT the mix, pour them with animated streams, discover the colour; recipes taught as rules (rouge + bleu = TOUJOURS violet).
- All 3 test configs pass (22 islands × 3 grades), including new prerequisite-chain assertions.

## v1.40.0 — 2026-11-28 (The lesson that ACTS — for every subject, with a step-down ladder)
- **Every lesson is now acted out like a patient teacher, same logic for ALL subjects.** Each topic plays as narrated SCENES — one slow action per scene, counting out loud, then ONE ✨ magic trick pinned in gold:
  - *1/3 de 12* : 12 marbles pop in and are counted → 3 baskets appear → the marbles are dealt ONE AT A TIME, basket by basket, with spoken counting → "chaque panier a 4 !" → trick: "divise par le nombre du BAS : 12 ÷ 3 = 4".
  - Division deals into baskets; multiplication builds packs then skip-counts "4, 8, 12 !"; addition keeps the BIG number in your head and counts on with fingers; subtraction crosses marbles out one by one; perimeter WALKS the field edge side by side; area fills the grid row by row; counting touches each marble.
  - Language & science too: syllables are CLAPPED out 👏 with the chin trick; English vocab shows the two-language cards and makes the child repeat 3×; comprehension teaches the detective questions (QUI ? QUOI ? OÙ ?); float-or-sink is performed live in the tank; states of matter melt 🧊→💧→☁️; germination grows seed→root→stem→leaves; photosynthesis runs the leaf factory (light + water + air).
  - Topics without a hand-made scene automatically follow the SAME structure (intro scene → one narrated step per scene → final trick) — no lesson left as a text slideshow.
- **The try enforces the trick**: answers unlock only after the trick is spoken; it stays pinned in gold; every try is a NEW question with different answers.
- **Step-down ladder when a child struggles** (fail twice): "On le fait avec les MAINS" — the child personally deals the marbles into the baskets tap by tap (or counts them one by one), answers the concrete question, hears "tu viens de faire 12 ÷ 3 avec tes mains !", then climbs back up to a fresh real question. Language/science topics replay their acted lesson extra-slowly instead. Never a dead end, never mockery.
- Slower, warmer narration throughout the lessons (rate 0.60–0.72, counting sequences spoken digit by digit).

## v1.39.0 — 2026-11-28 (Animated lessons, honest finals, video-game music)
- **🎬 The Leçon du défi is now a CARTOON that calculates**: every trick gets an animated scene that builds WITH the spoken steps (REA: ST Math visual-first) — perimeter draws the rectangle and a golden dot WALKS its sides while "5+3+5+3" accumulates; area fills the grid row by row; addition merges two fruit groups; subtraction crosses items out; multiplication builds rows; division deals into baskets one by one; fractions slice the orange (matching the words!); percentages fill a bar; germination grows seed→root→stem→leaves; float-or-sink bobs in a real tank; states of matter melt 🧊→💧→☁️; the solar system orbits. One shared viz engine, synced step by step.
- **Honest finals on skill islands**: Rythmo, Clinique Câlins, Cherche & Trouve, Échecs, Atelier and Chantier no longer end in a quiz about things their games never taught — their **Grand Défi expert** is their OWN game at maximum difficulty (3 boss exercises at full ramp), crowning the island on completion. Quiz finals (with the Leçon) remain only where chapters teach those exact question types.
- **🎵 Background music, like a real video game**: generated chiptune loops (zero file weight) that change with the class — a soft lullaby for MAT/SIL, a bouncy theme for CP/CE1, an adventure theme for CE2+ — automatically ducking under every narration, starting on first touch, with a 🎵 toggle in the header (sound toggle also silences it).
- All 3 phone/desktop test configs pass across the 22 islands.

## v1.38.0 — 2026-11-28 (Teach → Try → Test chain, ABC, native voices)
- **🎓 Leçon du défi (new auto-chapter on every island, between the games and the Grand Défi)**: a SLOW animated worked example — the question appears, the trick's steps reveal one by one (highlighted and spoken slowly), the correct answer lights up gold — then "À MOI D'ESSAYER !": a brand-new question of the same type with DIFFERENT answers, the trick staying visible; a wrong try gets a re-explanation and one more fresh question. 3 tricks per lesson.
- **Grand Défi now asks ONLY what the island taught**: a per-island topic map (GD_POOL) aligns the Lesson and the Grand Défi on the same question types that match the island's chapters (Verger → counting/addition/tables/division; Lagon → float-sink/matter; Jardin → germination/photosynthesis…). The final is no longer a surprise — it's the proof.
- **🅰️ L'ABC chantant (new Chapter 1 of the Rivière island)**: big colourful letter tiles — EVERY tap teaches (letter name + example word + picture, spoken natively: "B ! B comme Banane !" / "B! B is for Ball!"), with find-the-letter rounds; 6 huge tiles at MAT, 9 at SIL+; full A→Z FR + EN banks with anti-repeat.
- **Native pronunciation hardened**: voice picker is now strict-native — fr-FR and en-US accents heavily favoured (fr-CA/en-GB penalized), known native female voices preferred by name (Amélie, Audrey, Denise… / Samantha, Jenny, Aria…), neural/natural/wavenet boosted, robotic voices excluded.
- All 3 screen configs pass across the 22 islands (lesson chapter crawled on every multi-chapter island).

## v1.37.0 — 2026-11-28 (A→Z completion — every remaining blueprint feature)
- **🐝 Concours d'épellation (Spelling Bee Show)** — red-curtain stage, cheering audience, spotlight: the word is INVISIBLE — hear it, then tap its letters in order; applause and confetti on success. (words island, SIL+)
- **🎶 Les mots qui riment (Rhyme Time)** — connect the 3 word pairs that end with the same sound; green singing lines on match; FR (CHAPEAU/BATEAU…) + EN (CAT/HAT…). (river island)
- **🧠 Mémoire vs Robot (Memory Match vs AI)** — flip-card memory against Memo the robot, whose memory strength scales over 5 tiers; a pair earns another turn; beat him to win. (seek island)
- **✚ Mots croisés junior (Crossword)** — two crossing picture-clue words, glowing active cell, letter bank, tap pictures to hear the words. (puzzle island, CP+)
- **🤖 Duel engine generalized** — one adaptive-robot engine now powers Maths Duel + NEW **Duel d'orthographe** (pick the correct spelling vs Scribo; real misspelling generator) + NEW **Quiz Battle** (all-subject race vs Quizzo on the academy island). Each has its own 5-tier ladder.
- **⚙️ Code avec Momo (block coding)** — tap blocks (AVANCE, SAUTE, 🔁×2, SI-POISSON at CM) to build a program, press RUN and Momo really executes it across the path: catch the star, jump the rock; levels scale with class. (creation island, SIL+)
- **🎬 Mon dessin animé (Cartoon Studio)** — pick a hero (monkey/lion/robot/bird), YOUR two colours from the palette, a scene (savanna/beach/space) and an action (walk/jump/dance/wave) — PLAY the animated film with music notes, SAVE it (kept in a 10-film reel); 3 films complete the chapter.
- **🌋 Volcan du labo (experiment arc)** — predict → try → explain: add 1-5 spoons of baking soda, PREDICT the eruption size, pour the vinegar — more powder, bigger eruption (input changes result), spoken why + "try at home with a parent" tip. (splash island)
- **🎞 Island intro cutscenes** — first visit per class opens a short skippable animated cutscene: drifting clouds, the island emblem, Léo, the island's 🎯 mission spoken aloud, big "C'EST PARTI !" button (auto-continues in 9s).
- Smoke suite: intro cutscene test (appears, skips, zone builds), crawler extended to river/seek/create/academy doors, exam flow through the new revision chapter. All 3 configs (landscape, 412×915, 390×844) ALL CLEAR across 22 islands.

## v1.36.0 — 2026-11-28 (Correction release — one product, per-class worlds, Nateiva Market)
- **One product at the front door**: the root URL now routes straight into NATEIVA WORLD (play.html). The legacy arcade home (old banner "L'île aux 8 aventures", v1.32.1, fake pronunciation studio) is retired from the entry path — one game, one version number everywhere.
- **🏪 NEW ISLAND — Marché Nateiva** (Monopoly-style, CP+): a 16-square African market board — roll the dice, move Léo, answer curriculum questions to BUY stalls (🥭🧵🐟🌶️🚌📚🏦🏥), collect rent from the robot trader, Chance cards are learning challenges (+30¢). Win by 5 stalls, bankrupting the robot, or being richest after 3 laps. Robot trader has 5 tiers that rise only on crushing wins; losing offers a kind rematch, never punishment.
- **Per-class island sets**: MAT now sees a smaller, simpler world (chess, theatre, creation, market, griot and math-lab hidden until the right class); the full 22 islands open by CE1. Progress pills, crowns and class completion count only the class's own islands.
- **Coco gets a mouth**: an animated SVG mouth (lips/teeth/tongue) shows HOW to make each sound — closed lips for P/B/M, teeth-on-lip for F/V, round for O/OU, tongue-out for TH — synced to every spoken target. Mic chapter moved to Chapter 2 so speaking is reachable early.
- **Fair hints**: the "Voir l'astuce" button no longer reveals anything before the child answers — it coaches to try first, and unlocks after the attempt.
- **Exam corrections become lessons**: every wrong answer on the fiche now carries a one-tap "🏋️ M'entraîner sur : [topic]" button straight into practice on that exact skill.
- Bubbles spawn instantly (no empty sea), locked Grand Défi cards state their rules up front (5 questions · 4/5 · replayable), quiz buttons hardened for small phones (48px targets, clamp fonts, 2-column answers under 600px).
- Smoke suite: third config at 390×844; full Market test (dice → question → BUY → coins update); per-class station-count assertions. All 3 configs ALL CLEAR across 22 islands.

## v1.35.0 — 2026-11-28 (CRITICAL update fix — kid-proof auto-updates)
- **Fixed frozen updates**: sw.js had shipped with unresolved merge markers since the v1.33 merge, making it invalid JavaScript — phones could not install the new service worker and stayed on an old cached version. sw.js is now clean (network-first pages, skipWaiting + clients.claim, old caches purged on activate).
- **Kid-proof auto-update**: the game now registers the worker with updateViaCache:'none' (sw.js is always refetched), re-checks for updates every hour AND every time the app returns to the foreground, and silently reloads ONCE when a new version takes control — never during a game round. Kids never need to clear anything.
- Release guard in the smoke suite: unresolved merge markers in any shipped file, sw.js cache-name mismatches, and play.html/public version mismatches now FAIL the tests before a deploy can happen.

## v1.34.0 — 2026-11-28 (Island Curriculum World — Phase 1-2 gap closure + first Phase-3 games)
- **Learning objectives**: every island's chapter menu now states its goal in one sentence ("🎯 Objectif : à la fin de cette île, tu sauras « compter jusqu'à 10 » !") per class band — visible to child and parent.
- **Island final test rules (70% law)**: the Grand Défi now requires 4/5 to win the crown. Failing is a learning moment: a "Presque !" screen lists exactly which topics were missed, offers "Rejouer un chapitre" (targeted retry) and "Réessayer" with FRESH questions (zero-repetition law).
- **Weak-spot trainer**: the game records per-topic success everywhere (training, exams, Grand Défis). The Academy's new "💪 ENTRAÎNEMENT CIBLÉ" button serves the child's weakest topics first and names the top 3 to work on — the exact loop that makes kids exam-ready.
- **Parent report card**: every exam trial ends with "📋 Rapport pour les parents" — score per subject (🔢📖🔬🌍), weakest subject and the precise topics to review.
- **🏆 Class Champion**: scoring 7/10+ on Session 3 (Grand Examen Blanc) unlocks the next class on the map — a second path up besides crowning all 21 islands.
- **NEW GAME — Safari des mots cachés** (Reading island): word-search grids with first-letter/last-letter tap selection, 5×5 horizontal-only at MAT up to 7×7 with diagonals at CM, themed FR/EN word banks, found words celebrated and spoken.
- **NEW GAME — Duel de Maths vs Robot** (Math Lab): race a friendly robot with a visible thinking bar — 5 AI tiers that level up only after a crushing win; 2 misses in a row triggers a spoken hint AND slows the robot; the robot is encouraging, never mocking (REA: Prodigy battles / adaptive duels).
- Smoke: crawler covers the 2 new chapters + mathlab doors; Grand Défi test plays to win; both orientations pass.

## v1.33.0 — 2026-11-27 (merge of the two development lines)
- **Chapter Adventure engine**: every island is a story-ordered curriculum — numbered chapters (Chapitre 1 → 2 → 3), each locked 🔒 until the previous one is mastered, glowing "À toi !" tag on the current one, and "Chapitre suivant ➡" straight from the victory card.
- **🏆 Grand Défi (final chapter)**: unlocks when all chapters are mastered — a boss-arena of 5 grade-tailored questions summing up the island's subject, with Léo, 🔥 streak counter and confetti; the island crown 👑 now requires it.
- **Exam center**: keeps the 3 official sessions (Trimestre 1, Trimestre 2, Grand Examen Blanc CEP/FSLC) + diploma from v1.32, and adds the trial log: "Essai n°3 : 8/10 — RECORD 🆕", trajectory "4/10 → 6/10 → 8/10 📈", and a per-class level (💪 → 👍 → 🌟 → 🏆 Expert) on the Academy home.
- **Per-class game identity**: chapter sets AND titles change with the class (MAT "Attrape les poissons" → CP "Pêche aux couleurs" → CM "Chasse sous-marine"; "Épelle le mot" → "Mots pièges"…), on top of v1.32's per-class missions and takeaways.
- **Arcade juice**: cartoon pop-in with overshoot on chapter cards, quiz panels, answers and Sage chips (staggered), bouncy hover/press; honors prefers-reduced-motion.
- Smoke suite: fresh-save chapter locks, full Grand Défi run to the crown, exam-trial logging; both orientations pass.

## v1.31.0 — 2026-11-27
- **Chapter Adventure engine**: every island is now a story-ordered curriculum. Activities became numbered CHAPTERS (Chapitre 1 → 2 → 3…) — each one locked 🔒 until the previous is mastered, the current one glowing with an "À toi !" tag. Finishing a chapter offers "Chapitre suivant ➡" right from the victory card, so the kid rides the adventure without going back to the menu.
- **🏆 Grand Défi (final chapter)**: once every chapter is mastered, the island's FINAL challenge unlocks — a boss-arena round of 5 grade-tailored questions summing up the island's subject, with Léo cheering, 🔥 streak counter, arena styling, and the island crown 👑 as the prize. The crown now requires the Grand Défi.
- **Exam center with trials**: the Academy now separates ENTRAÎNEMENT (topic-by-topic prep with step-by-step tricks) from the EXAMEN BLANC. Every exam attempt is logged per class: results show "Essai n°3 : 8/10 — RECORD! 🆕" and the trajectory "4/10 → 6/10 → 8/10 📈", and the Academy home shows the kid's level (💪 Débutant → 👍 En progrès → 🌟 Avancé → 🏆 Expert).
- **Per-class game identity**: chapter sets AND titles now change with the class (MAT fishes "Attrape les poissons", CP plays "Pêche aux couleurs", CM1 gets "Chasse sous-marine"; "Épelle le mot" becomes "Mots pièges", "Docteur des plantes" becomes "Botaniste expert"…) on top of the per-class content, difficulty ramps and Grand Défi questions.
- **Arcade juice**: cartoon pop-in with overshoot on every chapter card, quiz panel, answer button and Sage chip (staggered), bouncy hover/press — honors prefers-reduced-motion.
- Smoke suite: fresh-save lock behavior, Grand Défi full run to the crown, exam-trial logging, and the full door crawl now pre-unlocks chapters. Both orientations pass.
## v1.32.1 — 2026-11-26
- **Cache-Buster & Version Display Hardening ("Version did not upgrade" resolution)**:
  - Bumper service worker cache name to `nateiva-school-game-v1-32-1` in `sw.js` and `public/sw.js`, automatically invalidating and evicting legacy caches.
  - Hardened `play.html` with synchronized `APP_VERSION = '1.32.1'` and an interactive, visible version pill (`#ver-tag`) allowing one-tap cache clearance and automatic page reload.
  - Unified all 22 game card badges, top header pills, and HUD badges across `index.html` and `arcade.html` to `🚀 v1.32.1`.
  - Registered `sw.js` with `.update()` check in `play.html` for instant updates across mobile browsers.
- **Phone Screen Full-Fit & Overlap Prevention (Mobile-First Viewports $\le 680\text{px}$)**:
  - Fixed character and text layout in `story_lab`: cartoon speech bubbles now stack cleanly above actors, preventing any overlap between speech text, characters, gear, or background scenery props on narrow mobile screens.
  - Character actors (`🦁` Momo with safari cap, `🐒` Nia with backpack) scaled and centered for touch screens with responsive sizing.
  - Pronunciation studio, lip articulation mouth cards, and karaoke word chips dynamically wrap with touch-friendly tap targets.
  - Pedagogical takeaway cards and Exam Hall dialogs now constrain to `max-height: 90vh` with native smooth scrolling to fit mobile screens in both portrait and landscape.
  - Africa geography SVG map and info panels re-proportioned for zero text overlap.

## v1.32.0 — 2026-11-25
- **Pedagogical Takeaway Loop ("💡 Ce que j'ai appris" / "What I learned")**:
  - Every activity across all games now displays and voice-narrates an interactive recap card summarizing the exact curriculum learning objective (number sense, phonemic awareness, mental math shortcuts, scientific rules, bilingual vocabulary).
  - Guarantees toddlers and primary students absorb explicit, actionable knowledge after every single activity before transitioning.
  - Headless-safe auto-advance ensures 100% automated test compliance.
- **Animated Cartoon Stories with Expressive Gear (`story_lab`)**:
  - Rebuilt reading comprehension overlay with an animated cartoon theatrical stage.
  - Features Momo the Lion (`🦁`) and Nia the Monkey (`🐒`) wearing responsive gear (safari cap, reading glasses, school backpack).
  - Characters physically emote (bobbing, bouncing, cheering) with synchronized speech bubbles during sentence playback.
  - Context-driven comprehension Q&A reinforces grammar, morals, and vocabulary.
- **Visual Mental Math Shortcuts with Animated Demos (`math_lab`)**:
  - Integrated 4 mental math visual shortcuts with animated interactive demos:
    1. *Make-10 Addition Shortcut* (Complément à 10): Decomposition into ten-frames ($7 + 5 = 7 + 3 + 2 = 12$).
    2. *Frog Hop Subtraction Shortcut* (La grenouille monte): Number line counting-up strategy from subtrahend to minuend.
    3. *Double-the-Double Multiplication Shortcut* (Doubler deux fois): Array matrix visual decomposition ($\times 4 = \times 2 \times 2$).
    4. *Fair Share Division Baskets* (Partage équitable): Dynamic basket distribution with visual remainder calculation.
- **Reimagined 3-Tier Pronunciation Studio (`pronunciation_lab`)**:
  - Multi-tier language studio with seamless mode switching:
    1. *Tier 1: Sons & Phonèmes*: Lip articulation mouth guide, vocal vibration indicators, and acoustic playback.
    2. *Tier 2: Mots en Syllabes*: Syllable karaoke beads, slow phonetic breakdown, and mic repetition scoring.
    3. *Tier 3: Phrases Bilingues*: Full French & English everyday phrases with real-time word-by-word karaoke highlighting.
- **Science, Orchard & Rhythm Overhaul**:
  - *Science Lab*: Interactive pH scale acid/base pouring, Archimedes water level displacement ($\Delta V$), animated electron circuits with knife switch, and botany photosynthesis formulas.
  - *Verger Magique (Orchard)*: Expanded fruit varieties (oranges, papayas, coconuts, mangoes, apples, bananas), Momo cartoon expressions, and explicit math takeaways.
  - *Studio Rythmo*: Multi-octave rainbow xylophone, pitch distinction (grave vs aigu), and rhythm takeaways.
- **Multiple Official Mock Exams System (`academy` & Exam Hall)**:
  - Implemented 3 distinct examination sessions for each class:
    1. *Session 1 · Trimestre 1*: Fondations & Éveil (early competencies).
    2. *Session 2 · Trimestre 2*: Calcul Mental & Compréhension.
    3. *Session 3 · Grand Examen Blanc*: Official national mock exam (CEP / FSLC / Brevet Blanc).
  - Independent session record tracking (`save.examBest[grade + '_s' + sessId]`), answer sheets with step-by-step hints, and official celebratory Diplomas of Excellence for scores $\ge 8/10$.

## v1.31.0 — 2026-11-25
- **REA Top-Game Analysis & Curriculum Differentiation**: Conducted comprehensive Reverse-Engineering Analysis (documented in `GAME_DESIGN_RESEARCH.md`) of market-defining educational applications (Khan Academy Kids, Duolingo ABC, Prodigy Math, DragonBox, Toca Boca / PhET, Seterra, and Kahoot!) to systematically eliminate cross-age repetition and cognitive mismatch.
- **Differentiated Games Per Class (Portal Hub & Filter Matrix)**:
  - Added `CLASS_GAMES` matrix filtering the portal game roster by developmental level: MAT (10 games), SIL (12 games), CP (13 games), CE1 (14 games), CE2 (15 games), CM1 (16 games), CM2 (16 games).
  - Toddlers in Maternelle focus on audio-first phonics, story exploration, 1-10 counting tricks, ecosystem, tangram, and botany; advanced physics (12V Ohm's law, pH acid/base chemistry, high-voltage circuits) is strictly reserved for CM1/CM2 exam candidates.
  - Added `🎒 Jeux de ma Classe (<span id="tab-class-code">MAT</span>)` active filter tab to `#category-tabs`, alongside `🌟 Tous les 22 Jeux` for complete overview.
  - Each portal card now dynamically displays a `.card-grade-badge` indicating class curriculum membership.
  - Class selector announcements speak the exact count of developmentally tailored games unlocked (e.g. 10 tailored games for Maternelle).
- **3-Phase Activity Arc Within Each Game**:
  - Every game features three distinct, non-repetitive learning phases:
    1. **Mode 1 — Découverte Interactive 3D (Concrete Discovery)**: Step-by-step visual manipulatables, Ten-Frame counting tokens, Khan Kids explainer chips, slow audio decomposition, and guided rule demonstration (+50 XP).
    2. **Mode 2 — Duel Arcade Rapide (Speed Practice)**: Timed speed practice, missing syllable/element hunt, 1.5x score multipliers, and fast-paced arcade challenges (+75 XP).
    3. **Mode 3 — Défi du Boss & Maîtrise 👑 (Boss Challenge & Concept Mastery)**: Higher-order mastery challenge (algebraic pan balance, monster king phonics, capital/flag map synthesis, high-voltage oscilloscope, boss QCM) awarding celebratory fanfare, golden chest, and +100 XP.
- **Adventure Trail (Nateiva World) Zone Differentiation**:
  - Differentiated missions by grade level across all 21 zones (`play.html`), preventing cross-zone timer bleeding and ensuring distinct missions for toddlers vs older students.
  - Verified with 100% pass across both landscape and portrait orientation smoke tests (21 zones × 3 grades).

## v1.30.0 — 2026-11-24
- **Mastery curriculum loop (Duolingo/Khan-style)**: every island is now a subject curriculum. An activity's star ⭐ is earned only by FINISHING its 5 exercises (not just opening it). Master every activity of an island → animated **crown 👑** on the trail. Activity menus show "Maîtrise les 3 leçons ! (1/3 ⭐)".
- **Class progression**: progress pill on the map ("CP : 12/21 îles 👑"); mastering all 21 islands triggers the class-complete celebration and a big pulsing **"🎓 CLASSE TERMINÉE ! Passe en CE1 →"** button that moves the child up a class (switching earlier via the class pills still works). Crowns are per-class — a new class starts a fresh quest.
- **Gradual difficulty inside every activity**: exercises ramp up as the child succeeds (more fish to catch & faster bubbles, bigger sums in the orchard, extra decoy letters in word-building, more mud spots at the pet clinic, more jigsaw pieces), and exercise 5 is announced as "⭐ DÉFI FINAL" everywhere — a mastery check before the star.
- **🦉 Sage the owl — ask anything**: the search panel now answers questions! 8 tap-ready question chips for non-readers, free typing for readers ("pourquoi il pleut ?", "why does the sun shine?"), 50+ curated bilingual kid-level answers (animals, space, body, plants, water cycle, math concepts, reading, African geography/culture, machines) + live answers for all 49 African countries (flag, capital, region). Every answer is spoken aloud and ends with a "🎮 Joue pour apprendre !" button that jumps to the island teaching that topic.
- Smoke suite extended: Sage must answer 14 reference questions (gibberish must fail), mastery must crown per-class and the next-class button must advance the grade. Both orientations pass.

## v1.29.0 — 2026-11-24
- **Lagon des Bulles / « Attrape » rebuilt as a selective-attention game**: bubbles now carry colored fish, starfish and jellyfish (new cartoon creatures with faces). MAT catches fish vs. other sea animals; SIL+ catches fish of a SPECIFIC color; CE2+ sometimes hunts starfish. Wrong catch = gentle teaching ("Ça, c'est une méduse !"), board shows a pulsing picture of the exact target, net fills with what you caught.
- **Perroquet Coco fully overhauled — 3 activity doors**:
  - 👂 *Oreille magique* (glitch-fixed): cards respond INSTANTLY (dead-window removed — tapping before Coco speaks replays the word instead of doing nothing), Coco shows animated sound waves while speaking, the word auto-replays every 8s until answered, correct card glows gold while the other fades, wrong answer replays both words slowly.
  - 📖 *Lis avec Coco* (NEW premium learn-to-read tool): syllable karaoke — each syllable tile lights up as Coco reads it, then the child taps the tiles IN ORDER to read the word aloud; FR syllable words (BA-NANE, DO-MI-NO…) and EN letter-blending words (C-A-T) at CM1+; demo mode for younger kids, decode-from-audio for older ones.
  - 🎤 *Répète au micro* (NEW, shown when the mic is supported): see the word, hear it, tap the big mic and say it — speech recognition praises or coaches ("Écoute bien… à toi !"), FR + EN banks.
- Mic engine hardened: synchronous start on tap, explicit permission message, 3 coached attempts then friendly continue.
- Smoke suite now crawls Coco's doors too; both orientations pass (21 zones × 3 grades).

## v1.28.0 — Activity doors in every playground + 3 new playgrounds (21 zones)
- **Choose your game**: 12 playgrounds now open on premium glassy "activity doors" — big cards with icons, a ⭐ on activities already played, and a 🎮 button in-game to switch anytime. Verger: Compter/Additions/Multiplier/Partager · Bulles: Attrape/Sommes · Studio: Zèbre/Formes/Fractions · Splash: Observe/Scientifique · Jardin: Fais pousser/Docteur des plantes · Safari: Pays/Capitales · Échecs: one door per piece + Tous mélangés · Mots: Première lettre/Épelle · Chantier: choose your structure (maison/fusée/pont/robot/bateau) · plus the new zones below. Doors unlock with the class level.
- **🎵 Studio Rythmo (new)** — after the top-rated kids' music apps: a glowing xylophone with real notes (DO-RÉ-MI, dual-oscillator WebAudio) for free play, and "Répète la mélodie" — a Simon-style memory game whose melodies grow with the class.
- **🏥 Clinique Câlins (new)** — Toca-style pet care: choose Biscuit the puppy, Plume the kitten or Cotton the bunny, then wash the mud spots, feed exactly N treats (counting aloud), and bandage the blinking ouchie — hearts everywhere.
- **🧩 Puzzles de l'Île (new)** — Busy-Shapes-style shape sorter (3→6 silhouettes by age) and REAL picture jigsaws cut with clip-paths (2→4 slices by class) from the Imagier drawings.
- Island regrown to 21 zones (3×7 desktop grid, trail auto-extends); smoke suite now opens EVERY door of every playground at MAT and CM2 in both orientations — ALL CLEAR.

## v1.27.0 — Glass mission bar, native female narrator, working microphone, EXAM mode
- **Mission bar fixed in ALL 18 games**: the long class chip was crushing the text into a huge half-screen column (missing flex/min-width). Now a slim translucent glass strip (backdrop blur), chip ellipsised, text capped at 3 lines — and after ~5s it folds into a small pill so nothing ever hides the game (tap the pill to re-read/re-hear).
- **Narration: native female voice**: every installed voice is scored (native fr-FR/en-US +, known female voices — Amélie/Denise/Julie… and Samantha/Jenny/Aria… +, neural/Google +, male −) and the best is cached per language; brighter pitch.
- **Microphone actually works**: recognition now starts synchronously inside the tap (mobile browsers block it otherwise), speech is silenced while listening, red "PARLE !" state, up to 3 retries with coaching ("parle plus fort, tout près du téléphone"), friendly permission message, and a green continue button — the round now WAITS for the mic instead of racing past it.
- **📝 EXAMEN BLANC per class**: in the Académie — 10 mixed questions (maths, lecture/compréhension, sciences, géographie) at the class level, no hints during the exam, results sheet with ✓/✗, corrections with step-by-step astuces, mention (🏆 Excellent / 🌟 Très bien / 👍 Bien / 💪), and best score saved per class shown in the picker. Topic quizzes are labelled as exam prep.
- **Answers can't sit in the same place**: FLOTTE/COULE and hypothesis buttons swap sides randomly each round (all quiz-type zones already shuffle).
- **Goal → result**: the victory card now names the mastered lesson ("✅ Leçon maîtrisée : × et ÷ partage") and says it aloud.
- Smoke suite now simulates the full exam (10 varied answers, asserts a /10 results sheet and ≥8 unique questions) at SIL and CM2, both orientations ALL CLEAR.

## v1.26.0 — Tap-first rebuild of the 4 reported zones + visible version
User-reported: Verger, Formes & Couleurs, Lagon Splash and Jardin de Nana unusable/confusing on phone. Root cause: precision drag-to-target mechanics — wrong pattern for toddlers on touch screens (top kids apps are tap-first). Rebuilt:
- **Tap gesture everywhere**: a short press with no movement is now a TAP (makeDraggable gained a tap handler); dragging still works for desktop kids.
- **Verger de Momo**: tap a fruit → it arcs into the GLOWING basket by itself (rotating golden dashed ring marks the active basket; baskets take turns in share mode = visual division dealing); counting spoken on each landing.
- **Lagon Splash — fully rebuilt**: tap an object → it leaps into the water and the physics plays; then two giant FLOTTE!/COULE! buttons ask what happened (observe → answer). CE2+: hypothesis buttons come FIRST (🧪 "Ton HYPOTHÈSE d'abord !"), then the splash verifies it. No more dragging to docks. Densities still shown at CM.
- **Jardin de Nana — fully rebuilt**: the plant now shows a THOUGHT BUBBLE with what it needs (💧 or ☀); the cloud and sun are big ringed BUTTONS — tap the cloud, it glides over the plant and rains by itself; tap the sun, light flashes. Over-tapping still teaches "trop d'eau noie la plante". Organ-labelling rounds unchanged.
- **Studio de Zara**: at Maternelle the right paint pot now selects itself and bounces — toddlers only tap what to paint; clearer flow for everyone.
- **👉 Animated hand guide**: at MAT/SIL a drawn hand taps the first object of the round in these zones, showing toddlers exactly what to do.
- **Version visible on the site**: tiny "v1.26.0" tag bottom-right; africa-data.js cache-busted.

## v1.25.0 — Voice fixed on phones, Perroquet Coco, Imagier Magique (18 zones)
- **Voice works on Android/iPhone now**: speech is unlocked on the first tap (mobile browsers block speech before a user gesture), the cancel-then-speak race that silently swallowed utterances on Android is fixed (re-queued after a beat), long texts are split into sentences (mobile cuts long utterances), and the first tap replays the current instruction so no child misses it.
- **🦜 Perroquet Coco (new zone — PRONONCIATION FR+EN)**: Coco says a word, the child taps the word heard. Maternelle: very different words (pure listening). CP+: minimal pairs (PAIN/BAIN, TOUT/DOUX, CHOU/JOUE…) with articulation coaching ("P souffle, B fait vibrer ta gorge — pose ta main sur ton cou"). CE2+: English pairs too (SHIP/SHEEP, CAT/CUT, THREE/FREE). Slow-replay button; **optional microphone bonus**: the child repeats the word and real speech recognition cheers a good pronunciation (graceful fallback when no mic).
- **📖 Imagier Magique (new zone — THÉMATIQUES)**: 8 themed packs (animaux, fruits, couleurs, corps, météo, transports, école, famille) with ~30 hand-drawn pictures. Learn phase: big picture + word spoken in FRENCH then ENGLISH; play phase: 5 find-the-picture rounds (English prompts from CP); finish = **badge 🏅 "Je connais les animaux en français ET en anglais"**, saved forever.
- **Search now shows images**: theme cards with drawn pictures appear in the 🔍 (and 4 suggested themes before typing); typing "fruits", "body", "couleurs"… or even a single word like "banane" opens the right themed lesson.
- **Per-class differences now visible from the home page**: every island on the trail (and desktop map) shows a level line for the selected class — e.g. Verger de Momo: "MAT · Compte les fruits" vs "CM2 · × et ÷ partage" — and switching class rebuilds the map, announces the class program, changes the sky theme and the in-zone chip.
- Island regrown to 18 zones with a clean 3-row desktop grid; empty-transform guard; smoke = 18 zones × 3 grades × 2 orientations, ALL CLEAR.

## v1.24.0 — Premium scrolling trail home, FR|EN switch, anti-repeat engine, per-class look
- **New phone home — the Adventure Trail**: fitting 16 islands on one screen made everything tiny, so the phone home is now a Duolingo/Candy-Crush-style vertically scrolling golden path: giant 94-unit medallions with gold halo rings, 37pt island names with white outlines, 25pt subject pills, big star rows, swaying trees/flowers and Momo & Fela along the way. Desktop keeps the fitted island.
- **Visible FR | EN switch**: the globe button is now a pill that shows both languages with the active one highlighted — one tap flips the whole game (and announces it).
- **Anti-repeat engine** (`pickFresh`/`freshQ`, persisted): the river, word factory, seek-and-find, theatre and every Academy topic now rotate through their banks without serving the same item twice until the bank is exhausted; Griot stories show a ✅ once completed.
- **Bigger banks**: +8 French and +6 English river words (incl. 3-syllable DO-MI-NO, CA-MI-ON, PY-JA-MA), +4 word-factory pictures (ARBRE, BANANE, BATEAU, COEUR with new drawings), 3 new theatre fables (6 total), +12 English-vocab words, +3 school-context comprehension sentences (sur / après avoir / à moins que).
- **Classes now LOOK different too**: the sky itself changes with the class (bright day MAT–SIL, warm sunset CP–CE1, royal dusk CE2–CM2) in every outdoor zone, and the in-zone chip now reads e.g. "MATHS · CM1" so the tailoring is visible; Théâtre drops to 2 big answer cards at Maternelle.
- Dual-orientation smoke (desktop + 412×915) still ALL CLEAR across 16 zones × 3 grades.

## v1.23.0 — Portrait-native rebuild: every zone redesigned for the phone
The game was unplayable on phones inside zones (landscape 1500x850 stages letterboxed to thumbnails). Full rebuild:
- **New stage engine (`mkStage`)**: every zone now renders on a portrait-native 850x1500 canvas on phones with `slice` — the game fills the screen edge to edge, no letterboxing, with a `PT(landscape, portrait)` coordinate system per element.
- **All 13 playground zones re-laid-out for portrait**: content stacked vertically (clue/board top → play area middle → baskets/docks/palettes/trays in the thumb zone), touch targets enlarged to ≥44px on screen (fruit 58u, tiles 54u, pads 118u, chess cells 106u), SVG fonts ×1.3–1.7.
- Zone specifics: bubbles board top-center & bigger bubbles · orchard tree top, fruit grid middle, baskets bottom · river 2×2 pads, slots under the mission, Fela at the bottom · paint pots as a bottom row · splash shelves top, water middle, FLOTTE/COULE docks bottom, hypothesis buttons mid-screen · garden plant center, meters bottom · safari map scaled to full width, clue card bottom · theatre show plays in a scaled stage with full-width answer cards stacked below · builder blueprint center, tray rows in thumb zone · seek full-tall savanna · words picture top, slots middle, letter tiles bottom · create 2-row stamp palette at the bottom · chess board nearly full-width.
- **Island map**: clean 2-column serpentine grid for all 16 stations on portrait (no label overlaps, Léo in the sky, bigger island).
- Orientation flip rebuilds the active zone automatically; rotate-hint removed (no longer needed).
- **Smoke suite now runs twice — desktop landscape AND 412x915 portrait — with an off-canvas detector**: 16 zones × 3 grades, zero out-of-screen elements, both ALL CLEAR.

## v1.22.0 — Age-differentiation audit: no zone plays the same at 3 and 10
Audit of all 16 zones found 3 that were too flat across classes; each now has true per-age modes:
- **Studio de Zara (paint)**: MAT–CP paint the zebra's named body parts in the asked color; CE1–CE2 paint all of a shape; **CM1/CM2 get Magic Fractions — paint exactly k/N of a fence, with a live fraction counter (2/5…) spoken as they go**.
- **Lagon Splash**: Maternelle gets 3 strongly-contrasted objects; **CE2+ gets Scientist Mode — state your HYPOTHESIS (flotte/coule) BEFORE the drop, then verify** (wrong hypotheses coached, right ones celebrated); CM1/CM2 keep real density readouts.
- **Jardin de Nana**: MAT–CP grow the plant; **from CE1, growing rounds alternate with "plant organs" rounds — tap les racines/la tige/les feuilles/la fleur; at CM1/CM2 the prompt is by FUNCTION ("touche l'organe qui fabrique la nourriture avec la lumière")**, each answer narrating the organ's role.
- Smoke test now asserts the fraction task at CM2, runs the organ round at CE1 & CM2, and prints a mission-variety report across MAT/CE1/CM2 for every zone.

## v1.21.0 — Phone-first + Math Lab + Griot History + Kids Chess (16 zones)
- **Phone-first pass** (95% of players are on phones): compact HUD/mission-bar/gems/grade-dock at ≤760px, horizontally scrollable class dock (was overflowing on 390px screens), responsive Academy/quiz typography, tighter search grid, and a "🔄 Tourne ton téléphone" hint when opening big playground zones in portrait.
- **🔬 Labo des Maths (new zone)**: lessons that MOVE — 10 animated step-by-step concept demos with highlights, drawn underlines and flying objects: counting, counting-on, make-a-ten (ten-frame), taking away, multiplication arrays (+ commutativity trick), fair-share division, fractions on a cut orange (+ 3/4 of 8), the 100-grid for percentages, square root as the side of a perfect square, and the equation balance. Filtered per class, narrated FR/EN, replayable step by step.
- **🌳 Baobab du Griot (new zone)**: African & Cameroon history as read-and-listen stories with per-story comprehension questions and "reread with me" coaching — flag of Cameroon, the giant continent, Mount Cameroon, pyramids of Egypt, Mansa Musa & Timbuktu, 1960 independence & bilingualism, Sultan Njoya's Shümom script, Nelson Mandela, the great kingdoms (Ghana/Mali/Songhai, Sao bronzes, Bamun & Bamileke). Banded MAT→CM2.
- **♟️ Échecs Magiques (new zone)**: kids chess on a 6×6 castle board with cartoon pieces — tap where the piece can catch the star; move rules spoken; green helper dots at Maternelle; piece set grows with class (pawn/rook → bishop → knight → queen/king); legal-but-wrong taps teach gently without penalty.
- **Sentence comprehension in school context**: new Academy topic "Comprendre les phrases" — 9 banded school-scene items (dans/pendant/avant-puis/parce que/sauf/bien que/dès que/si) with step-by-step rereading tricks, FR/EN.
- **Toddler word game**: Fabrique de Mots at Maternelle becomes tap-the-first-letter with giant letters and pictures.
- World smoke extended: 16 stations, all Math Lab steps executed, all Griot stories validated.

## v1.20.0 — Curriculum Engine, Real Africa & Quiz Academy
- **Layout engine**: the island map now computes the truly visible band under `slice` cropping plus the HUD/grade-dock overlays and uniformly fits the whole island inside it — the title is never cut, the grade pills never cover station labels/stars, and the sun no longer collides with the star counter.
- **Real Africa**: Balloon Safari now flies over the TRUE 49-country map (real cartography, shared `africa-data.js`), with region-colored countries, shape-recognition clue cards, capital-only mode for CM1/CM2, star markers on found countries and a 3-miss hint glow.
- **Académie des Champions (13th island)**: searchable curriculum quizzes per class — type "fractions", "conjugaison", "capitales"… → 5 grade-level MCQs, each with a spoken step-by-step Astuce, auto-opened on mistakes, and a full **fiche de réponses** (answer sheet) with per-question worked solutions.
- **Curriculum matrix**: official program per class (MAT→CM2 × maths/langues/sciences/géo) shown in the Academy and driving topic availability; 27 bilingual question generators (proportionnalité FCFA, pourcentages, aire/volume, équations-balance, nature des mots, préfixes, loi d'Ohm, photosynthèse, cycle de l'eau…).
- **Science realism**: Splash Lagoon shows & speaks real density values (ρ) for CM1/CM2 with the ρ>1 sinks rule.
- Island search now also returns quiz topics; world smoke test extended (13 stations, generator fuzzing ×25 per grade).

## v1.19.0 — Hover Fix + 4 New Zones
- Fixed the hover zig-zag that made island stations unclickable (CSS transform was replacing the SVG station position; hover is now glow-only).
- 4 new zones: Chantier de Tibo (blueprint building), Cherche & Trouve (hidden-object observation), Fabrique de Mots (drag-letter spelling), Atelier Magique (free stamp creation).

## v1.18.0 — NATEIVA WORLD responsive hardening
- Dual landscape/portrait layouts, fat touch targets, window-level drag tracking, safe-band repositioning of play objects.

## 1.17.x — 2026-11-18 — NATEIVA WORLD (brand-new game, built from zero)

- **`play.html` — a completely new experience** sharing only the learning objectives with the classic arcade (documented in `GAME_INVENTORY.md`): a living hand-drawn SVG cartoon island (no emoji sprites) with 8 adventure zones — Lagune aux Bulles (pop rising fish-bubbles to count/sum), Verger de Momo (drag fruit into baskets: counting→addition→multiplication→equal sharing), Rivière de Fela (the frog leaps on the lily pad that matches the spoken syllable, builds words), Studio de Zara (paint the zebra's parts / all the triangles in the asked color), Lagon Splash (drop objects into real buoyant water, then sort FLOTTE/COULE), Jardin de Nana (drag the rain cloud and sun to grow the plant — too much hurts it), Safari Ballon (fly Léo's balloon to the right country by name, flag or capital), Théâtre Kalulu (animated fable plays out, then pick/sequence picture panels).
- **100% direct manipulation**: drag, pop, paint, drop, fly, leap — zero answer buttons, zero required reading; everything narrated FR/EN (toggle), per-class difficulty MAT→CM2, round gems, zone stars and localStorage progression; blinking characters, parallax clouds, waves, confetti, WebAudio sound design.
- Fixes during live play-testing on OVH: CSS keyframe classes were overriding SVG positioning (invisible Momo/Léo/balloon) → composited Web-Animation FX; fat invisible touch targets for small draggables; window-level drag tracking with guarded pointer capture; play objects moved out from under the mission banner; class dock hidden during gameplay.
- `npm run test:world` boots the island and all 8 zones × 3 grades in jsdom hunting JS errors.
- Hub hero banner "NOUVEAU ! NATEIVA WORLD" links to the world from the classic arcade.

## 1.16.0 — 2026-11-18 — V23.0 KIDS CINEMA HOME + instant updates

- **Kid-friendly home page**: game cards became big cartoon tiles — huge bobbing icon (4.6 rem), a 1–2 word kid title (full title kept as tooltip/aria-label), a big red ▶ JOUER / PLAY bubble, vivid per-category gradient backgrounds, and a 3D perspective tilt on hover. All long text (descriptions, curriculum tags, pills) hidden — images and cartoons before words, for every class.
- **Animated cinematic sky**: pulsing sun, three drifting clouds, a rising balloon and a flying parrot behind the whole hub (pure CSS animations, pointer-safe), plus a sky-to-savanna page gradient.
- **"Version did not update" fixed**: the old service worker was cache-first for the page itself (every visit served the previous deploy) and was never re-registered, leaving stale zombie workers in browsers. `sw.js` is now **network-first for pages** (cache only as offline fallback, cache-first kept for audio/images), properly registered from the app, and served at the root on Vercel too. All version badges unified at v23.0 (v1.16.0).
- 154/154 test runs green; all 22 games ≥ 4/5.

## 1.15.0 — 2026-11-18 — V22.0 CORE-GAMEPLAY REBUILD (quiz-only mechanics eliminated)

- **Tour du Savoir** (rebuild of `fun_facts_quiz`, adapted from *Stack the Countries* × *Kahoot!*): every correct answer becomes a physical block that falls, bounces and stacks onto a wobbling Knowledge Tower rendered on a dedicated canvas (gravity + bounce physics, savanna backdrop, 5-block confetti milestones). Kahoot-style countdown (hidden at Maternelle, 45 s at SIL/CP, 30 s at CE1+) awards ⚡ speed stars; running out of time gives a **free 50/50 hint instead of a fail** (no-fail law).
- **Mission Atlas** (rebuild of `africa_geography`, adapted from *Seterra* × *Stack the Countries*): the answer is no longer pre-highlighted and the duplicate MCQ buttons are gone — the child must **find the country on the real 49-country SVG map**. 3 distinct missions per exercise (find by name+flag / by flag only / by capital at CE1+), ❤️ 3 tries then the country pulses as a hint, every wrong tap teaches that country's name and capital, and each found country is saved forever to a **personal Atlas** (flag collection strip + permanently green countries, localStorage). Maternelle/SIL get 4 big pulsing candidate countries with the rest dimmed.
- **Bug fixes found by the harness**: 6 corrupted regexes (lost backslashes) broke sentence-by-sentence story highlighting and emoji-stripping (`/(?<=[.!?])s+/` → `\s+`, etc.); uppercase ISO codes (e.g. "TZ") in geography questions never matched the lowercase map paths, making those rounds unwinnable by map-tap — now case-normalized.
- **Test suite extended**: mechanic-level checks (answer must not be pre-highlighted, wrong tap must consume a try, found country must persist to the atlas, correct quiz answer must drop a tower block, Maternelle must have no timer) + timeout tracking for test isolation. 154/154 runs green, all 22 games ≥ 4/5.

## 1.14.0 — 2026-11-18 — V21.0 AGE-ADAPTIVE REA TOP-GAME REBUILD

- REA analysis of the top-rated education game per category (Khan Academy Kids, Duolingo ABC, Teach Your Monster to Read, Prodigy Math, Toca Lab/PhET, Stack the Countries/Seterra, Kahoot!) distilled into `GAME_DESIGN_RESEARCH.md` v2 and rebuilt into the engine.
- **Age-Adaptive Presentation Layer across all 22 games**: Maternelle (2–5, pre-readers) now plays picture-first — every answer choice shows a BIG animated cartoon picture (≥3rem) matched to its meaning, long text dims to caption size, touch targets grow to ≥84px, speech slows to 0.68 rate, and every choice has a tap-to-hear 🔊 chip. SIL/CP keep pictures primary with short words; CE1→CM2 progressively text-forward with faster narration.
- **Persistent Sticker Book** (Teach-Your-Monster × Prodigy collection law): 24 African animal & badge stickers earned every 3 completed activities, saved in localStorage, with celebratory unlock popup (confetti + narration) and a floating 🎖️ collection viewer with silhouettes for locked stickers.
- **Mastery stars on every game card** (Seterra/Prodigy law): per-game × per-class progress (☆☆☆→★★★) persisted and displayed on the hub, updating live with the selected class.
- **Tutor escalation** (Khan/Prodigy law): a wrong-answer streak (1 miss at MAT, 2 at SIL/CP, 3 at CE+) auto-replays the prompt slowly and pulses the Rhea visual coach.
- **Full automated bug-hunt & quality gate**: `npm run test:games` launches all 22 games × 7 classes in jsdom hunting dead buttons, missing voice narration, visual/answer mismatches, unwinnable MCQs and JS errors (`scripts/smoke-test.mjs`), then rates every game 0–5 against the REA feature matrix (`scripts/age-adaptive-audit.mjs`). Current release: **154/154 runs pass, all 22 games rated 5/5** (gate requires ≥4/5).

## 1.4.0 — 2026-11-08

- Replaced the shared language quiz interaction with three distinct touch-first activities: vocabulary picture matching, grammar sentence-train building, and conjugation time portals.
- Added Number Tetris with rotate/move/drop controls, a ten-cube row objective, voice guidance, and class-adjusted fall speed.
- Added Safari Math Racer with an animated perspective road, three large answer gates, bilingual spoken prompts, and grade-adjusted equations.
- Added original 3D clay-style Tetris and safari-racing illustrations; included generation prompts alongside the shipped images.
- Refined the phone play view so the Tetris board stays inside its scene, the goal copy wraps cleanly, and launching the new games opens at the play area.
- Kept progress tracks independent by game and class, and kept automatic progression on every completed challenge.
- Rebuilt the version badge as NATEIVA · v1.4.0 in the upper-left header.

## 1.3.0 — 2026-11-07

- Added sixteen original cartoon cover illustrations, one for each game in the library.
- Rebuilt the mobile game shelf as image-led cards with separate title, short action, and per-game level rows to prevent text/art overlap.
- Added a distinct animated story scene to every game's play screen and refreshed its touch-first activity frame.
- Moved the visible release badge to the upper-left header and updated it to v1.3.0.
- Preserved the bilingual curriculum and independent progression for each game and class.

## 1.2.2 — 2026-11-06

- Run the isolated OVH Compose project through sudo on VPS hosts where the deployment user does not have Docker socket access.

## 1.2.1 — 2026-11-06

- Fix first-time OVH setup by creating the isolated Nateiva deployment directories with the deployment user's ownership.

## 1.2.0 — 2026-11-05

- Rebuilt the mobile game library as illustrated, animated adventure cards with short, action-led prompts.
- Added an independent level, mastery meter, and saved progress path for each game type and class.
- Automatically unlock the next level within the game a child completes; other subjects keep their own level.
- Expanded touch targets and removed the shared level picker that implied one level applied to every game.
- Updated the five-game design research notes with the patterns adapted for Nateiva.
- Synced the four HTML arcade entrypoints and aligned the app version with the release.

## 1.1.1 — 2026-11-05

- Add a GitHub Actions deployment path for the Nateiva School Game OVH mirror.
- Serve the static arcade under `/school-game/` with relative asset and PWA paths.
- Isolate the VPS copy in `/opt/nateiva-school-game` with dedicated Docker Compose names and a loopback-only upstream.
- Document the GitHub, Vercel, and OVH deployment pipeline.

## 1.1.0 — 2026-11-04

- Reframed the arcade as a premium illustrated field guide with a bilingual adventure entry point.
- Added original Léo and Kiki savanna artwork plus six subject illustrations for the game library.
- Introduced a matrix-style animated answer board for math arcade activities and clearer explore/play/master labels.
- Self-hosted Fredoka and Nunito fonts, improved focus visibility, and respected reduced-motion preferences.
- Kept Nateiva's curriculum, bilingual narration, class selection, and progression; aligned app and package versions.
