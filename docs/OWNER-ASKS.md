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
| 9 | Four sizes, no overflow/overlap; every language complete | ✅ sizes / ✅ FR-EN | 4-config gate incl. 250×540 (`docs/TEST-LAWS.md`); every string is a T(fr,en) pair |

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
