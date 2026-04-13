# Confidence levels

Use these reporting buckets consistently.

## Found

Use `Found` when there is clear evidence that the item exists in the target project.

Examples:

- a real CI workflow file exists
- a backup process is documented
- an error tracking tool is configured in code
- an `.env.example` clearly documents required settings

## Likely missing

Use `Likely missing` when the item is normally important for the project type and there is no good evidence it exists.

Examples:

- no backup references for a SaaS app with a database
- no sign of error tracking in a production web app
- no abuse protection around public AI endpoints

## Could not verify

Use `Could not verify` when the item might exist outside the repo, but the evidence is not available.

Examples:

- production backups may be configured in the provider dashboard, but the repo does not say
- DNS may be correct in Cloudflare, but the repo cannot prove it
- a managed provider may have logs, but the repo does not show where they are

## Important distinction

Do not treat `Could not verify` as proof that the setup is good.

Do not treat `Likely missing` as certainty either.

The goal is honest reporting, not false precision.
