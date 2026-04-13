---
title: F5. Database basics
description: Make sure your app’s stored data has a clear home and a safe path to production.
---

# F5. Database basics

## What this page helps you do

Think through the basic production questions around stored data before launch.

## Why it matters

A surprising number of apps reach launch with no clear backup story, unclear migrations, or no plan for seed data and resets.

## You should already have

- an app that stores or will store data

## Skip this page if

- your app is fully static and stores no important data

## What to do

- know where production data will live
- know how schema changes will happen
- know what needs backup
- know how to avoid testing against production by accident

## Recommended default

Use a managed database unless you already know why running your own database is worth the added work.

## Common mistakes

- treating the database as someone else’s problem
- changing schema by hand without a repeatable path
- not checking whether backups actually exist

## Next step

Go to [R1. Backups](../production/backups.md).

## Related pages

- [P2. SaaS web app path](../paths/saas-web-app.md)
- [T5. Database not connecting](../troubleshooting/database-not-connecting.md)
- [R4. Rollback](../production/rollback.md)

## Advanced notes

TODO for contributors: add short examples for hosted Postgres, SQLite backups, and migration basics in plain English.
