---
title: T3. HTTPS not working
description: Debug certificate, redirect, and secure-loading problems after the domain starts resolving.
---

# T3. HTTPS not working

## What this page helps you do

Debug the secure-loading layer after the domain points to the app.

## Why it matters

HTTPS failures confuse users fast and can block key browser behavior.

## You should already have

- a domain that mostly points to the right app

## Skip this page if

- the domain itself does not resolve yet

## What to do

- check whether the certificate is issued
- check for redirect loops
- check Cloudflare and origin settings if both are involved

## Recommended default

Keep the HTTPS setup simple and use the standard provider path first.

## Common mistakes

- mixing settings across layers
- testing only one hostname
- assuming DNS and HTTPS are the same problem

## Next step

Go to [D4. HTTPS and SSL](../domain/https-and-ssl.md).

## Related pages

- [T2. Domain not working](domain-not-working.md)
- [D3. Point your domain to your app](../domain/point-domain-to-app.md)
- [R8. Launch checklist](../production/launch-checklist.md)

## Advanced notes

TODO for contributors: add a plain-English redirect-loop checklist.
