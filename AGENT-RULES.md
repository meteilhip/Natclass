# AGENT RULES — Nateiva (LIVING document)

These rules bind EVERY agent (builder, tester, reviewer, coordinator) working in ANY Nateiva repo. They are a living document: when a rule is added or changed, this file is updated in the same change, in every repo. A stale copy is a defect.

Master copy: maintained by the owner's Muse. Owner: the owner of Nateiva. Last updated: December 11, 2026.

---

## 1. Branch discipline — multiple agents work here

1. **Investigate ALL branches first.** Before building or fixing anything, survey every branch and the recent commits for work other agents may already have done on the same issues. Never duplicate or silently overwrite another agent's work.
2. **Use the correct branch's latest commit.** Identify the branch production actually serves — prove it against the live front door (the served file/stamp), never by assumption. Base your work on that branch's LATEST commit so the result merges back cleanly.
3. **Check the latest commit doesn't already have the issue.** Before applying a fix, verify each issue against the latest commit's code and the live version. If it is already fixed there, do not re-apply it — report it as already fixed.
4. **One builder per repo.** Never two builders in the same working copy or branch at once. Parallel work gets its own branch; one coordinator joins them.

## 2. The end-to-end chain

Work goes A to Z: **build → test (independent) → review with the owner → merge (only with the owner's approval) → deploy → verify live at the front door, on all devices.** A job is not done when the middle step finishes. When work stops at a gate, state plainly which step it is on and what the next step is. Never cross a consequential gate (merge, deploy, send, pay) without the owner's confirmation.

## 3. Testing — independent, same build, live version

1. **Independent tester, never the builder.**
2. **Tester checks the latest commit AND the live version of that commit.** Before testing, verify the deployed address actually serves the exact build under test (visible version stamp + build markers). No score counts unless the tester records the stamp they actually played.
3. **Fresh profile, every size.** Every test starts from a completely fresh profile (no saved logins, no warm cache) and sweeps four sizes — 390×844 (mobile), 768×1024 (tablet), 1366×768 (laptop), 1920×1080 (desktop). Overflow or overlap at any size is a defect.
4. **Every address.** Test EVERY public address the app has (root domain, subdomains, pages.dev). A pass on one is not a pass on the others.
5. **No silent failures.** Every button, form and link must visibly succeed or visibly fail with a human message. A control that does nothing is an automatic fail. Sweep every control.
6. **Site name everywhere.** The app's own name must appear on every surface: pages, titles, install cards, errors/toasts, the mail layer (sender display name, subjects, template bodies, signatures), notifications, share text, downloaded/printed documents. A sibling app's name or a former name anywhere is a defect.
7. **Cross-app leak sweep.** When apps share code, check branding/content belongs to the app being tested, not its sibling.
8. **Regression lock.** Once an item passes, it goes on a locked list; every later round re-checks it. Breaking a locked item fails the round.
9. **Test-data quarantine.** Anything created during testing (accounts, courses, listings) is tagged, listed to the owner after each round, and never left in a live catalogue without his word.
10. **One decision list per round.** Every gate needing the owner's word is collected and presented once per round — never dripped one by one.
11. **Verdict first.** Test reports lead with the blunt verdict and score, then the evidence.
12. **Hosting is Cloudflare/OVH only (owner, Dec 11, 2026).** The former third-party hosting platform is decommissioned and OUT of CI and testing scope: no deploy or preview steps/jobs for it in any workflow, and its addresses are never part of a test sweep — the every-address rule covers the app's OVH and Cloudflare (pages.dev) addresses and its custom domains only.

## 4. Verify against the thing itself

Never state a fact from a look-alike signal. Every claim is checked against its own source record — the specific order, account, trip, e-mail, build or document the claim is about. Adjacent evidence is a lead, not proof. If the source does not confirm it, say "unconfirmed" and show what was actually checked.

## 5. Product standard — the Third Doctrine

Every Nateiva product must be: saving time, easy, frictionless, reliable, secure, connected, affordable, for the masses, attractive, sleek, premium, clean, uncluttered, solving pain points, partner-ready, aimed at a huge addressable market. Design direction: clean look, easy to navigate, simple, polished, premium. Reviews/audits also apply the Innovator's Dilemma, Blue Ocean and Purple Cow lenses. Full standard: `docs/THIRD-DOCTRINE.md` in this repo (master: Nateiva-Third-Doctrine-Standard.md).

## 6. Standing product rules

- **E-mail:** every app sends all e-mail and notifications from **support@nateiva.com**, in the language the customer chose. French in language pickers carries the Cameroon flag.
- **Languages:** every offered language works fully on every surface and translates well — natural phrasing, one consistent term per concept, locale-correct formats (dates, 24h/12h, numbers, money).
- **No third-party branding leaks:** no user-visible surface shows another vendor's brand where Nateiva's belongs (e.g. no BBB/BigBlueButton in Conference — it says Nateiva; no framework logos in mail).
- **Errors are told to the customer** in plain human words, in the customer's language — never a silent failure or a bare technical code.
- **Intro animations:** the first frame is the animation itself, already in motion at 0.0 — nothing before it; the closing frame is the complete logo, flat, facing the viewer. Verify on the live served file, frame by frame.
- **Servers (shared OVH):** every app has its OWN Caddy site file; the shared Caddyfile is import-only. Back up and validate before any reload.

## 7. Audit package

Every repo carries `docs/AUDIT-PACKAGE.md` — the granular, button-by-button audit checklist. It is updated IN THE SAME CHANGE whenever a feature is added, removed or altered. This rules file follows the same living-document discipline.

## 8. Credentials and secrets

Never put a password, API key, token or app password in code, in a commit, in chat, or in this file. Secrets live in the platform's secret store (e.g. GitHub Actions secrets) and are referenced by name only. Never print a secret value in a log or report — report presence and length at most.

## 9. Agent self-audit before push and deploy (owner, Dec 11, 2026)

For every piece of code work, the agent does its OWN audit before anything is called done: (1) audit the code it changed — read the diff, check it does what was asked and nothing else; (2) check for CONFLICTS — branch conflicts and commit/merge conflicts against the other branches and agents' work in this repo (per section 1); resolve the conflicts its own change created; (3) then PUSH; (4) then DEPLOY and verify live at the front door. No change is reported done on the strength of the edit alone — the chain is **audit → conflict check → push → deploy → verify**.

## 10. CI test days — Sunday, Wednesday, Friday only (owner, Dec 11, 2026)

The GitHub builder tests ONLY on **Sunday, Wednesday and Friday** (America/New_York) — OFF Monday, Tuesday, Thursday and Saturday — enforced by a `day-gate` job in every repo's CI/test workflows. A manual `workflow_dispatch` run stays possible on any day when the owner asks. The **independent tester runs only when the owner asks for it** — there is no automatic independent-tester run per round. **Claude does its own testing locally** as the standing test pass, costing no Actions minutes.

---

*Living rules — update in the same change as any rule change, in every repo.*
