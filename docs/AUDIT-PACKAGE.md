# AUDIT PACKAGE — Natclass — Nateiva School Game

*Standing review package for this application, set by the owner (Dec 5, 2026). Any AI asked to review or audit this app works from this file: it states what the app is, the owner's review rules, the exact step-by-step audit procedure, and the feature checklist to verify. Keep it current — see section 5.*

## 1. What this app is

Natclass is Nateiva's bilingual (French & English) educational game world for children from Maternelle through primary (SIL, CP, CE1, CE2, CM1, CM2): class levels hold islands/zones of lesson-activities that teach step by step, with island sum-up games, a class final game and a final exam per class. It works online and offline as a PWA. The game's own law documents — GAME_INVENTORY.md, docs/GAME-MATRIX.md, docs/TOPIC-MAP.md and docs/TEST-LAWS.md — are part of this package by reference and are not duplicated here.

- **Live front door:** https://natclass.pages.dev — verified answering HTTP 200 on Dec 5, 2026. The version in the live footer must match the repository (v1.68.0 at package creation; feature branches are not the front door).
- **Version:** The live version shows in the game's footer (package.json: nateiva-school-game 1.68.0). The auditor records the footer version on every audit and flags any mismatch with main.
- **Sign-in:** No account wall for children: a child picks/creates a local player profile; the Parent Space is gated (PIN where set — with no PIN it must explain and offer PIN creation, never one-tap direct access). No credentials are recorded in this package.
- **Repository:** meteilhip/Natclass (this file lives at `docs/AUDIT-PACKAGE.md` on `main`).
- **Owner's learning-design instruction (binding):** every activity is a LESSON that teaches something new, step by step, assuming the child knows nothing: every change shown visually (arrows, drawings, highlighted parts), demo tricks and slow cartoon simulations of how things work, native narration at a slow pace, images over writing; exercises run until the child passes; each island ends with a sum-up activity, each class with a final game and a final exam. **No-repetition rule (hard):** no game, activity or mechanic may repeat — across classes, levels or inside an activity's rounds; the same mechanic with a new look counts as the same. The child chooses a cartoon companion at the very start (and names it); the companion travels with the child in every game and levels up when the child passes.
- **Read first:** `SchoolGameSoul.md`, `PRODUCT.md`, `GAME_INVENTORY.md`, `docs/TEST-LAWS.md` (the 250px law and the release smoke suite), `docs/GAME-MATRIX.md`, `docs/TOPIC-MAP.md` in this repo.

## 2. The owner's review rules (binding on every audit)

These rules come from the owner of Nateiva and override any habit or default an auditor brings with them.

### (a) Source rule — verify against the thing itself
Never state a fact from a look-alike signal. Every claim in an audit must be checked against its own source record — the specific screen, record, file or live page the claim is about — before it is stated as fact. Adjacent evidence (same day, similar name, expected timing, a related record) is a lead, not proof. If the source itself does not confirm a claim, write **"unconfirmed"** and state what was actually checked instead of filling the gap with the plausible answer.

### (b) Granular — bottom by bottom, no sampling
Walk every screen, every tab and every button **one by one, in fresh state**. A dead button is a failure. There are no sampling shortcuts on interactive elements: if it can be tapped, clicked, opened, submitted or closed, the audit does it and records what happened.

### (c) Zero friction standard
The goal for every Nateiva app is zero to near-zero friction for its users. Every point of friction — an extra step, a confusing label, a slow response, a control that needs two tries, anything a user must guess at — is recorded as a finding, however small.

### (d) Front door rule
Verify what a visitor actually **sees** at the live address, not just what the code says. For anything moved to a different site/platform/host, verify BOTH sides: (1) the code underneath — the deployed build is the latest version from its source; and (2) the front door — the homepage/entry page a visitor lands on, entry rewrites or proxies, and the data paths the front door depends on. A matching build hash does NOT prove the front door matches.

### (e) Intro / opening rule (where the app has an opening animation)
Check the opening first, frame by frame, on the **live served file**: the animation starts at 0.0 — the very first frame is the animation itself, already in motion; NOTHING shows before it (no logo, no static image, no black screen, no blank gap while loading). The closing frame must be the complete logo, flat and facing the viewer — not stopped halfway at an angle.

### (f) Fix guardrails — auditors report and propose; they do not restructure
Fixes are never part of an audit run unless the owner orders them separately. When fixes are proposed: never restructure what exists — dependencies, structure, formatting, foundations and process flow stay; fixes are in place, smallest change; follow the PRD and the process map as implemented. The process map (and any dependency/structure/foundation) changes ONLY with the owner's explicit authorisation, and BEFORE asking, the owner must be shown an impact table: what changes → what it touches → what else depends on it → what could stop working as it used to / as expected.

### (g) Report format
Blunt verdict first, then the evidence behind it: per item, what was tapped/opened and what actually happened. End with an explicit list of what could NOT be verified and why. Never present a look-alike signal as a verified result.

### (h) End to end — A to Z
An audit is done only when the whole chain was walked and the result verified where the user actually sees it. If the audit stops at a gate (a login the auditor cannot pass, a role the auditor cannot obtain), say plainly which step it stopped on and what is needed to continue — never leave a partial audit looking complete.

## 3. Step-by-step audit procedure

An auditor with no prior knowledge of this app executes these steps in order, recording evidence for each.

1. Open the front door (https://natclass.pages.dev) in fresh state. Confirm the game loads and record the footer version.
2. First-run flow: create a player — the cartoon-companion choice must be offered at the very beginning (choose one, name it) and the companion must then appear on the map and inside every game, levelling up when an activity is passed. Existing/returning profiles must keep all prior progress.
3. Run the repo's own release gate first: `node scripts/world-smoke.mjs` in all four configurations of docs/TEST-LAWS.md (desktop, 412px, 390px, 250px) — all must pass before hands-on play is even reported.
4. Class by class (Maternelle, SIL, CP, CE1, CE2, CM1, CM2), island by island (23 zones): open every door of every island at three class bands and play every activity type at least once per band — every button, every round (rule 2b).
5. For each activity, verify the learning design: it TEACHES first (step-by-step demo with arrows/highlights, slow simulation), then exercises until pass; content is unique to that class (no repeated questions inside a test, no repeated mechanic in a new look — check test question pools across two plays).
6. Sum-ups: each island's final activity must sum up that island; each class's final game must sum up the class; each class's final exam must cover the class's curriculum with distinct questions.
7. Star accounting: stars earned in play must equal the header count AND the Parent Space journal count, per class (cross-check all three — source rule).
8. Parent Space: PIN gate behaviour (with PIN and without), journal entries under the correct activity names, panel fits the viewport. Then the parent controls, one by one: progression view (today's minutes, 7-day chart, islands mastered, exams, completed-activities journal), weak-skill list with its at-home tip, per-subject percentages, the daily-limit presets, the allowed-hours window and allowed days, and — by setting a low limit and playing past it — the 5-minute warning and the break screen (companion shown, when-play-returns line, PIN extension offered once only).
9. Robot/AI opponents (e.g. Mémoire vs Robot, Quiz Battle): the robot visibly plays and scores; matches measure the child's level.
10. Offline: load once, go offline, and confirm the game still plays (PWA/offline design); progress persists across reloads and restarts.

**Universal closing steps (every audit):**
- Repeat the core flows at phone widths **250px** and **390px**: no overflow, no overlap, no tappable element outside the visible window, no text cut off.
- Submit every form once with valid data and once with invalid/empty data: error states must be clear and recoverable; empty states must explain themselves.
- Cross-check every count, total and figure shown against its source screen or record (source rule, section 2a) — never accept a number because a similar screen showed it.
- Note response times and any lag, freeze or jank as friction findings (section 2c).
- Where the app has an opening/intro, verify it on the live served file per section 2e.

## 4. App-specific checklist

Every feature of this app, to be verified one by one (section 2b). Tick an item only on evidence from its own screen/record.

- [ ] **Front door + footer version** — working means: natclass.pages.dev loads the game; footer version matches the repository's current version.
- [ ] **Release smoke suite (docs/TEST-LAWS.md)** — working means: world-smoke passes in all 4 configurations, including 250px, before any release claim.
- [ ] **Cartoon companion (D1)** — working means: chosen and named at the start; present on the map and in every game; levels up on a pass; old saves migrate without losing progress.
- [ ] **Lesson-first teaching** — working means: every activity opens with a step-by-step visual demo (arrows/highlights, slow simulation) before questions; nothing drops the child straight into a test.
- [ ] **Uniqueness (no repetition)** — working means: no activity, question or mechanic repeats across classes, levels or rounds — verified by playing, not by reading menus.
- [ ] **Exercises until pass** — working means: a failed activity continues with exercises until the child passes; passing is what completes the activity.
- [ ] **Island sum-ups** — working means: each island's final activity sums up all activities of that island.
- [ ] **Class final game + final exam** — working means: each class ends with a final game over all its islands and a final exam with distinct questions per subject.
- [ ] **Star counter consistency** — working means: header stars = Parent Space journal stars = stars actually earned, per class.
- [ ] **Parent Space gate** — working means: no one-tap direct access without a PIN; with no PIN it explains and offers PIN creation.
- [ ] **Parent progression view** — working means: the Parent Space shows, per child, today's minutes played, the 7-day play chart, islands mastered (crowns) for the child's class, exam results, countries visited, cartoons made, and the completed-activities journal with correct activity names, stars and times.
- [ ] **Weak-skill / difficulty visibility** — working means: topics where the child scores under 80% (with at least one wrong answer) are listed by name with the success percentage, worst first, up to 3.
- [ ] **Pedagogical recommendation** — working means: every listed weak topic carries a concrete 5-minute at-home activity a parent can do with the child (counting with real objects, reading a page together, a sink/float experiment, a map game — matched to the topic's subject).
- [ ] **Playtime display** — working means: "Aujourd'hui : X min" equals the child's actual minutes played today and the 7-day total and bars equal the play log — cross-checked against the source record (section 2a).
- [ ] **Playtime limit setting** — working means: in the PIN-gated Parent Space, per child, the daily limit offers exactly: no limit / 15 / 30 / 45 / 60 / 90 / 120 minutes (a legacy saved value outside the presets stays visible and selected, never silently dropped); a weekly limit and allowed days can also be set; saving applies the limits to that child only and persists across reloads.
- [ ] **Allowed-hours window** — working means: with a window set (start hour different from end hour), opening or playing outside the window is blocked with the allowed hours named; equal start/end hours means no restriction; overnight windows (start after end) work.
- [ ] **Break-screen enforcement** — working means: when the daily/weekly limit is reached, a day is not allowed, or the window is closed, a full-screen break screen appears (also on app open, within seconds): it shows the child's OWN companion (art + name), a resting message, and a line stating when play returns (tomorrow / next week / at the window's start / on a play day); the child cannot start a new activity from it; 5 minutes before the daily limit, a gentle warning is spoken AND shown, once per limit per day.
- [ ] **PIN extension (+15 min)** — working means: from the break screen, a parent who passes the PIN gate can add +15 minutes ONCE per day — the break screen closes and play resumes; reaching the limit again the same day shows "extension already used today" instead of a new +15 button, while Settings access remains available.
- [ ] **Robot opponents** — working means: the robot visibly plays and scores in versus games.
- [ ] **Phone fit 250px & 390px** — working means: no overflow, overlap, clipped text or off-screen tappable at either width, on every screen.
- [ ] **Search (accents + activity names)** — working means: typing "Oreille Magique" returns the Perroquet Coco island card; typing "academie" (no accent) returns the Quiz Academy island; typing "oreille" returns the Perroquet Coco island card, not only theme cards.
- [ ] **Oreille Magique mic row** — working means: in the parrot listening game, the pink microphone, its "Touche et RÉPÈTE" label and the green continue arrow are fully on screen at 390×844, 768×1024, 1366×768 and 1920×1080 (label bottom above the screen's bottom edge).
- [ ] **LEÇON / FINAL card subtext** — working means: on the chapter menu, the small line under 🎓 LEÇON and 🏆 FINAL does not touch the card's bottom edge (visible clearance) at phone and desktop sizes.
- [ ] **Offline play** — working means: the game plays offline after first load; progress persists.
- [ ] **Narration & language** — working means: narration is native, slow-paced, in the selected language (FR/EN); image-led, minimal reading required.

## 5. Keeping this package current (standing rule)

**Any change that adds, removes or alters a feature of this app updates this file in the same commit or pull request** — the checklist in section 4 and the procedure in section 3 must describe the app as it now is, not as it was. An audit that finds this checklist stale (features missing, renamed, or no longer present) must say so in its verdict, and updating the package then becomes part of that audit's findings.

### Change notes

- **2026-12-12 — Dec 12 harsh-audit fix round (v1.83.2, branch `fix/natclass-audit-dec12`, from production `main` @ 4ebfbbd; LOCAL tests only — Saturday, CI day-gated off, no independent tester; held at the owner's merge/deploy gate, NOT merged, NOT deployed):** all 19 audit defects verified one by one against main's code first (none was already fixed). Fixes: (1) Duel — miss offers Voir/Réessaie/Passer, correct retry scores, timer refills on retry; (2) Duel — red ⏰ TEMPS ÉCOULÉ bar shows before the robot's answer; (3) Oreille Magique — target spoken with captions off (`sayHidden`), never printed before answering; (4) Nana's Garden state persisted in the save + language/grade/orientation rebuilds re-enter the same chapter; (5) star pill announces/shows the count; (6) chosen companion in the Duel header, on the test panel and on the listening stage; narrow screens shrink the chip instead of hiding it; (7) no-repetition: signature includes pictured data, hard per-test question+template avoid-sets everywhere, exam remembers the previous attempt's set, comparer widened to 3 templates × 3 objects, shapes bank 4 → 8; (8) question pictures render instantly (`dotsAlive` instant mode in all answerable contexts); (9) Bubble Lagoon — invisible hit disc 35% wider than the bubble owns the tap, duplicate click handler removed, demo grammar fixed; (10) map reserves 130px bottom scroll room so labels clear the grade dock; (11) iris wipe 380ms, named, hard-capped at 550ms; (12) "encore N" counts what remains after the current round; (13) duel score repaints in place + win announced with score; cheer line separates chapters done from crowned islands; (14) language sweep: demo/island data pairs verified bilingual by scripted scan (180 demo pairs, 26 zone names — no untranslated pair found in the data; all surfaces render via T()); (15) companion chip opens the child profile; (16) Oreille miss choices on stage (Réécouter / Voir les sons / Passer) + cheer backdrop blur removed; (17) search returns chapter-level cards that deep-link into the game; (18) LEÇON/FINAL sub-line colours darkened for the white cards, C'EST PARTI! solid underlay, confetti cleared before corrections; (19) demos — visible "Passer la démo" skip label, pop-in staging for scenes without staged animation, Oreille demo answer hidden until the reveal step (partial: full per-scene re-animation remains a follow-up round).

- **2026-12-09 — Dec 9 retest fixes ported to main (v1.83.1, branch `fix/natclass-main-port-dec9`):** the retest fixes were first built/tested as v1.83.5 on the nine line, which cannot merge into main (32 commits diverged each way); per the owner's branch discipline they were re-checked one by one against main's latest commit and only the ones proven present on main were ported: (1) search accent-folding + chapter/activity-name matching ("Oreille Magique" → Perroquet Coco); (2) Oreille Magique mic row + continue arrow lifted into the stage's safe area (label was cut at the bottom edge); (3) LEÇON/FINAL subtext clearance on chapter-menu cards. Proven absent on main and NOT ported: the map safety-check machinery (nine-line only), the menu/rhyme overlap fixes (main reserves the instruction band; measured clear), the grade-picker fix (no collapsible picker on main). Three checklist items added in section 4. `AGENT-RULES.md` added at the repo root in the same change (living rules, owner's Dec 9, 2026 order).

- **2026-12-05 — Board layout follow-up (v1.69.2, stacked as v1.70.2):** the finish run's own desktop play-through measured what the owner's "counter clipped" report actually was — the Lagoon target board sat in the stage's cropped band at landscape x=135 (left half off-screen on desktop) and the "Reste : N" text was wider than the board. Board moved to x=235, counter set to font-size 38 (measured fit, two-digit worst case). Auditors: check the Lagoon board at a desktop aspect ratio, not only on phones.
- **2026-12-05 — Owner play-test fix pass + finish stack (v1.69.1 on `feat/natclass-d1-d2-d3`, merged under v1.70.0 as v1.70.1 on `feat/natclass-playtime`):** fixes from the owner's hands-on play-test of the tranche — (1) Bubble Lagoon soft-lock eliminated by construction: exception-guarded spawns, an empty-sea watchdog with spawner restart in the popping game, and a self-rescheduling float loop plus spawner watchdog in Bubble Sorting; a live round can never sit on an empty or frozen sea. (2) Teach-first restored in Bubble Lagoon: round 1 of every bubble game opens with an in-game worked-example demo before play; the chapter Démo 3D scene now depicts the actual sea/bubbles (and the PAIRS/IMPAIRS tanks for sorting) instead of a generic number line; the 💡 trick is act-correct. (3) The orchard LEÇON pool includes fractions and guarantees it at CM1/CM2. (4) The child's chosen companion (not the default lion) appears in island intros, chapter-demo scenes and the boss-battle hero. (5) The celebration card has a ✕ close button. (6) The sum counter ("Reste : N") fits its board. (7) The orchard fractions round title paints above the fruit layer. (8) Single-chapter zones record their real chapter id on entry, so the Parent journal names the activity and the island counts toward "îles maîtrisées"; the journal never prints a blank activity name. (9) The companion picker fires on a truly fresh start (no child profile yet), waiting out the family-setup / "Qui joue ?" overlays instead of stacking over them. Auditors: the bubbles checks in section 4 should now include leaving a bubble round running unattended for 60+ seconds and confirming bubbles keep coming, and confirming the round-1 demo plays before the first bubble round in each Lagoon chapter.
- **2026-12-05 — Parent playtime control completed (v1.70.0, branch `feat/natclass-playtime`, stacked on the D1–D3 tranche):** the Parent Space playtime piece was finished to the owner's spec — daily-limit presets aligned to no limit / 15 / 30 / 45 / 60 / 90 / 120 min (legacy values preserved), a spoken + shown 5-minute warning before the daily limit, the break screen now showing the child's own companion with a when-play-returns line, and the PIN +15-minute extension limited to once per day. Section 3 step 8 and the eight parent checklist items in section 4 (progression view, weak-skill visibility, pedagogical recommendation, playtime display, playtime limit setting, allowed-hours window, break-screen enforcement, PIN extension) were added by this change. (Note: per-child play-time tracking, the limit settings UI, the allowed-hours/days controls and the basic break screen already existed in the web game; this change completed them to spec.)

## 6. Audit results log

Future audits append one row per audit. Do not rewrite earlier rows.

| Date | Auditor | Version audited | Verdict | Report location |
|---|---|---|---|---|
| 2026-12-05 | Muse (finish run, owner's order) | v1.70.2 (tranche fixes v1.69.1 + v1.69.2 board fix, under playtime v1.70.0) | Fix pass applied for all 10 owner play-test findings; lint OK; smoke 154/154; release gate PASSED (22 games ≥4/5); world test ALL CLEAR in landscape, 412×915, 390×844 and 250×540; real-browser play-through (26 checks incl. fresh-start picker, both bubble games played to round completion, 20s idle soft-lock probes, Parent journal + 👑 count, measured "Reste" board fit) + live front-door verification recorded in the finish report to the owner | This file (§5 change note) + CHANGELOG.md v1.69.1/v1.69.2/v1.70.2 |
