# SchoolGameSoul.md — Nateiva School Game Core Identity & Engineering Constitution

> **MANDATORY PRE-IMPLEMENTATION DIRECTIVE:**
> Every developer and AI coding agent MUST read and strictly adhere to `SchoolGameSoul.md` before designing, modifying, building, or deploying any feature in this repository.

---

## 1. Project Identity & Canonical Naming
- **Official Project Name:** **Nateiva School Game** (`nateiva-school-game`)
- **Primary Audience:** Children in **Kindergarten (*Maternelle*) and Primary School everywhere in Africa** across all class levels:
  - **MAT (Maternelle 1, 2, 3 / Pre-K, Nursery & Kindergarten / PP1–PP2 / Crèche, ages 2–5):** 100% Audio-First, colors, shapes, animal sounds, counting 1–10, African fables, sensory exploration.
  - **SIL / CI / CP1 (Grade 1 / Primary 1, ages 5–6):** Vowels, consonants, CV syllables (*ba, ma, ta, li*), numbers 1–20, simple addition, floating/sinking, germination.
  - **CP / CP2 (Grade 1–2 / Primary 2, ages 6–7):** Digraphs & nasal sounds (*ou, on, ch, an, in*), numbers 1–100, mental addition & subtraction, water cycle & plant organs.
  - **CE1 (Grade 2 / Primary 2–3, ages 7–8):** Polysyllabic reading, grammar (noun/verb/adjective), multiplication tables (2–5), geometry shapes, states of matter.
  - **CE2 (Grade 3 / Primary 3–4, ages 8–9):** Reading comprehension of African & world tales, conjugation, multiplication tables (6–9), division, perimeter, compass & electricity.
  - **CM1 (Grade 4 / Primary 4–5, ages 9–10):** Fractions, decimals, area ($L \times l$), solar system, energy & water cycle, morphology & prefixes.
  - **CM2 (Grade 5–6 / Primary 6 / CEP-FSLC-KCPE-PSLE Prep, ages 10–12):** Proportionality, percentages, algebraic balance scale, 3D volume, photosynthesis, Ohm's law & Archimedes buoyancy.
- **Mission:** Deliver an Apple-grade, video-game quality bilingual (French & English) educational arcade and interactive simulation platform tailored for Kindergarten and Primary Schools across all African countries (Francophone, Anglophone, and Bilingual curricula: CONFEMEN, PASEC, WAEC/NERDC, CBC, MINEDUB/MINEDUC).

---

## 2. Canonical Repository & Deployment Pipeline (Non-Negotiable)
All code changes, features, and assets in **Natclass (Nateiva School Game)** MUST be committed to GitHub `main`. Production is **Cloudflare Pages** (auto-deploy from `main`); the OVH VPS mirrors the app and hosts the family-sync service:

1. **GitHub Repository (`origin`):**
   - **URL:** [https://github.com/meteilhip/Natclass](https://github.com/meteilhip/Natclass) (renamed from Nateiva-School-Game; old remotes redirect)
   - **Branch:** `main`
   - **Command:** `git push origin main`

2. **Cloudflare Pages (PRODUCTION):**
   - **Live URL:** [https://natclass.pages.dev](https://natclass.pages.dev)
   - **Deploy:** automatic on every push to `main` (no command)
   - **Serverless endpoints:** Cloudflare **Pages Functions** in `functions/api/` — `tts.js` (native Edge-TTS WebSocket implementation on the Workers runtime; the old Node msedge-tts package does not run there) and `send-pin.js` (needs `RESEND_API_KEY` in the Pages project's environment variables)
   - **Legacy:** the old project on the former platform only redirects here; its functions are retired — never point code at it

3. **OVH VPS Application Environment:**
   - **VPS:** `vps-6964d2a4.vps.ovh.us` (`15.204.82.200`)
   - **Deployment user:** `ubuntu`
   - **Project root:** `/opt/nateiva-school-game`
   - **Compose project/network/container prefix:** `nateiva-school-game`
   - **Public route:** `https://vps-6964d2a4.vps.ovh.us/school-game/`
   - **Private upstream:** `127.0.0.1:8091` behind the existing Caddy service
   - **GitHub workflow:** `.github/workflows/deploy-ovh.yml`; it remains gated by repository variable `OVH_DEPLOY_ENABLED=true` until the repository secrets `OVH_SSH_HOST`, `OVH_SSH_USER`, `OVH_SSH_PRIVATE_KEY`, and `OVH_SSH_KNOWN_HOSTS` are configured.
   - **Isolation:** keep the site files, Compose project, container, network, and environment file under `/opt/nateiva-school-game`; never reuse another app's container names, network, volume, or `.env.production` file. The Caddy path handler is the only shared edge-proxy entry.
   - **No public container port:** the web container binds to loopback only; Caddy owns public ports 80 and 443.

---

## 3. UI/UX & Aesthetic Soul (Apple × Coca-Cola Design System)
- **Floating Cards & Levitation:** All cards use Apple squircle curvature (`24px`), frosted glass (`backdrop-filter: blur(24px)`), and staggered floating animation (`@keyframes appleFloat`).
- **Sleek Defined Borders:** Every card, navbar, level pill, and interactive control uses a crisp, visible `2px solid rgba(17, 24, 39, 0.24)` border (`--border-card`), elevating to a glowing Coca-Cola red border (`#E5252A`) on hover/active states.
- **Lustrous Red Accents:** Primary actions, active levels, and progress indicators use signature high-gloss gradients (`linear-gradient(135deg, #FF2A32 0%, #E5252A 100%)`).
- **Level-First Flow:** Students select their Level (`Niv 1`–`Niv 5`) and Grade (`MAT`–`CM2`) first; the game cards dynamically rearrange and adapt their curriculum and difficulty based on that selection.

---

## 4. Pedagogical & Gameplay Laws
1. **Zero Repetition Across Activities:**
   - Every level consists of **3 Activities**, and each Activity contains **5 Exercises**.
   - Exercises and activities **MUST NEVER repeat** after a completed activity. Each activity and exercise within a level must present a distinct word, story, equation, maze map, tangram silhouette, African country geography mission, fun fact trivia question, or simulation challenge.
2. **Mandatory Subjects in Every Class Level (Kindergarten to Primary 6 / Maternelle to CM2):**
   - Every class selector pill displays **both its French and English class names** side-by-side (e.g., `🐣 Maternelle / Nursery & KG`, `🌱 SIL / Primary 1 (Grade 1)`, `🌿 CP / Primary 2`, `🌴 CE1 / Primary 3`, `🌍 CE2 / Primary 4`, `🦅 CM1 / Primary 5`, `🎓 CM2 / Primary 6`).
   - Selecting any class updates the **Class Curriculum Matrix Banner** and dynamically adapts every game's content and card badges to that exact class.
   - **Mandatory Core Subjects in ALL Classes:**
     1. **English Pronunciation & Bilingual Phonetics (`pronunciation_lab` + `reading_lab`)** — Mandatory in every class to help children master spoken English and French.
     2. **Text Comprehension & Bilingual Stories (`story_lab`)** — Synchronized audio reading + comprehension questions in every class.
     3. **Mathematics (`math_lab` + `comet`)** — Class-tailored counting, mental math, fractions, geometry, and algebraic balance.
     4. **Interactive Sciences (`chemistry`, `botany`, `density`, `circuit`)** — Real 2D tactile physics simulations adapted to each class.
     5. **Geography of African Countries (`africa_geography`)** — Interactive SVG Map of 49 African countries (flags, capitals, regions, rivers, landmarks) built from REA analysis of `VictorCazanave/svg-maps` & *Seterra Geography*.
     6. **Fun Facts & General Knowledge MCQ (`fun_facts_quiz`)** — Multiple-choice trivia game show covering African wildlife, inventions, space, human body, and culture.
2. **Automatic Progression:**
   - Completing all 5 exercises advances automatically to the next Activity (`Activité 1/3 -> 2/3 -> 3/3`).
   - Completing all 3 activities unlocks and advances to the next Level (`Niveau N -> Niveau N+1`).
3. **Native-Level Bilingual Narration & Pronunciation (FR / EN):**
   - Every instruction, phonics syllable, vocabulary word, story passage, and math prompt is narrated in studio-quality native French (`fr-FR-DeniseNeural`) and native English (`en-US-JennyNeural`), with automatic browser Web Speech API fallback on static cloud hosts.
   - Pre-schoolers (*Maternelle*) can play 100% by listening without needing to read text prompts.
4. **Real Tactile Physics & Arcade Simulations:**
   - Science and arcade modules must feature genuine HTML5 Canvas 2D physics, direct finger/mouse drag-and-drop manipulation (pouring liquids in chemistry, watering & sunlight in botany, buoyancy in Archimedes' tank, closing the knife switch in circuits, steering the ship in Comet Defender), and real-time visual feedback.

---

## 5. Single Localhost Architecture
- Local development and testing must run on a **single unified localhost port (`http://localhost:8081`)** serving both the web application (`index.html`, `public/*`) and the `/tts` neural voice endpoint—never split across multiple ports.
- Always sync the HTML targets (`index.html`, `play.html`, `public/index.html`, `public/play.html`) before committing and deploying. (The separate arcade build, `arcade.html`, was retired on 2026-12-12 — there is one game build only.)

---

## 6. Testing Laws (Release Gate)
Every release MUST pass, before any push: `node scripts/all-games.mjs` (10 screen shapes from 250×540 phones to 1920×969 desktops × every class MAT→CM2 × every activity), `node scripts/new-games-test.mjs`, the legacy `scripts/world-smoke.mjs` in its four configurations, `node scripts/duel-test.mjs`, and `node scripts/curriculum-gate.mjs` (CURR law: every supported country — Africa, France, Belgium, Switzerland, Italy, Spain, Québec, Ontario, US — shows its own class names, mapped by content, and each class reaches the maths its official curriculum sets that year; see `docs/CURRICULA.md`), `node scripts/lesson-test.mjs` (LESS law, phone + desktop widths), and in real Chrome `node scripts/map-gate.mjs` (MAP law), `node scripts/race-test.mjs` (RACE law), `node scripts/journey-test.mjs` (JOURNEY law), `node scripts/hero-test.mjs` (HERO + SAVE laws), `node scripts/pay-test.mjs` (PAY law) and `node scripts/play-test.mjs` (PLAY law: every game is PLAYED on a 320×735 phone — it is never stuck with nothing to tap, never waits on a "next" tap (every next / continue / finish control and the end-of-chapter card move on by themselves), nothing tappable is cut by the screen edge, and every game shows its progress strip). The CI workflow (`.github/workflows/ci.yml`) runs all of them on every push, pull request and every Monday. Lessons and demos are VOICE-CLOCKED: narration is spoken phrase by phrase with real pauses at punctuation, and every picture action fires on its phrase. The binding law, documented in [docs/TEST-LAWS.md](./docs/TEST-LAWS.md): **no overflow and no overlap/overshadow of boxes, writing, images, symbols or text on any screen, phone to desktop**, enforced by the VIS / BAND / BOX / OVER laws on the real stage viewBox, together with DUP (no duplicated activity), DEMO (every activity has its own matching worked-example demo) and FLOW (an activity never restarts after completion). The game itself guarantees it through the v1.73 adaptive game frame (reserved HUD band, fit-to-screen stage, background bleed, text auto-fit, ⬅ back button in every game). Scaled games are discontinued (see `docs/GAME-MATRIX.md`): every class band gets a purpose-built mechanic with an acted, step-by-step, highlighted demo at a child's pace.
