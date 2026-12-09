# The Nateiva Gold Standard

**What it is:** the doctrine and principles every NATEIVA SARL product follows: apps, platforms, sites, PRDs (Product Requirements Documents) and features, now and in the future.
**Who must read it:** every person and every AI agent (Claude, Codex or any other) **before** planning, building, testing or releasing anything in this repository.
**The rule:** every build and every PRD ends with a **Gold Standard Scorecard**. **Every category must score at least 8 out of 10.** A category under 8 blocks the release until it is fixed, or until the owner (Noah Eteme) writes in the PR (Pull Request) that he accepts the gap and why.

Skill that runs this review: `.claude/skills/nateiva-gold-standard/SKILL.md` (also saved as a Claude skill).

---

## 1. The principles (one line each)

| # | Category | We pass when… | How we measure |
|---|---|---|---|
| 1 | **Saves time** | The task takes fewer steps than what people do today | Count taps, typing, codes and waits for the top 3 tasks, before and after |
| 2 | **Easy** | A first-time phone user finishes without help | Unaided completion rate with real users; simple words, no jargon |
| 3 | **Frictionless** | Defaults filled, no form when we already have the data, one tap where possible; payments look like what people already do (mobile-money PIN, USSD, agent cash, card) | Repeat task ≤ 3 taps (pay a saved bill: 2 taps + approval) |
| 4 | **Reliable** | Works on low-end phones and bad networks; clear states (pending, confirmed, failed, unknown); never double-charges | Offline queue, error states shown, idempotent payments, uptime |
| 5 | **Secure** | Least data, encryption, passkeys, consent before sharing, read-only shares that can be revoked, no secrets in code | Security review, tenant isolation tests, no secrets in git |
| 6 | **Connected** | Easy integration with the tools people already use (WhatsApp, dispatch software, banks, job boards, other Nateiva products) | Working import/export or API for the top 2 tools |
| 7 | **Affordable** | Free core; price low and simple enough for the mass market; every price explained | Price vs. the customer's money saved or earned (target ≥ 3×) |
| 8 | **Built for the masses** | Works rural and urban, basic phones (USSD/SMS), several languages, accessible (WCAG — Web Content Accessibility Guidelines — 2.2 AA) | Languages, basic-phone path, accessibility check |
| 9 | **Attractive to the masses** | People want to open it: warm, proud, local, not corporate | First-impression test with 5 target users |
| 10 | **Sleek, premium, clean, unclogged, simple flow** | Few elements per screen, one primary action, clear hierarchy, polished transitions and animation | Elements per screen, one red/primary button per screen, motion check |
| 11 | **Solves a real pain** | We can name the pain, who has it, and the proof (interview, data, our own business) | Logged interviews or data; willingness to pay |
| 12 | **Partners make it huge** | Named partners multiply reach in each country (banks, mobile money, telcos, brokers, job boards, dispatch tools, associations) | Partners-by-country table with "verified (source)" or "to verify" |
| 13 | **Huge addressable market** | Market sized with a stated method (users × price × frequency), calculation shown | Calculation and source in the PRD |
| 14 | **Innovator's Dilemma** (Christensen) | We start with customers incumbents ignore (too small, too poor, too local), simpler and cheaper, then move up | Who is overserved or not served; our entry price vs. incumbents |
| 15 | **Blue Ocean** (Kim & Mauborgne) | ERRC grid done: Eliminate, Reduce, Raise, Create — at least one "Create" nobody offers | ERRC grid vs. 2–3 nearest alternatives |
| 16 | **Purple Cow** (Godin) | Something remarkable people tell a friend about in one sentence; sharing is one tap | The one sentence; the shareable object |

## 2. Honesty rules (they apply to every score)

- **What we show is what we verify.** A badge or status says what was checked, by whom (source) and when (date). We never promise safety, legal compliance or an outcome we did not verify.
- Score from the real thing (screens, code, numbers), never from the description. If it is not there, write "missing".
- Every acronym defined; every figure explained (how it is calculated).
- No invented partnerships, prices or test results. Scripted click tests prove the screens do not break; only real users prove "easy".

## 3. How we build: Claude leads, Codex tests

| Role | Who | Does |
|---|---|---|
| Owner | Noah Eteme | Decides scope, approves releases, accepts any score under 8 in writing |
| Lead builder | Claude | Reads this file and the repo rules, plans, builds, writes the scorecard, opens the PR |
| Tester | Codex | Reads this file, runs every test, tries to break each flow (bad network, wrong input, double tap, other roles' data), re-scores the scorecard independently, reports gaps in the PR |
| Release rule | Both | Merge only when tests pass, both scorecards show every category ≥ 8, and the owner approves |

Repo rules (CLAUDE.md, AGENTS.md, README, release process, version bumps, data safety) always win on process. This doctrine adds the product test.

## 4. The Gold Standard Scorecard (copy into every PR and PRD)

```
## Gold Standard Scorecard — <product> <version> — <date>
Scored by: <Claude | Codex | person>   Evidence: <screens, files, numbers>

| # | Category | Score /10 | Evidence | Fix if < 8 |
|---|---|---|---|---|
| 1 | Saves time | | | |
| 2 | Easy | | | |
| 3 | Frictionless | | | |
| 4 | Reliable | | | |
| 5 | Secure | | | |
| 6 | Connected | | | |
| 7 | Affordable | | | |
| 8 | Built for the masses | | | |
| 9 | Attractive to the masses | | | |
| 10 | Sleek, premium, clean, simple flow | | | |
| 11 | Solves a real pain | | | |
| 12 | Partners make it huge | | | |
| 13 | Huge addressable market | | | |
| 14 | Innovator's Dilemma | | | |
| 15 | Blue Ocean (ERRC) | | | |
| 16 | Purple Cow | | | |

Lowest score: <n>/10 → PASS (all ≥ 8) | BLOCKED (list categories)
Partners by country: <table or link>
Top 3 changes with the biggest effect: …
What to cut: …
```

Scale: **10** proven with real users or data · **8–9** built and tested, small gaps · **5–7** built but unproven or clear gaps · **1–4** described only · **0** missing.
