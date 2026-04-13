---
title: P1. Simple website path
description: The launch path for a mostly static or low-complexity website.
---

# P1. Simple website path

## What this page helps you do

Follow the right launch path for a simple website.

## Why it matters

Simple websites can ship fast, but they still break if the domain is wrong, the hosting setup is unclear, or no one knows how to update the site safely.

## You should already have

- a mostly public site with little or no private user data

## Skip this page if

- users log in
- you store important user data
- your app depends on AI features or background jobs

Then go to [P2. SaaS web app path](saas-web-app.md) or [P3. AI app path](ai-app.md).

## What to do

Focus on a short safe route:

1. Put the code in GitHub with [F1. Put your code on GitHub](../foundations/github-repo.md).
2. Make sure the site runs locally with [F4. Run your app locally](../foundations/local-run.md).
3. Choose simple hosting with [H1. Choose hosting](../hosting/choose-hosting.md).
4. Deploy it with [H6. Deploy your app](../hosting/deploy-your-app.md).
5. Put your domain in front with [D2. Set up Cloudflare](../domain/cloudflare-setup.md) and [D3. Point your domain to your app](../domain/point-domain-to-app.md).
6. Finish with [R8. Launch checklist](../production/launch-checklist.md).

## Recommended default

Use managed hosting unless you have a clear reason to run your own server.

## Common mistakes

- using a VPS for a simple site because it feels more “real”
- launching with no way to roll back
- forgetting uptime checks because the site looks simple

## Next step

Go to [F1. Put your code on GitHub](../foundations/github-repo.md).

## Related pages

- [H3. Managed hosting path](../hosting/managed-hosting-path.md)
- [D1. Choose a domain](../domain/choose-a-domain.md)
- [E3. GitHub + managed hosting](../examples/github-managed-hosting.md)

## Advanced notes

If your “simple website” accepts contact forms, uploads, or private data, revisit whether [P2. SaaS web app path](saas-web-app.md) is the safer fit.
