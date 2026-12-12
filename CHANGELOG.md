# Changelog

## v1.83.3 — 2026-12-12
**The arcade route is retired** (owner's decision, Dec 12, 2026 — one game, one door).
- **Deleted the separate arcade build** — `arcade.html` and `public/arcade.html` (the pre-v1.83 build that carried none of the audit fixes) are removed from the repo, so they can no longer be deployed or served.
- **Old addresses land on the fixed game.** A new `_redirects` (Cloudflare Pages) sends `/arcade.html`, `/public/arcade.html`, `/school-game`, `/school-game/` and `/school-game/*` to `/play` with a 301 — a school bookmark for the old arcade opens the current game instead of an error.
- **Dependency check first (nothing in the game in use depended on the arcade).** play.html held zero links, iframes, fetches or shared scripts pointing at the arcade (its only external script is `africa-data.js`); the two builds' localStorage key sets are fully disjoint (world save `nateiva_world_v1…` vs the arcade's own stars/mastery/sticker keys); the service worker precaches only `play.html` + the manifest. The main build is the documented from-zero successor — only the learning objectives are shared, and every arcade activity's subject has a counterpart zone/lesson system in the world build.
- **Internal references repointed to the main game:** the Expo library screen iframe (`src/app/arcade.tsx`) now embeds `/play.html`; the OVH deploy workflow's health checks and the school-game container healthcheck now check `play.html` instead of the deleted file.
- **Docs updated:** PRODUCT.md and SchoolGameSoul.md no longer describe the arcade as a served/synced target.
- **Version stamps:** package.json, `APP_VERSION` in both play.html copies and both service-worker cache names move 1.83.2 → 1.83.3. No game behaviour changes.

## v1.83.2 — 2026-12-12
**The Dec 12 harsh-audit fix round** (built on production `main` @ 4ebfbbd; local tests only — Saturday, CI day-gated off; held at the owner's merge/deploy gate).
- **Duel restored to the house law (#1, #2, #6, #13).** A miss now offers 👀 Voir la méthode / 🔁 Réessaie / ⏭ Passer; a correct retry scores; the robot timer refills on retry. Timer expiry shows a red ⏰ TEMPS ÉCOULÉ bar before the robot's answer is revealed. The header shows the child's chosen companion (it hardcoded a lion) and the score repaints in place — stars show on the feedback screen, not next round. The win is announced with its score.
- **Oreille Magique no longer leaks its answer (#3, #16).** The target word is spoken with captions OFF (the caption bar printed "🔊 SOLEIL" before answering); the wrong-answer hint is spoken-only too. After a miss, explicit on-stage choices appear: 🔊 Réécouter / 👀 Voir les sons / ⏭ Passer. The companion stands on the listening stage. The end-screen backdrop blur is gone (it blurred the narration strip).
- **Nana's Garden keeps its state (#4).** Water/sun/growth/day/wilt now live in the save and are restored on every build; the language toggle (and grade/orientation rebuilds) re-enter the SAME chapter instead of dropping to the menu.
- **No question ever repeats (#7).** Question identity now includes the pictured data; template identity falls back to the wording pattern. `freshQ` takes hard per-test avoid-sets (questions AND templates); the exam, Grand Défi, lesson quiz and topic practice all pass them, and the exam remembers the previous attempt's set so a retake serves a genuinely different test. The tiny SIL pools were widened: comparer has 3 templates × 3 objects, the shapes bank grew 4 → 8 items, compter is templated per object.
- **Counting pictures render instantly in questions (#8).** All answerable contexts pass `instant` to `dotsAlive` — no more answering while items are still fading in.
- **Progress counters tell the truth (#12).** "encore N" counts what remains AFTER the current round (1/5 · encore 4; 5/5 no longer says "encore 1").
- **End screens credit progress (#13).** The cheer line separates chapters done (island + class totals) from crowned islands — no more "0/23 îles" after a completed chapter.
- **Dead controls made real (#5, #15).** The ⭐ pill announces and shows the star count; the companion chip opens the child profile (hero editor).
- **Bubble Lagoon taps land (#9).** Each bubble gets an invisible hit disc 35% wider than the bubble that owns the tap; the duplicate click handler is gone. The demo's English grammar is fixed ("Watch out for the traps: starfish!").
- **Map and transitions (#10, #11).** The map scroll area reserves 130px at the bottom so island labels can always scroll clear of the grade dock and caption lane. The island iris wipe is 380ms (was 760ms + up to 1.2s removal), carries the island's name, and is hard-capped at 550ms.
- **Search finds games by name (#17).** Chapter-level results (both languages) come first and deep-link straight into the game.
- **Contrast (#18).** LEÇON/FINAL card sub-lines use dark, readable colours on the white cards; the C'EST PARTI! button gets a solid underlay so it never paints pale; falling confetti is cleared before the corrections page opens.
- **Demos move (#19, partial).** The demo exit button is labelled "⏭ Passer la démo · Jouer ▶"; any demo scene without staged animation gets pop-in staging so no step is a frozen picture; the Oreille demo no longer shows its example answer before the reveal step. A full re-animation of every demo scene remains a follow-up round.

## v1.83.1 — 2026-12-09
**The Dec 9 retest fixes that apply to main, ported onto main** (owner's branch discipline: fixes are applied on the branch production serves — the same fixes were built and independently tested as v1.83.5 on the nine line, which cannot merge into main; they are ported here by behaviour).
- **Search finds what children type.** Matching is accent-insensitive (typing "academie" or "foret" works) and search now also matches chapter/activity names: "Oreille Magique" finds Perroquet Coco instead of "no result".
- **Oreille Magique: the "Touche et RÉPÈTE" line is no longer cut.** The microphone row and the continue arrow move up into the safe area of the stage (measured before: the label's bottom edge sat past the screen's bottom edge at 1366×768, 1440×730 and 1920×1080, flush with it in portrait); the two word cards lift slightly to match.
- **LEÇON / FINAL card text no longer touches the card edge.** The small gold/green line on the chapter-menu LEÇON and FINAL cards gets breathing room (bottom padding 16px → 26px + line spacing) — measured at 0px clearance before, at every screen size.
- **AGENT-RULES.md added at the repo root** — the living agent rules (multi-agent branch discipline, independent testing, process rules) now travel with the repo, per the owner's Dec 9, 2026 rule.
- **Checked and deliberately NOT changed** (verified absent on main by code inspection and measured play): the island-map safety-check machinery (it exists only on the nine line — main's map is a different builder and renders); the chapter-menu / rhyme-row overlap fixes (main reserves the instruction band by design and hides the mission bar in-zone; measured clear at all four sizes); the grade-picker fix (main has no collapsible grade picker — the grade dock is a fixed bar by design).


## v1.83.0 — 2026-12-09
**Clear goals, a demo that points and circles, a premium hero, and "Natclass by Nateiva".**
- **Dessine en code (Code Cart):** the goal is now a checklist.
  - Each piece (🎨 fond bleu, ☀️ un soleil, 🌳 2 arbres…) shows the exact command to type and ticks ✓ the moment it is in the picture. The next missing piece pulses in red; tapping a piece fills in its command.
  - At the start the voice says the challenge.
  - The 💡 now says exactly what is still missing. Before, it showed the "jump" trick from another chapter.
  - "Anime ton héros" and "Mon dessin animé" get their own hints too. On narrow phones ▶ JOUER takes the row and 🧹 becomes an icon, so nothing is cut at 250 px.
- **Demo simulator: highlight, point, circle, break down.**
  - On each phrase the scene dims around what is being explained, a gold circle draws itself around it, and a red numbered badge (1, 2, 3…) counts the steps of the explanation. The guide hand points at it.
  - Authored pictures carry `data-say` words, so the pointer lands on the thing the sentence names (the sky, the sun, the trees, the code line).
  - The Draw-in-code demo is now a true four-step simulation:
    1. read the challenge;
    2. the first line types itself and the sky turns blue, ✓;
    3. the sun flies in, ✓;
    4. two trees grow, ✓, then "Dessin réussi !".
- **Premium hero:**
  - Redrawn with soft 3D shading (gradients, light from the top left, tinted rims instead of black outlines) and real proportions.
  - Expressive eyes (iris, catch-lights, lids, brows), a nose, a smile and blushing cheeks.
  - Glossy hair, and props made like toys (stitched ball, book with pages, pencil with lead and eraser, drum with straps, rocket with window and flame, golden crown with gems).
  - In the editor, every item you add pops in with sparkles, so the child sees it arrive.
- **Brand:** "Natclass by Nateiva" on the map card and in the browser tab.
- **🎓 Prépa École pulses** on the map: a heartbeat and a soft ring, off with reduced motion.

## v1.82.0 — 2026-12-09
**A teaching simulator in every demo, accessibility for every child, a warmer and smoother voice, and a premium game bar.**
- **Teaching simulator (I do → we do → you do, gradual release).** Every chapter demo shows a phase strip: 👀 Je montre › 🤝 Ensemble › 🙋 À toi.
  - A guide hand flies to what each phrase talks about. New pieces travel to their place along an arc (with a dotted trail), lines and arrows draw themselves, and numbers count up to their value.
  - Scenes without step-by-step pieces still teach: every object gets gentle life. On each phrase the hand points at the object it names (matched by number, emoji or word) and lifts it.
  - In the "Ensemble" steps the child touches the highlighted piece to move on; the last step hands over to the game.
- **Exercises move too:** counting pictures drop in one by one with a counting rhythm, and each group bobs. Right and wrong answers also show ✓ / ✗, never colour alone.
- **♿ Accessibilité** (in ⋯ and in ✨ Demande), saved per child:
  - bigger text and buttons;
  - strong contrast;
  - easy reading for dyslexia (letter and word spacing, line height, clear typeface);
  - captions always (stay 1.8× longer);
  - slower voice;
  - no time pressure (the robot waits twice as long, mock exams last twice as long);
  - calm motion (decorative loops play once, no flashing, no transition wipes).
- **Voice: fluid, warm, native.**
  - The studio voice now reads a whole sentence in one breath (natural rise and fall, its own pauses), instead of one clip per comma. Pictures still move on their phrase: from the server's word timings when it has them, otherwise from each phrase's share of the text.
  - New voices: Vivienne (native French, fr-FR) and Ava (US English, en-US), kept in their native accent. The server retries before falling back to Denise / Jenny, and the app retries once before any device voice.
  - A slightly brisker, warmer pace.
- **Premium game bar:** calm glass buttons, one dark primary (⬅), a gold 💡, the ✨ always a perfect circle. Sound and music move into ⋯ during games.
- **Kid-friendly transitions:** entering an island opens a bubble of its colour from where the child tapped, and going back to the map does the same in sky blue (off in calm motion).

## v1.81.0 — 2026-12-09
**A sleek map, and the version always in sight.**
- **The version is on the map:** a small "v1.81.0" sits in the corner of the Natclass card, on every screen size (before, it was hidden on phones). Tap it to refresh the app.
- **One quiet header card** replaces the title banner + separate progress pill. "Natclass", a thin progress bar and "CM2 · 3 / 25 îles" sit together, and the islands start higher.
- **Map top bar:** no 🏠 on the map (you are already home). 🎓 Prépa École is the one red button; ✨ Demande and ⋯ are quiet glass circles; ⭐ on the right. When space is tight, "Demande", then "Prépa École", keep only their icon. Nothing is ever cut at the edge (the ⭐ was cut on some phones).
- **Calmer islands:** no row of grey empty stars (the "0/5 ⭐" count already says it, and earned stars still show). No repeated class code under every island name, and a lighter subtitle.
- **No clouds drifting behind the top bar.** On wide screens the parrot and the sun flank the card instead of sitting under the buttons. The "Choisis ton île !" caption sits above the class dock instead of on it.

## v1.80.0 — 2026-12-08
**Zero friction: fewer buttons, one obvious next step, an assistant one tap away, and every long screen scrolls.**
- **✨ Demande (assistant), on every screen.** One tap opens "Que veux-tu faire ? Je t'y emmène !". The child types or speaks (🎤, where the phone can listen) a wish or a question: *jouer avec mes amis*, *changer de classe*, *fractions*, *examen*, *pourquoi il pleut ?*. Up to three matching actions appear first and take the child there in one tap. Sage's answers, quiz topics and islands follow, a few at a time. With nothing typed, it shows 4–6 quick wishes for where the child is (in a game: help, hear again, map, Prépa).
- **Search bar in both country lists** (welcome step 1 and "Mon pays"). Accents are optional, and French, English and everyday names all work (Ivory Coast, Kinshasa, RDC/DRC, Brazzaville, UK/England, USA…). Empty regions hide, and Enter picks the first match.
- **Calmer bars.**
  - Map: 🏠 · 🎓 Prépa École · ✨ Demande · ⋯ · ⭐.
  - In a game: ⬅ · 🏠 · ✨ · 💡 · ⋯ · ⭐.
  - Language, sound, music, help, parents, hero, country, save and "play with friends" are in ⋯ (and in the assistant).
- **Prépa École home rethought.**
  - One big card starts the right revision straight away: this term, and the next subject not done yet ("Maths · Trimestre 1 · 10 questions · 0/5 matières faites").
  - Under it, two tiles (📝 Examen blanc, ⚔️ Défi robot) and quiet links (💪 your weakest topic, 🧭 other subject or term).
  - The programme block and the "specific topic" card are gone: the assistant finds any topic.
- **Every long screen scrolls with a finger.** Scrolling panels get touch-action pan-y and contained overscroll. A new SCROLL law in the play test drags a real finger on every game's tall panel, flags anything tappable left below the screen with nothing to scroll to it, and checks that the country list and Prépa lists scroll.
- **Théâtre Kalulu:** while the story plays, a "⏭ À moi !" pill lets the child jump straight to their choice. The screen never has nothing to touch.
- **Free drawing (Atelier magique):** ✅ TERMINER is the child's own choice and is never pressed for them.
- **Phones: no small scroll box inside a scrolling page.** The code list (Code Cart) and reading passages now grow, and the page itself scrolls. Before, a finger placed on them scrolled nothing.
- **Fix: step-by-step lessons stopped moving on by themselves after the first step** when the same "▶ Étape suivante" button stays on screen (Labo des Maths lessons). The re-arm check sat after an early return and never ran.
- **Test fix that matters:** the PLAY, MAP, JOURNEY, RACE and PAY test fixtures were wiped by the one-time storage clean-up, so the play test only ever ran Maternelle games, under the welcome card. Now the fixtures set the clean-up flag: the play test really plays MAT, CE1, CE2 and CM2 (260 games, up from 148), which is how the theatre, Code Cart and drawing issues above were found.
- **Old versions no longer stay open on a phone.** If an update arrives while a child is in a game, the app now reloads the moment they are back on the map (before, it waited for a manual reload).

## v1.79.1 — 2026-12-08
- **Prépa École explains like the island lessons.** A wrong answer in a revision test or in topic practice now opens the same teaching, right under the question: ① the steps appear one by one, ② the animated 3D demo plays phrase by phrase in the warm slow voice (the phrase being said lights up and the picture moves on it), ③ the trick to remember. "Question suivante" waits until the explanation ends (or "J'ai compris"); "🔁 Revoir" replays it.
- **Tiny phones:** below 300 px the map's Prépa button shows just 🎓 so the ⭐ counter stays on screen.
- **Official mock exams keep exam conditions** (no help during the test); on the results page every missed question has a "🎬 Voir l'explication animée" button.

## v1.79.0 — 2026-12-08
**School prep separated from the games and turned into a guided path; nothing on screen stands still.**
- **🎓 Prépa École** is now its own button on the map (next to 🏠), no longer one island among the games. The game-island count no longer includes it.
- **A guided path instead of one crowded page.**
  - Home: 4–5 big choices — *Réviser une matière* (marked "Commence ici"), *Passer un examen blanc*, *Mes points faibles* (only when there are some), *Défi contre le robot*, *Un sujet précis*. The official programme folds into one line.
  - Revise: an animated 3-step bar ① Trimestre → ② Matière → ③ C'est parti, one question per screen, the current term marked "⭐ Maintenant" (from today's date), the first subject not yet done highlighted, then a summary card and one big ▶ COMMENCER.
  - Exams: the mock exams in order (Bilan T1 → Bilan T2 → Grand Examen Blanc), the next one to take highlighted.
  - Every step is read aloud, and ◀ Retour goes back one step.
- **The progress strip no longer covers the Prépa screens.**
- **Everything moves.** Decorative characters, animals, plants and props in every game now breathe or sway; the tug-of-war lion and Kiko lean back and pull, the rope trembles, and each point yanks it with a dust puff. Tappable answers stay still. Turned off when the phone asks for reduced motion.

## v1.78.1 — 2026-12-08
- **Fix: Quiz Battle robot bar stopped.** The robot's countdown bar used a CSS transition started in the same frame it was drawn, so phones skipped it and the bar sat empty. It is now driven by the clock: it runs down smoothly and empties exactly when the robot answers, and freezes where it was when the child answers first.

## v1.78.0 — 2026-12-08
**38 countries, each with its own flag, curriculum and class names.**
- **New countries.** French-speaking Africa: Côte d’Ivoire, Sénégal, RD Congo (Kinshasa), Congo (Brazzaville), Gabon, Bénin, Togo, Burkina Faso, Guinée, Niger, Tchad. English-speaking Africa: Nigeria, Ghana, Kenya, Uganda, Tanzania, Rwanda, South Africa, Zambia, Zimbabwe, Malawi, Sierra Leone, The Gambia, Botswana, Mauritius. Europe: Luxembourg, United Kingdom (England), Ireland, Malta — alongside Cameroon, France, Belgium, Switzerland, Italy, Spain, Canada and the US.
- **Their own school classes.** The class pills show each country's real class names (e.g. Nigeria Nur. · Pry 1…Pry 6, RD Congo Mat. · 1re…6e, Kenya PP1–PP2 · Gr.1…Gr.6, England Nursery · Reception · Y1…Y5–6), mapped by content to the game's bands; the end-of-primary exam is the country's own (CEPE, CFEE, ENAFEP, FSLC / Common Entrance, KPSEA, PLE, PSLE, KS2 SATs…). Framework and mapping per country: `docs/CURRICULA.md`.
- **Real drawn flags** (flag emoji do not show on Windows) on step 1 of the first launch, in the country picker (grouped: French-speaking Africa, English-speaking Africa, Europe, North America), on the ⋯ menu and on the hero's flag, cape and shirt.
- **Heroes in each country's colours**, darker skin by default for African countries, and "Mon pays" questions (capital, continent, a landmark) for every country.
- **Fix: invite and save links on a new phone.** On a first visit the offline service worker reloaded the page about a second after it opened, which lost `?join=` (group invite) and `?restore=` (cloud save) links. Both links are now kept on the device until they are handled, so they survive that reload.
- **CI:** the CURR gate now checks 38 countries and 46 class-year expectations.

## v1.77.0 — 2026-12-07
**No more stuck games, games move on by themselves, a progress strip in every game, and a new programming island.**
- **Stuck games fixed.** Opening 💡 → 🎬 Démo 3D during a game and closing it stopped the game's timers (the bubble-sorting sea went empty for good). The demo now only stops the voice.
- **Nothing cut at the edge.** On tall phones the game area was cropped at the sides; it now always fits the screen, and pop-bubbles keep room for their drift.
- **Games move on by themselves.** Every "next level / continue / finish" control and the end-of-chapter card advance on their own after the voice ends (a countdown bar fills; a tap skips the wait).
- **Progress strip in every game.** One segment per round, the current one fills inside the round (bubbles sorted, fish caught…), and a label says how many are left ("2/5 · encore 3").
- **New island: Robo-Lab de Kiki (programming).**
  - Chapters by age: Suis les flèches (MAT→CP), Avance et tourne (CE1–CE2), Boucles « répète » (CE1→CM2), SI… ALORS… (CE2→CM2), Mes fonctions F1 (CM1–CM2), Chasse au bug (SIL→CM2).
  - Each chapter has its own step-by-step 🎬 demo, a first level guided by the hand, and a traced run: the block being executed lights up, Kiki leaves numbered footprints, and the failing block turns red.
  - A condition must work on two different maps; a loop or function must fit in a few slots, so the child has to find the pattern.
- **Conversions shown, not just told.** km → m, kg → g, L → cL now use an animated measure table: the number sits in its column, an arrow hops ×10 to each next column while a highlighted 0 drops in, "+ 000" is braced, then the small part slides up into its columns ("2 000 + 200 = 2 200 m"). It plays in the lesson (voice-synced, one zero per phrase), on the "À TOI" card (the method on 1 km) and in the 💡 hint (the question's own number). Hours → minutes get 60-minute bars.
- **Jigsaw pieces** always stay fully on screen.
- **CI:** new PLAY gate — every game played on a 320×735 phone (MAT/CE1/CE2/CM2): never stuck, never waiting on a next tap, nothing cut at the edge, progress strip on.

## v1.76.0 — 2026-12-07
**Country first, a hero the child designs, groups anyone can create, encouraging leaderboards, payments with a free trial, and automatic saving.**
- **First launch: country, then hero.**
  - The child picks a country (flag), then designs a hero: a person figure, not only animals.
  - Ready-made heroes per country, then skin, hair, clothes and colours, a cape, a cap or crown with the child's own name, a flag on the cape or shirt, and a prop.
  - Animals are still available. The hero can be changed any time (⋯ → 🦸 Mon héros, or ✏ on the buddy chip).
- **Change country any time, and come back.**
  - Each country keeps its own progress (classes, stars, chapters). Switching back restores it.
  - Hero, language, groups, gifts and the family code are shared across countries.
- **Groups anyone can create.**
  - Any child, parent, teacher or school can create as many groups as they like (⋯ → 🏁 Groupes et courses).
  - One big **Invite** button: WhatsApp, SMS, email, copy link, QR code, or the phone's own share sheet. The link opens the game straight into the group.
  - Children can join groups in their own or another country; each race uses the questions of its group's country.
- **Leaderboards that encourage.**
  - The ranking rule is shown on every board: answers found first, then answers found on the second try, then effort, then speed.
  - A miss gives a second try that still earns points, and every try earns 💪 effort points. Nothing is ever taken away.
  - Trophies for several categories (most answers found, never gives up, best streak, fastest), so many children win something.
  - A medal needs at least one answer found.
- **Payments (off until the Super Admin turns them on).**
  - Free trial first (days set by the Super Admin), then a friendly card for the child (no prices). A grown-up check (family PIN or a multiplication) opens the parents' page.
  - Mobile Money (CinetPay: Orange Money, MTN MoMo, Wave, Moov…) and cards (Stripe).
  - The Super Admin console (`play.html?admin=1`) decides what is paid for (each child, group creators, each race, schools), the price per country and currency, the trial length and school seats.
  - Group creators who pay make their groups free to join; schools get a school code for their pupils.
  - Payments are confirmed on the server (signed Stripe webhook, CinetPay re-check), never trusted from the browser.
- **Save work and progress.**
  - ⋯ → 💾 Ma sauvegarde: download a save file, open it on any device, or get a 10-character cloud code (and a `?restore=CODE` link).
  - **Autosave:** progress is saved on the device after every answer and copied to the cloud after each completed activity and when the app is closed.
- **CI:** new HERO + SAVE and PAY gates run on every push.

## v1.75.0 — 2026-12-07
**Voice-clocked lessons, true worked examples, a map that fits every screen, group races, and a CI that audits the whole game.**
- **The picture follows the voice.**
  - Narration is spoken phrase by phrase, with real pauses at commas, colons, full stops and "…", at a warm slow pace (neural Denise/Jenny, device-voice fallback).
  - Each phrase fires its own picture action, and the phrase being said lights up (karaoke).
  - Lola the ladybug walks each side exactly while its length is spoken, and each number joins the sum when it is said.
  - The per-activity 3D demo parts now appear on their phrase.
- **Lessons tell the truth.**
  - Perimeter is rebuilt on the child's own shape and unit (triangle in cm, rectangle, square).
  - Area is rebuilt the same way (rug, rectangle, square, triangle = half of a rectangle), with a tens split for ×11/×12.
  - "2/3 of 24" now teaches 16, not 8.
  - Impossible triangles are no longer generated.
  - Numbers sit in measured rows and never overlap; phones get labels 28 % bigger.
- **The map works on every screen.**
  - One adaptive island trail, with 1–6 columns by width; labels wrap inside their cell and stay at least 9 px.
  - HUD buttons fold into ⋯ when they don't fit (zoom and large text too).
  - The version tag moves into ⋯ on phones.
  - The class dock goes to two rows so every class is visible.
  - The buddy chip never covers the dock.
  - ⬅ on an island's intro card now leaves the island.
- **Course de groupe** (⋯ → 🏁):
  - A teacher or parent creates a race and shares a 6-letter code.
  - Every child plays the same seeded questions; points come from right answers, speed and streaks.
  - A live leaderboard ranks most points first, then the fastest finish.
  - Parents and teachers can watch live.
  - The podium gets 🥇🥈🥉 plus the promised gift; every finisher gets a sticker.
  - Each child's race history appears in the Parents' space.
  - Without internet, the race runs on one shared tablet.
  - Backend: new race endpoints on the OVH sync service, proxied by a Cloudflare Pages Function (`/api/race`) with a 3 s edge cache.
- **CI audits everything.** `.github/workflows/ci.yml` runs on every push, PR and Monday:
  - the logic job runs all-games, new-games, world-smoke ×4, duel, CURR and LESS;
  - the browser job runs MAP, RACE, JOURNEY, every-button and the 250 px phone test.
- New gates: `scripts/lesson-test.mjs`, `scripts/map-gate.mjs`, `scripts/race-test.mjs`, `scripts/journey-test.mjs`.

## v1.74.0 — 2026-12-07
**Country curriculum mode — France, Belgium, Switzerland, Italy, Spain, Canada (Québec, Ontario) and the US.**
- **Pick your country** with the new flag pill at the start of the class dock (or ⋯ → *Mon pays*). The 7 class pills then show that country's own classes (PS–MS…CM2, M1–M2…P5–P6, 1H…7H–8H, Infanzia…5ª, Infantil 3–4…5º–6º, Maternelle 4 ans…5e–6e, JK…Gr.5–6, Pre-K…Gr.5–6) with the child's age. Each pill opens the band whose lessons match that class. Africa (MAT→CM2) stays the default, and progress is kept.
- **Curriculum audit, three fixes:**
  - Area (tile counting) and first fractions (1/n of a number, which slice is bigger) now start one year earlier, matching US Grade 3, Italian 3ª and French CE2.
  - Times tables continue to 10×10 at band 5 and 12×12 at band 6, matching Ontario and French CM1–CM2.
  - *Mon pays* asks about the chosen country.
- The end-of-primary mock exam takes the country's name (CEB, INVALSI 5ª, EQAO, Repères CM2, State test…).
- New release gate `scripts/curriculum-gate.mjs` (CURR law) and the source-backed record `docs/CURRICULA.md`.

## v1.73.0 — 2026-12-07
**Every screen, every class, every activity — and four new islands.**
- **Adaptive game frame**: the game now fits phones (250px+), folds, tablets, laptops and desktops. A reserved HUD band (⬅ back · 🏠 · FR·EN · 🔊 · 💡 · 🗣 · ⋯ · ⭐) and a caption/progress band sit ABOVE the stage, so nothing can hide under them. The stage fits below the bands, squarish screens pick the bigger layout, backgrounds bleed to the edges, and over-long text auto-shrinks to fit.
- **⬅ Back button in every game** (plus the phone/browser back gesture). The old 📚 button was hidden under the companion chip.
- **No more "restart after completion"**: completion is final (scene frozen, no round spawns behind the cheer card), ✕ returns to the chapters, and "next chapter" can never be the same one.
- **The right demo for every exercise**: ~70 per-activity 3D worked examples. Each uses the same exercise type and class numbers, with a ring and hand on each step's focus, and auto-plays on the first visit of each activity. Fixed: counting showed a number line; "19 + ? = 21" showed "? + 4 = 9"; the demo card overflowed the screen.
- **New island — Arène des Mots** (replaces Studio Rythmo), played against Kiko the chameleon: vocabulary tug-of-war, grammar kart race (drag-and-drop) and dictionary steal-duel. Pre-readers (MAT/SIL) get listen-and-touch-picture versions. FR + EN, rematch on loss.
- **New island — Champs de Kofi** (replaces the Biscuit clinic): drag-and-place farm strategy against Bouki the hyena, who grabs land and raids unguarded fields. Includes guard dogs, changing market prices and 50 % raids at CM; a little 3×3 field for MAT/SIL.
- **New island — Studio Code-Cartoon**: type real FR/EN commands, watch the picture build line by line, then ▶ animate a mini cartoon. Includes loops and friendly "did you mean…?" help; tap-chips for SIL/CP.
- **New island — Tour du Monde des Langues**: Spanish, German and Chinese (with pinyin) via native neural voices. Children learn first, then win passport stamps against Zazou the zebra; CE2+ play a reading-and-meaning duel.
- **Native voice fixed on Cloudflare**: the app asked `?text=&lang=&rate=` but the function only read `t/l/r`, so every child heard the device fallback voice. Both dialects are now accepted, and es-ES / de-DE / zh-CN voices were added (Pages function + OVH TTS).
- **Bugs found by the new gate and fixed**:
  - Number-frog flag could land past the end of the line (CE1+, unwinnable).
  - Memory cards drawn above the screen.
  - Bubbles "?" overprinted the equation.
  - Landscape jigsaw tray fell off-screen.
  - Builder and jigsaw pieces were cut at phone edges, and jigsaw pieces overlapped.
  - Crossword clue off-screen.
  - Duplicate activities: MAT "Puzzles images" was the same game as "Formes"; the Safari capitals tour copied the countries tour.
  - Map subject pills overprinted neighbours, and the phone class dock covered islands.
- **Gates**:
  - `scripts/all-games.mjs`: 10 screen shapes × MAT→CM2 × all 442 activities, with laws VIS, BAND, BOX, OVER, DUP, DEMO, FLOW and CRASH.
  - `scripts/new-games-test.mjs`: plays the 4 new islands to the end in FR + EN.
  - Legacy world smoke now reads the real viewBox.

## v1.72.0 — 2026-12-07
- **Échecs rebâtis : ⚔️ Défie Bongo l'IA !** (porte `duelai`, CP→CM2) — de vrais mini-échecs 6×6 contre une IA minimax (3 niveaux 🙂💪👑 qui montent quand l'enfant gagne), coaching en 4 ÉTAPES bloc par bloc (sautable, jouable pendant le coach), cases légales allumées (vert = libre, rouge = capture), pion qui capture en diagonale, promotion en dame, 💡 INDICE (le moteur montre le meilleur coup), 🔁 REVANCHE à volonté — Loi du Raté respectée (jamais forcé).
- **Grenouille des nombres réparée** : « Tu es sur N » et « a + b = ? » s'imprimaient l'un sur l'autre (y 120/122) et sous la barre du téléphone — désormais séparés et sous le HUD dans les deux orientations.
- **Nouveau palier tablette au portail de test** : la suite impose maintenant 5 formats — paysage bureau, 412×915, 390×844, 250×540 et **768×1024 (tablette)** — zéro débordement/chevauchement partout.
- Pastille copain réduite sur écrans ≤ 360 px pour ne jamais couvrir le contenu du jeu.

## v1.71.2 — Voice on Cloudflare, solved: OVH synthesizes, the edge caches

- Diagnosis trail (live, step by step): the Pages function answered ping but synthesis died → the test fetcher was stripping the bare `t` param (added `q` alias) → with params fixed, the Edge speech service answered **403 Invalid Request** to the WebSocket upgrade → ported the exact **Sec-MS-GEC v2** token (CS64+SHA-256, verified byte-identical to the msedge-tts library) → still 403: **Microsoft blocks Cloudflare egress IPs**, not the token.
- Fix: `ops/ovh-school-game/tts/` — a tiny Node 22 + msedge-tts container (the path proven on the former platform) on loopback :8093 behind Caddy at `/school-game-tts/*`; the Pages function now proxies to it FIRST and caches each sentence 30 days at the edge (direct-socket kept as a long-shot secondary + full dbg mode). Client probe unchanged (same-origin `/api/tts`).
- Until the OVH secrets are configured the voice falls back to the device speech exactly as before — nothing got worse; the moment the box deploys, native voice returns worldwide through Cloudflare's cache.

## v1.71.1 — Cloudflare is home: the neural voice and PIN e-mail live again as Pages Functions

- The move to Cloudflare Pages silently killed both legacy serverless endpoints (the site fallback page was served instead of audio). Ported:
  - `functions/api/tts.js`: native Edge-TTS WebSocket implementation on the Workers runtime (speech config + SSML over the socket, binary mp3 frames collected to turn.end, Sec-MS-GEC DRM token via crypto.subtle) — the Node msedge-tts package cannot run on Workers. Edge-cached 30 days per sentence.
  - `functions/api/send-pin.js`: same contract as before via Resend; needs `RESEND_API_KEY` in the Pages project env (501 + offline fallback until set).
- Voice probe candidates updated: same-origin first, natclass.pages.dev as the absolute fallback — the dead legacy URL removed.
- SchoolGameSoul §2 rewritten: GitHub repo is now meteilhip/Natclass; PRODUCTION = Cloudflare Pages (auto-deploy on push, Functions in functions/api/); The former platform is a legacy redirect, never to be targeted. OVH keeps the mirror + family-sync service.
- Four-configuration gate ALL CLEAR.

## v1.71.0 — Merge: owner-asks build (block method, pure Miss Law, sum-ups, check-digit codes) onto the v1.70 line

- Carries everything below from the parallel v1.63 build:
## (was v1.63.0) — Owner asks (Natclass): the BLOCK METHOD, the pure Miss Law, the named companion, island sum-ups, typo-proof codes

- **🧱 The block method** (`blockSolve`): every maths question can open a 1-2-3-4 numbered STEP STRIP — each step highlighted as it happens, narrated in sync at a slow warm pace, one tap per step, always skippable. The visual tool is inferred from the topic + the question's own numbers: ten-frame for additions, number line for subtraction, Singapore BAR MODEL for fractions/percent (the block approach), equal groups for ×/÷, part-whole box for equations, aligned-comma column for decimals. Reached from the 🧱 BLOCS button on exam/training questions and from every miss.
- **The MISS LAW, pure**: on any miss the child chooses — 👀 VOIR COMMENT (blocks) / 🔁 RÉESSAYER / ⏭ PASSER — wired into the Grand Défi race (same question re-asked after see-how or retry; the answer is only revealed if the child chooses to skip) and the Théâtre quiz (the automatic two-miss reveal is gone). One miss is logged once for the corrections sheet, however many retries follow; a retried success earns praise, never a hidden score.
- **The companion is the child's**: first map visit offers 4 friends (🐵🦁🐸🦉) to pick AND name; demos star the chosen friend with its name — and from CE2 (d≥4) it steps back (smaller, unnamed).
- **Island sum-up**: the Grand Défi win sheet now opens with "📜 Tu sais maintenant :" naming the topics mastered on that island.
- **Typo-proof family codes**: the 10-character sync code now ends in a check digit (mod-32 polynomial): 4,000 simulated single-letter typos produced 0 false accepts — a typo can never open another family.
- **docs/OWNER-ASKS.md** published: the owner's own asks, item by item with status, carried into every future brief and test report (Dec 6 rule); TEST-LAWS references it.
- Four-configuration gate (incl. 250×540) ALL CLEAR.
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
- Activation (owner steps): verify nateiva.com in Resend and add `RESEND_API_KEY` in the hosting dashboard → the e-mail path turns on by itself.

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

## v1.49.0 — Real neural voices on the former platform + animated balance in Archimedes lab (2026-11-29)

### 🗣 Native speakers, finally everywhere
- New serverless endpoint **/api/tts** on the former platform: studio neural voices **fr-FR-Denise** and **en-US-Jenny** via Microsoft Edge's free read-aloud service — no API key needed. The game probes it first and uses it for all narration; CDN caches each spoken line for instant replays. OVH visitors reach the same endpoint cross-origin.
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
- The game now probes two neural-voice sources: its own /tts, then the OVH neural endpoint — so the hosted site also gets Azure fr-FR-Denise / en-US-Jenny the moment the OVH voice service is up. Until then it falls back to the phone's best native fr-FR/en-US voice.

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
- **"Version did not update" fixed**: the old service worker was cache-first for the page itself (every visit served the previous deploy) and was never re-registered, leaving stale zombie workers in browsers. `sw.js` is now **network-first for pages** (cache only as offline fallback, cache-first kept for audio/images), properly registered from the app, and served at the root on the former platform too. All version badges unified at v23.0 (v1.16.0).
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
- Document the GitHub, hosting, and OVH deployment pipeline.

## 1.1.0 — 2026-11-04

- Reframed the arcade as a premium illustrated field guide with a bilingual adventure entry point.
- Added original Léo and Kiki savanna artwork plus six subject illustrations for the game library.
- Introduced a matrix-style animated answer board for math arcade activities and clearer explore/play/master labels.
- Self-hosted Fredoka and Nunito fonts, improved focus visibility, and respected reduced-motion preferences.
- Kept Nateiva's curriculum, bilingual narration, class selection, and progression; aligned app and package versions.
