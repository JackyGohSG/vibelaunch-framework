---
title: B5. Using Docker
description: Branch guidance for projects that rely on Docker for local or production setup.
---

# B5. Using Docker

## What this page helps you do

Adapt the guide if Docker is part of the setup.

## Why it matters

Docker can simplify repeatability, but it can also hide missing understanding.

## You should already have

- a Docker-based workflow

## Skip this page if

- Docker is not part of your setup

## What to do

- document the Docker commands in plain English
- make sure local and production differences are clear
- still verify logs, secrets, and deploy steps

## Recommended default

Use Docker only where it reduces confusion.

## Common mistakes

- treating Docker as documentation instead of writing actual setup steps
- not knowing how volumes and persistence work

## Next step

Go to [F4. Run your app locally](../foundations/local-run.md).

## Related pages

- [B6. Not using Docker](not-using-docker.md)
- [H6. Deploy your app](../hosting/deploy-your-app.md)
- [T1. App works locally but not online](../troubleshooting/works-locally-not-online.md)

## Advanced notes

TODO for contributors: add a checklist for “Docker is present but nobody knows why.”
