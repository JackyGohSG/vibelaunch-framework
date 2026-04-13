---
title: T6. Uploads broken
description: Debug file uploads that fail, disappear, or never reach the right storage.
---

# T6. Uploads broken

## What this page helps you do

Work through common file upload failures.

## Why it matters

Uploads often fail in ways that local testing does not reveal.

## You should already have

- an upload flow

## Skip this page if

- the app has no uploads

## What to do

- check file size and type limits
- check storage destination
- check temporary file handling and timeouts

## Recommended default

Start by proving one small file upload path end to end.

## Common mistakes

- testing only tiny files
- not checking whether files persist after deploys
- forgetting backup coverage

## Next step

Go to [B8. Need file uploads](../branches/need-file-uploads.md).

## Related pages

- [C3. Validate user input](../security/input-validation.md)
- [R1. Backups](../production/backups.md)
- [P3. AI app path](../paths/ai-app.md)

## Advanced notes

TODO for contributors: add plain-English examples for object storage and signed upload URLs.
