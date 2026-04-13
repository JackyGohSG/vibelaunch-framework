---
title: R7. Logs
description: Make sure you know where to look when production does something weird.
---

# R7. Logs

## What this page helps you do

Make sure your app produces useful logs and that you know where to find them.

## Why it matters

Without logs, debugging production becomes guesswork.

## You should already have

- a deployed app or service

## Skip this page if

- logging is already clear, searchable, and documented

## What to do

- know where logs live
- make sure startup failures and request failures are visible
- avoid logging full secrets or sensitive user content

## Recommended default

Keep logs simple, readable, and focused on actions you may need to debug later.

## Common mistakes

- no logs at all
- logs full of noise with no useful context
- leaking secrets in logs

## Next step

Go to [R8. Launch checklist](launch-checklist.md).

## Related pages

- [R6. Error tracking](error-tracking.md)
- [T1. App works locally but not online](../troubleshooting/works-locally-not-online.md)
- [T5. Database not connecting](../troubleshooting/database-not-connecting.md)

## Advanced notes

TODO for contributors: add log examples that are useful without being overwhelming.
