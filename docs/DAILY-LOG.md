# Daily work log

Newest entry on top. One entry per scheduled run. The first line of the newest entry is used
as the git commit message by `scripts/windows/daily-push.bat`, so keep it short and descriptive, and never put quotes ("), & or % in it (Windows batch breaks on them).

## 2026-12-13 — Pushed to GitHub and server auto-deploy prepared
- deploy-now.bat pushed commit 4d7d4d3 to GitHub from the owner PC. Server SSH refused (root needs a password, no key) so the live site is NOT updated yet.
- Registered the Windows scheduled push (install-daily-push.bat, daily 18:00).
- Owner: paste the one-line cron command from the top of scripts/server-autodeploy.sh on the server once. After that every push deploys itself within 30 minutes.

## 2026-12-13 — Bing indexing requests and SaaSHub listing
- Bing: 0 impressions so far, key pages not crawled. Requested indexing for the invoice generator and submitted 55 priority URLs.
- SaaSHub: ToolMint.tools submitted (free) with full details, logo and screenshot. Pending approval.

## 2026-12-13 — More AI crawlers allowed and traffic multipliers added to plan
- robots.ts: added Applebot, Amazonbot, DuckAssistBot, MistralAI-User, YouBot, cohere-ai, Meta-ExternalFetcher.
- GROWTH-PLAN: new Traffic multipliers (Word/Excel templates, embed widget, answer boxes, country guides) and Distribution sections.

## 2026-12-13 — Growth plan, daily task and safe auto-deploy set up
- Reviewed repo, live site and Search Console. Relaunch (invoice niche) is live since ~28 Nov; keep it.
- Added `docs/GROWTH-PLAN.md` (12-week plan: full translations ES → PT → ID → DE → FR, guardrails).
- Added `scripts/server-autodeploy.sh` (build-checked deploy with rollback, for cron) and
  `scripts/windows/daily-push.bat` + `install-daily-push.bat` (commit & push once a day from the owner's PC).
- Type-check passes.
- Next: Weeks 1–2, item 1 — locale routing design.
- Owner: run `install-daily-push.bat`, add the server cron line, set AdSense slot ids.
