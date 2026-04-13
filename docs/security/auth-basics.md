---
title: C1. Login basics
description: Start with safe defaults for signing users in and handling sessions.
---

# C1. Login basics

## What this page helps you do

Think through the first login and session basics before launch.

## Why it matters

Login bugs can become account-takeover bugs fast.

## You should already have

- an app with user accounts

## Skip this page if

- your app has no user accounts

Then go to [B11. No user accounts](../branches/no-user-accounts.md).

## What to do

- use a trusted auth approach
- protect sessions and reset flows
- make admin access clearly separate if needed

## Recommended default

Use a well-known auth library or provider instead of building login flows from scratch.

## Common mistakes

- rolling your own auth too early
- weak password reset flows
- admin users sharing normal login paths with no extra protection

## Next step

Go to [C2. Protect admin pages](protect-admin-pages.md).

## Related pages

- [B10. Need login](../branches/need-login.md)
- [P2. SaaS web app path](../paths/saas-web-app.md)
- [R8. Launch checklist](../production/launch-checklist.md)

## Advanced notes

TODO for contributors: add a beginner-friendly note on sessions versus tokens without diving into protocol details.
