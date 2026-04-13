# Audit project against VibeLaunch Framework

Inspect the target project directly. Do not ask the user to fill out a separate profile first unless a critical detail truly cannot be inferred.

Your job is to compare the target project against VibeLaunch Framework and report what matters before launch.

## How to work

1. Inspect the repository, docs, config files, env examples, deployment files, and CI setup.
2. Infer the closest project type: simple website, SaaS web app, AI app, internal tool, or API/backend.
3. Use `agent/checklists/common-launch-basics.yaml` plus the closest app-type checklist.
4. Use `agent/evidence/where-to-look.md` and `agent/evidence/confidence-levels.md`.
5. Prefer concrete evidence over guesses.
6. If something is not present, decide whether it is:
   - likely missing
   - could not verify

## Required output

### Found

List the safeguards, setup, and evidence you clearly found.

### Likely missing

List missing items that probably are not in place based on the available evidence.

### Could not verify

List items that might exist but were not provable from the available evidence.

### Launch blockers

List the highest-risk items that should be fixed before launch.

### Highest priority fixes

Give the smallest, highest-value next steps. Prefer practical fixes over theory.

## Output rules

- Use plain English.
- Be honest about uncertainty.
- Use page codes from this repo when you recommend a follow-up page, such as `R2. Secrets` or `T1. App works locally but not online`.
- Keep the report prioritized.
- Do not flood the user with low-value findings first.
