# OWNER ASKS — what Noah personally asked for (Natclass / Nateiva School Game)

Set Dec 6, 2026. **Rule: every builder brief, tester brief and test report for this project
carries this section, and the tester checks each item one by one. A test that does not
check the owner's own asks is incomplete.**

| # | Owner ask | Status in build | Where |
|---|---|---|---|
| 1 | Demos teach as if the child knows NOTHING — granular, step-by-step; visuals simple, ANIMATED and NARRATED in sync (numbered steps 1-2-3 highlighted as they happen, a beat between steps); slow warm native narration; demos skippable | ✅ v1.56–1.63 | `demoIntro` 3D stage + `blockSolve` step strip; tap-advance = the beat; ⏭ Passer everywhere |
| 2 | THE MISS LAW stays PURE: on a miss the child chooses see-how / skip / retry — never forced, no automatic two-miss backstop | ✅ v1.63 | `missChoice()` wired in Grand Défi race and Théâtre; the two-miss auto-reveal was removed |
| 3 | No repeated game MECHANICS across classes; teaching TOOLS (number line, ten-frame, part-whole bar, step-strip) may recur | ✅ law + burn-down | Door-differentiation law in suite; `docs/GAME-MATRIX.md` burn-down; tools in `drawTool()` recur by design |
| 4 | Questions impossible to answer by memorisation (generated/varied; no repeat inside one run) | ✅ | `freshQ` generators + per-run seen-set dedupe |
| 5 | Companion picked and NAMED by the child; steps back in CE2–CM2 | ✅ v1.63 | `companionPick()` (4 friends + name); demos draw the chosen friend, smaller and unnamed from d≥4 |
| 6 | Every island ends with a SUM-UP; every class ends with a FINAL EXAM | ✅ | Grand Défi win sheet opens with "📜 Tu sais maintenant :" topic recap; Académie Session 3 = class exam (class-correct names) |
| 7 | Parent access by code; codes globally unique with a CHECK DIGIT and no near-twins — a typo can never open another child | ✅ family code; ◻ school bulk-send | `SYNC.mkCode/okCode`: 10-char code, last char = check digit (mod-32 polynomial); 4,000 simulated single-letter typos → 0 false accepts. Bulk send by school + 2-min visual guide: needs the NATEIVA Learn school backend — open |
| 8 | Results year over year per subject (ASER-style) | ◻ partial | Per-subject mastery + exam history per class exist in Parent Space; year-over-year archive needs the sync backend history — open |
| 9 | No overflow/overlap on 250px phones, tablets, laptops AND desktops ("screen-size adaptive"); check ALL games at ALL levels | ✅ v1.73 | Adaptive game frame + `scripts/all-games.mjs`: 10 screen shapes × MAT→CM2 × all 446 activities, laws VIS/BAND/BOX/OVER/DUP/DEMO/FLOW (`docs/TEST-LAWS.md`) |
| 10 | A BACK button in every game | ✅ v1.73 | ⬅ in the HUD of every game (chapters → map) + phone/browser back gesture; the old 📚 button was hidden under the companion chip |
| 11 | Demos must show the RIGHT exercise, with a top visual 3D teaching method for kids who struggle | ✅ v1.73 | `actDemo()`: one worked example per activity (~70), same exercise type and class numbers, 3D blocks, ring + hand on each step's focus; auto-plays on first visit of each activity |
| 12 | Never restart a game after the activity is complete | ✅ v1.73 | `zoneComplete` idempotent + scene freeze; ✕ goes to chapters; next chapter can never be the same one (FLOW law) |
| 13 | Replace Studio Rythmo with vocabulary, grammar and definitions games vs an opponent, try again, FR + EN | ✅ v1.73 | **Arène des Mots** vs Kiko: tug-of-war (vocab), kart race by drag-and-drop (grammar), steal board (definitions); rematch on loss |
| 14 | Replace the biscuit game with a drag-and-place money strategy game vs an opponent who takes money | ✅ v1.73 | **Champs de Kofi** vs Bouki the hyena: plant / guard dogs / market prices + 50 % raids; 3 seasons; rematch |
| 15 | Coding game: type code, see it build, play to animate a mini cartoon | ✅ v1.73 | **Studio Code-Cartoon**: typed FR/EN commands, live build, ▶ animation, loops, friendly "did you mean…?" |
| 16 | Help kids with Spanish, German and Chinese | ✅ v1.73 | **Tour du Monde des Langues**: learn-first cards + passport duel vs Zazou, native neural voices es-ES / de-DE / zh-CN (pinyin shown) |
| 17 | Premium quality: harsh critique and fix until 9/10; no activity duplication | ✅ v1.73 | Screenshot critique loop at phone/fold/tablet/desktop; DUP law found and fixed 2 duplicates (MAT puzzles, safari capitals) |
| 18 | Match what children in France, Italy, Belgium, Switzerland, Spain, Canada and the US are taught; local class names; exercises per curriculum | ✅ v1.74 | **Country curriculum mode**: flag pill + picker, 9 curricula, local class names mapped by content (docs/CURRICULA.md); area + first fractions moved to band 4, tables extended to 12×12, *Mon pays* and the final mock exam follow the country; CURR gate checks 26 class anchors |
| 19 | The animation must follow the voice and show, in real time, step by step, what the child must do | ✅ v1.75 | **Voice-clocked lessons and demos**: narration is cut at its punctuation; each phrase fires its own picture action (Lola the ladybug walks each side as its length is said, numbers join the sum when spoken, demo parts pop on their phrase) and the phrase lights up (karaoke). LESS law SYNC check |
| 20 | Numbers overshadowed; demo must match the exercise (triangle in cm was taught as a rectangle in m) | ✅ v1.75 | Perimeter (triangle / rectangle / square) and area (rug / rectangle / square / triangle) lessons rebuilt on the child's own shape, numbers and unit; fractions 2/3 of 24 now teach 16. Token rows measured, never overlapping. LESS law TRUE + CLEAR checks 3 300 lessons at phone and desktop size |
| 21 | Narration must respect commas and full stops, native voice, warm slow pace | ✅ v1.75 | Beat narration everywhere: pauses 320 ms (comma), 440 ms (colon), 680 ms (full stop), 600 ms (“…”), never inside 2,5; warm slow rate 0.80–0.85; Denise / Jenny neural voices, device voice fallback |
| 22 | Map overlap/overflow on phones; all classes must be visible | ✅ v1.75 | One adaptive island trail for every screen (1–6 columns), labels wrapped in their cell, buttons fold into ⋯ when they don't fit (zoom and large text too), class dock goes to two rows, buddy chip never covers it. MAP law: 12 screens × 3 classes × FR/EN |
| 23 | Group competition: kids in a group or class race, see who finishes first with the most points, parents track progress, gifts at the end | ✅ v1.75 | **Course de groupe** (⋯ → 🏁): 6-letter code, same seeded questions on every device, points = right + speed + streak, live board, parent/teacher live watch, podium medals + the promised prize, sticker for every finisher, history in the Parents' space, offline same-tablet race. RACE law end to end |
| 24 | Use CI to audit the entire game end to end | ✅ v1.75 | GitHub Actions on every push, PR and weekly: all gates (logic job) + real-Chrome map, race, full JOURNEY through every island and chapter, every button, 250px (browser job) |
| 25 | Choose the country at first launch, then design a country-based hero (people figures, not only animals): colours, clothes, cape, a cap with the child's name, flags; editable any time | ✅ v1.76 | First launch: country picker, then the hero designer (ready-made heroes per country; face, hair, outfit, cape, hat with the name, flag, prop; animals optional). Edit any time: ⋯ → 🦸 or ✏ on the buddy chip. |
| 26 | Change country any time and come back to what they were doing in the other country | ✅ v1.76 | Each country keeps its own progress slot; switching restores it. Hero, language, groups, gifts and the family code are shared. |
| 27 | Join groups in other countries or the same one; anyone can create several groups; a very easy invite button | ✅ v1.76 | ⋯ → 🏁 Groupes et courses: create any number of groups; one Invite button (WhatsApp, SMS, email, link, QR, share sheet); links open straight into the group; each race uses its group's country. |
| 28 | Pay before playing (Mobile Money + cards; free trial; the Super Admin chooses what is paid for and the prices) | ✅ v1.76 (off until turned on) | Super Admin console at `play.html?admin=1`; CinetPay (Mobile Money) and Stripe (cards); trial, then a kid-friendly card and a grown-up check. Needs the owner's provider accounts and keys: see `docs/PAYMENTS.md`. |
| 29 | Clear leaderboard categories that encourage, never punish a miss | ✅ v1.76 | Ranking rule shown on each board; second tries still score; effort points for every try; category trophies; nothing is subtracted. |
| 30 | Kids can save work and progress; autosave | ✅ v1.76 | ⋯ → 💾: save file, cloud code, `?restore=` link. Autosave on the device after each answer, to the cloud after each activity and on closing. |
| 31 | Game stuck (bubble sorting: empty sea); check every game one by one | ✅ v1.77 | Cause: closing the 💡 → 🎬 demo during a game killed the game's timers. Fixed for every game. New PLAY gate plays every chapter on a tall phone and fails if any game is ever left with nothing to tap. |
| 32 | Bubbles cut at the screen edge (“4 × ? = 20”) | ✅ v1.77 | The stage now always fits the whole game area on tall phones (no side crop); bubbles keep room for their drift. PLAY gate EDGE law. |
| 33 | Each game shows a progress bar / how many are left to finish | ✅ v1.77 | A progress strip under the top buttons: one segment per round, the current one fills inside the round, “2/5 · encore 3”. Never hidden by the caption. |
| 34 | Add more programming games | ✅ v1.77 | New island **Robo-Lab de Kiki**: arrows (MAT→CP), forward/turn (CE1–CE2), loops, IF… THEN… on two maps, F1 functions, bug hunt — each with its own step-by-step 🎬 demo, a guided first level and a traced run (the running block lights up, footprints, the failing block turns red). |
| 35 | The game won’t go to the next level automatically — check all games | ✅ v1.77 | Every next / continue / finish control in every game, and the end-of-chapter card, moves on by itself once the voice has finished (countdown bar; a tap skips). PLAY gate AUTO law. |
| 36 | Replace the Momo orchard game | ⏸ on hold | Proposal (bead-frame workshop) paused at the owner’s request; waiting for the go-ahead or another concept. |
| 37 | km → m: show in the picture that it is like adding 000, with arrows and highlights showing the movement | ✅ v1.77 | Animated measure table (km hm dam m / kg… g / L dL cL): arrows ×10 hop column to column, each 0 drops in highlighted, “+ 000” braced, the small part slides up into its columns. In the lesson (one zero per spoken phrase), on the À TOI card and in the 💡 hint. |
| 38 | Step 1/2: country flags; add Nigeria, Côte d’Ivoire, Congo, Kinshasa and every French- or English-speaking country of Africa and Europe — with their curriculum, implemented in their school classes | ✅ v1.78 | 29 new countries (38 in all), drawn flags, each with its own class names on the class pills, curriculum framework and end-of-primary exam; hero colours and “Mon pays” per country. CURR gate covers them. |

## The block method (owner ask, Dec 6: "block approach to solve")
Adapted from the teaching tools the top-rated apps document publicly — the Singapore **bar model**
(= the block approach), the **ten-frame** (Khan Academy Kids counting tool), the **number line**
and the **part-whole box** — implemented as `blockSolve()`: a 1-2-3-4 numbered STEP STRIP,
each step highlighted as it happens, narrated in sync, one tap per step (the beat), always skippable.
Reached from: the 🧱 BLOCS button on exam/training questions, and "👀 VOIR COMMENT" after any miss.
Tool is inferred per topic (+ the question's own numbers): additions → ten-frame; subtraction → number
line; fractions/percent → bar model; ×/÷ → equal groups; equations → part-whole; decimals → column.

## Other projects named in the owner note
NateivaLearn, Natsela, Horizon and Nateiva Conference have their own repositories; per
`AGENTS.md` rule 0 this workspace holds only the School Game. Their sections of the owner
note must be carried in THOSE repos' briefs.
