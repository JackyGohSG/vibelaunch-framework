---
title: P2. SaaS web app path
description: The default path for a modern web app with users, data, and real production risk.
---

# P2. SaaS web app path

## What this page helps you do

Follow the safest default launch path for a normal modern web app.

## Why it matters

This is the most common app shape people call “just a website” even though it has login, user data, billing, or admin access. Those features raise the cost of sloppy launches fast.

## You should already have

- a web app with some mix of login, database, user data, admin features, billing, or private workflows

## Skip this page if

- the app is only public content pages
- the app’s main risk is AI model behavior rather than standard web app behavior

Then go to [P1. Simple website path](simple-website.md) or [P3. AI app path](ai-app.md).

## What to do

Use this path:

1. [F1. Put your code on GitHub](../foundations/github-repo.md)
2. [F3. Environment settings](../foundations/environment-variables.md)
3. [F4. Run your app locally](../foundations/local-run.md)
4. [F5. Database basics](../foundations/database-basics.md)
5. [H1. Choose hosting](../hosting/choose-hosting.md)
6. [H6. Deploy your app](../hosting/deploy-your-app.md)
7. [D2. Set up Cloudflare](../domain/cloudflare-setup.md)
8. [R1. Backups](../production/backups.md)
9. [R2. Secrets](../production/secrets.md)
10. [R8. Launch checklist](../production/launch-checklist.md)

Add security basics before real traffic:

- [C1. Login basics](../security/auth-basics.md)
- [C2. Protect admin pages](../security/protect-admin-pages.md)
- [C3. Validate user input](../security/input-validation.md)

## Recommended default

Use managed hosting first unless you already know why you need a VPS or self-hosted platform.

You want a setup where:

- deploys are repeatable
- secrets are stored outside the code
- logs and error tracking are easy to find
- rollback is possible

## Common mistakes

- storing production credentials in the repo
- treating the database like it does not need backups yet
- launching admin pages without extra protection
- having no answer for “what happens if this deploy breaks the app?”

## Next step

Go to [F1. Put your code on GitHub](../foundations/github-repo.md) or jump straight to [H1. Choose hosting](../hosting/choose-hosting.md) if the basics are already done.

## Related pages

- [B7. Need payments](../branches/need-payments.md)
- [B10. Need login](../branches/need-login.md)
- [R3. Safer deploys](../production/safer-deploys.md)

## Advanced notes

If your SaaS app also depends heavily on model behavior, rate limits, or prompt handling, layer in [P3. AI app path](ai-app.md) before launch.
