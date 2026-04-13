---
title: R4. Rollback
description: Know how to back out of a bad deploy before you need to do it under stress.
---

# R4. Rollback

## What this page helps you do

Plan how to return to the last good version quickly.

## Why it matters

Rollback plans feel optional right until a deploy breaks sign-in, payments, or data flows.

## You should already have

- a deploy path

## Skip this page if

- you are still before the first deployment

## What to do

- decide what rollback means in your setup
- document the steps
- know what happens to database changes

## Recommended default

Have a written rollback note, even if the first version is simple.

## Common mistakes

- assuming redeploying the old commit is always enough
- forgetting database changes
- not testing the rollback path once

## Next step

Go to [R5. Uptime monitoring](uptime-monitoring.md).

## Related pages

- [R1. Backups](backups.md)
- [R3. Safer deploys](safer-deploys.md)
- [T4. Deploy failed](../troubleshooting/deploy-failed.md)

## Advanced notes

TODO for contributors: add rollback examples for managed hosting, VPS deploys, and hosted databases.
