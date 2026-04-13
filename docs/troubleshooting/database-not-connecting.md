---
title: T5. Database not connecting
description: Debug database connection failures between the app and the production database.
---

# T5. Database not connecting

## What this page helps you do

Work through the most common database connection problems.

## Why it matters

Database failures can make the app look partly alive while the real product is unusable.

## You should already have

- a database-backed app

## Skip this page if

- the app does not use a database

## What to do

- check the connection URL
- check network access rules
- check SSL requirements and credentials

## Recommended default

Re-check the exact production database URL before deeper debugging.

## Common mistakes

- using local credentials in production
- forgetting provider-specific SSL requirements
- not knowing which database instance the app is hitting

## Next step

Go to [F5. Database basics](../foundations/database-basics.md).

## Related pages

- [R1. Backups](../production/backups.md)
- [T4. Deploy failed](deploy-failed.md)
- [R7. Logs](../production/logs.md)

## Advanced notes

TODO for contributors: add a short checklist for common hosted Postgres and MySQL connection issues.
