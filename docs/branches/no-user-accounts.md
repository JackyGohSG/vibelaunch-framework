---
title: B11. No user accounts
description: Branch guidance for apps that do not require user sign-in.
---

# B11. No user accounts

## What this page helps you do

Skip the auth-specific work when your app does not have users signing in.

## Why it matters

Not every app needs login, and adding it too early can create unnecessary complexity.

## You should already have

- confidence that the app truly works without user accounts

## Skip this page if

- you already know login is required

## What to do

- confirm no private user space is needed
- focus on hosting, domain, backups, and launch basics

## Recommended default

Stay without accounts until the product clearly needs them.

## Common mistakes

- adding auth because it feels more “complete”
- forgetting that admin access may still need protection

## Next step

Go to [H1. Choose hosting](../hosting/choose-hosting.md).

## Related pages

- [P1. Simple website path](../paths/simple-website.md)
- [C2. Protect admin pages](../security/protect-admin-pages.md)
- [R8. Launch checklist](../production/launch-checklist.md)

## Advanced notes

TODO for contributors: add examples of apps that look public but still need private admin routes.
