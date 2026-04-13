---
title: P4. Internal tool path
description: A practical path for tools used by a known team rather than the public internet.
---

# P4. Internal tool path

## What this page helps you do

Use a safer launch path for a tool mainly used by your team or company.

## Why it matters

Internal does not mean low risk. Internal tools often touch sensitive data and admin actions.

## You should already have

- a tool meant for a known team or small group

## Skip this page if

- your app is public-facing and customer-facing

Then go to [P2. SaaS web app path](saas-web-app.md).

## What to do

- start with [P2. SaaS web app path](saas-web-app.md)
- lock down access with [C1. Login basics](../security/auth-basics.md) and [C2. Protect admin pages](../security/protect-admin-pages.md)
- choose hosting with [H1. Choose hosting](../hosting/choose-hosting.md)
- make sure there is a rollback plan in [R4. Rollback](../production/rollback.md)

## Recommended default

Treat internal tools like real production systems if they can change data or trigger important actions.

## Common mistakes

- skipping backups because “only the team uses it”
- leaving admin tools on easy-to-guess URLs
- letting one person become the only person who knows the deploy flow

## Next step

Go to [C1. Login basics](../security/auth-basics.md).

## Related pages

- [B10. Need login](../branches/need-login.md)
- [R1. Backups](../production/backups.md)
- [R4. Rollback](../production/rollback.md)

## Advanced notes

TODO for contributors: add a short internal-tool checklist example and a shared-service access checklist.
