---
name: nateiva-gold-standard
description: Score any Nateiva app, platform, site, PRD or change against the Nateiva Gold Standard (16 categories incl. Innovator's Dilemma, Blue Ocean, Purple Cow); every category must reach 8/10. Use before building, before release, and when asked to check or review a repo.
---

# Nateiva Gold Standard review

Use this for every NATEIVA SARL product (Nattela, Natsela, Nateiva Services, Nateiva Learn, NatComply, Natclass, Horizon, Nateiva Tracker, school products and every future repo): when planning a feature, before a release, when writing or updating a PRD (Product Requirements Document), and whenever the owner asks to "check", "review", "audit" or "score" against the doctrine.

## Steps

1. Read the repo's own rules first: `CLAUDE.md`, `AGENTS.md`, `README`, the PRD, and `docs/NATEIVA_GOLD_STANDARD.md`. If the doctrine file is missing from the repo, add it (copy from meteilhip/Nattela `docs/NATEIVA_GOLD_STANDARD.md`) in the same PR and point `AGENTS.md` and `CLAUDE.md` to it.
2. Look at the real thing: screens or screenshots, flows, prices, code paths, test results. Never score from a description alone. If something is not there, write "missing".
3. Score the 16 categories from 0 to 10, each with one line of evidence:
   1 Saves time · 2 Easy · 3 Frictionless · 4 Reliable · 5 Secure · 6 Connected (easy integration with other tools) · 7 Affordable · 8 Built for the masses · 9 Attractive to the masses · 10 Sleek, premium, clean, unclogged, simple flow · 11 Solves a real pain · 12 Partners make it huge · 13 Huge addressable market · 14 Innovator's Dilemma · 15 Blue Ocean (ERRC grid) · 16 Purple Cow.
   Scale: 10 proven with real users or data · 8–9 built and tested, small gaps · 5–7 built but unproven · 1–4 described only · 0 missing.
4. **Gate: every category must be at least 8/10.** For each category under 8, give the smallest concrete fix (remove, merge, rename, add, price, test with users) and mark the release BLOCKED until fixed or until the owner accepts the gap in writing.
5. Add the partners-by-country table (below), the top 3 changes with the biggest effect, and what to cut. Harsh and honest: name the weak parts first.
6. Define every acronym and explain how every figure is calculated.
7. Put the scorecard in the PR description (builds) or in the PRD (documents), using the template in `docs/NATEIVA_GOLD_STANDARD.md`.

## What each doctrine checks
- **Innovator's Dilemma (bottom-up):** serve the customers incumbents ignore because they look too small; start simpler and cheaper ("good enough"), then move up without losing the bottom.
- **Blue Ocean (ERRC):** fill Eliminate / Reduce / Raise / Create against the 2–3 nearest alternatives; at least one "Create" nobody offers.
- **Purple Cow:** the one sentence a user tells a friend; the one object people share; sharing is one tap; recipients can act without installing anything.
- **Nateiva product lines:** saves time (count taps), easy (first-time user, no help), frictionless (defaults, one tap, payments like mobile-money PIN / USSD / agent cash / card), reliable (low-end phones, offline queue, clear payment states, no double charge), secure (least data, passkeys, consent, revocable read-only shares, no secrets in code), connected, affordable (free core, value ≥ 3× price), masses (rural, basic phones, languages, WCAG — Web Content Accessibility Guidelines — 2.2 AA), attractive, sleek and unclogged (one primary action per screen, polished motion), real pain with proof, partners, market size with method.

## Honesty rules
- **What we show is what we verify:** every badge or status names what was checked, the source and the date. Never promise safety, legal compliance or results we did not verify.
- Scripted click tests prove screens do not break; only real users prove "easy". No invented partners, prices or test results.

## Build roles
Claude leads the build and writes the first scorecard. Codex tests: runs every test, tries to break each flow (bad network, wrong input, double tap, another role's data) and re-scores independently. Merge only when tests pass, both scorecards show every category ≥ 8, and the owner approves. Repo process rules (versioning, approval locks, data safety, deploy) always win.

## Partners by country (always part of the review)
| Country | Partner type | Possible partners (named) | What they bring | How we earn or save | First step |
|---|---|---|---|---|---|
- Cover the types that fit: banks and microfinance, mobile money and telcos, payment aggregators, billers, card networks, brokers and payers, dispatch and software tools, job boards, insurers, government and regulators, schools and training bodies, associations and diaspora groups, distributors, media.
- Look partners up with a web search before naming them; mark "verified (source)" or "to verify". Never claim a partnership is signed unless it is. Note any public referral or affiliate program and how it pays.

## Output format
| # | Category | Score /10 | Evidence | Fix if < 8 |
|---|---|---|---|---|
Then: lowest score and PASS / BLOCKED, partners by country, top 3 changes, what to cut, risks.
