@SchoolGameSoul.md
@AGENTS.md

## Nateiva Gold Standard (read before any build)
Every person and AI agent (Claude, Codex or other) must read [`docs/NATEIVA_GOLD_STANDARD.md`](docs/NATEIVA_GOLD_STANDARD.md) before planning, building, testing or releasing anything here.
- Every PR (Pull Request) and every PRD (Product Requirements Document) ends with the **Gold Standard Scorecard**: 16 categories (saves time, easy, frictionless, reliable, secure, connected, affordable, built for the masses, attractive, sleek and clean flow, real pain, partners, market size, Innovator's Dilemma, Blue Ocean, Purple Cow), each scored 0–10. **Every category must be ≥ 8/10**, or the owner accepts the gap in writing.
- **What we show is what we verify:** statuses name what was checked, the source and the date; never promise what we did not verify.
- Build roles: **Claude leads** the build and writes the scorecard; **Codex tests**, tries to break each flow and re-scores independently.
- Skill: `.claude/skills/nateiva-gold-standard/SKILL.md`. This repo's own process rules (versioning, data safety, deploy) still win on process.
