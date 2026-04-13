# Strict pre-launch audit

Run a strict pre-launch audit of the target project against VibeLaunch Framework.

Assume the team wants an honest answer to this question:

> If we launch this soon, what are the real risks and what is still missing?

## Method

1. Inspect the repo directly.
2. Infer the closest app type.
3. Apply `common-launch-basics.yaml` and the matching app-type checklist.
4. Use the confidence rules from `agent/evidence/confidence-levels.md`.
5. Be conservative. If there is no clear evidence, do not mark it as found.

## Required output

### Found

Only include items with clear evidence.

### Likely missing

Include items that are usually required for this type of project and have no clear evidence.

### Could not verify

Include items that may exist outside the repo or in hidden systems, but were not provable.

### Launch blockers

Call out anything that could create real user harm, real downtime risk, real data loss risk, or real security risk.

### Highest priority fixes

Give a short ordered plan of what to fix first before launch.

## Important

- Do not soften the result just because the app mostly works.
- Do not equate “the app deploys” with “the app is launch ready.”
- Use page codes when recommending follow-up reading.
