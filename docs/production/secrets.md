---
title: R2. Secrets
description: Keep API keys, passwords, and tokens out of code and out of screenshots.
---

# R2. Secrets

## What this page helps you do

Store and handle sensitive values safely enough for a real launch.

## Why it matters

Secrets are one of the easiest ways to accidentally hurt yourself in public. A leaked API key, database password, or admin token can create real damage fast.

## You should already have

- an app that depends on keys, passwords, tokens, or service credentials

## Skip this page if

- your app truly has no secrets at all

## What to do

Move secrets out of code and into your hosting provider or secret manager.

At minimum:

- do not commit real secrets to git
- do not paste secrets into screenshots or docs
- use different values for local and production when needed
- know how to replace a secret if it leaks

Also check common leak points:

- old commits
- example config files
- CI settings
- logs
- screenshots in issues or demos

## Recommended default

Use environment settings in your hosting platform and keep a safe `.env.example` file in the repo with fake values.

## Common mistakes

- committing a secret once and assuming deleting the line fixes everything
- reusing one secret everywhere
- logging tokens or full headers by accident
- sharing production values in chat threads

## Next step

Go to [R3. Safer deploys](safer-deploys.md) or [R8. Launch checklist](launch-checklist.md).

## Related pages

- [F3. Environment settings](../foundations/environment-variables.md)
- [T8. Leaked a secret](../troubleshooting/leaked-secret.md)
- [P3. AI app path](../paths/ai-app.md)

## Advanced notes

If you already leaked a secret, stop treating it like a documentation cleanup. Rotate it, replace it, and then remove old references.
