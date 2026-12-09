# Mandatory Pre-Implementation Rules

0. **Dedicated Host for Bilingual Kids Educational Game:**
   This workspace (`bold-nobel` / `nateiva-school-game`) is the **designated, sole host for all conversations, planning, curriculum design, and code implementation of the Bilingual Kids Educational Game** (*Nateiva School Game* / *EduKids*).
   All discussions regarding French/English bilingual education, learning activities, interactive simulations, and kids arcade gameplay strictly belong here. External creator platform projects (e.g. *ORRA*) are housed separately in their own repositories.

1. **Read [SchoolGameSoul.md](./SchoolGameSoul.md) FIRST:**
   Before planning, writing, modifying, or deploying any code in **Nateiva School Game**, you MUST read `SchoolGameSoul.md` and follow all architectural, pedagogical, UI, GitHub (`https://github.com/meteilhip/Nateiva-School-Game`), Vercel (`https://vercel.com/nateiva-s-projects/nateiva-school-game`), and OVH VPS deployment rules defined within it.

2. **Expo Versioned Docs:**
   Read the exact versioned docs at https://docs.expo.dev/versions/v57.0.0/ before writing any Expo/React Native code.

3. **Always Track Version:**
   Every change must increment and document the semantic version in `package.json` (current: `v1.1.1`).

## Nateiva Gold Standard (read before any build)
Every person and AI agent (Claude, Codex or other) must read [`docs/NATEIVA_GOLD_STANDARD.md`](docs/NATEIVA_GOLD_STANDARD.md) before planning, building, testing or releasing anything here.
- Every PR (Pull Request) and every PRD (Product Requirements Document) ends with the **Gold Standard Scorecard**: 16 categories (saves time, easy, frictionless, reliable, secure, connected, affordable, built for the masses, attractive, sleek and clean flow, real pain, partners, market size, Innovator's Dilemma, Blue Ocean, Purple Cow), each scored 0–10. **Every category must be ≥ 8/10**, or the owner accepts the gap in writing.
- **What we show is what we verify:** statuses name what was checked, the source and the date; never promise what we did not verify.
- Build roles: **Claude leads** the build and writes the scorecard; **Codex tests**, tries to break each flow and re-scores independently.
- Skill: `.claude/skills/nateiva-gold-standard/SKILL.md`. This repo's own process rules (versioning, data safety, deploy) still win on process.
