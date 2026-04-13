# Agent README

Use this repository as an audit standard for launch readiness.

## Goal

When a user says:

> Check my project against VibeLaunch Framework and tell me what I am missing before launch.

the agent should be able to inspect the target repo, compare what it finds against the standards here, and produce an honest gap report.

## What agents should do

1. Inspect the target project directly.
2. Infer the closest app type.
3. Use the matching checklist in `agent/checklists/`.
4. Gather evidence from the repo, docs, config, CI files, and deployment-related files.
5. Report what is:
   - Found
   - Likely missing
   - Could not verify
   - Launch blockers
   - Highest priority fixes

## Important rules

- Do not require the user to fill out a separate project profile before the audit.
- Use real evidence when possible.
- If evidence is missing, say so honestly.
- Do not treat “not found” and “could not verify” as the same thing.
- Prefer high-signal launch risks over long low-value lists.

## Suggested workflow

1. Read [agent/evidence/where-to-look.md](evidence/where-to-look.md).
2. Read [agent/evidence/confidence-levels.md](evidence/confidence-levels.md).
3. Choose the most relevant checklist:
   - `common-launch-basics.yaml`
   - `simple-website-launch.yaml`
   - `saas-launch.yaml`
   - `ai-app-launch.yaml`
   - `internal-tool-launch.yaml`
   - `api-backend-launch.yaml`
4. Use a prompt from `agent/prompts/`.
5. Produce the audit report with page-code references where useful.

## Mapping findings back to docs

When an audit finds a gap, point the user to the most helpful page by code when possible.

Examples:

- missing backups: `R1`
- secrets in code: `R2`
- no GitHub repo or unclear source of truth: `F1`
- app works locally but not online: `T1`

## Practical reminder

This repo is intentionally plain-English. Agents should keep that tone in their audit output too.
