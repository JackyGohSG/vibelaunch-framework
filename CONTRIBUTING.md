# Contributing to VibeLaunch Framework

Thanks for helping make this guide easier to trust, easier to use, and easier to audit.

## What good contributions look like

Good contributions usually do one of these:

- explain something in simpler language
- add a missing branch page or crosslink
- turn a vague checklist item into something an agent can actually verify
- add a realistic example stack
- fix broken links or confusing navigation
- add a common troubleshooting case

## Writing style

Keep the tone practical and kind.

- plain English first
- short paragraphs
- explain why something matters
- explain what to do next
- include a recommended default
- avoid enterprise buzzwords
- avoid sounding condescending
- do not use em dashes

If you introduce a technical term, explain it in normal language first.

## Page structure

Major guide pages should usually include these sections:

1. Page code and title
2. What this page helps you do
3. Why it matters
4. You should already have
5. Skip this page if
6. What to do
7. Recommended default
8. Common mistakes
9. Next step
10. Related pages
11. Advanced notes

Short branch pages can be lighter, but they still need a clear purpose and a clear next step.

## Page codes

Use these code groups:

- `S` start
- `P` path
- `F` foundations
- `H` hosting
- `D` domain
- `R` ready / release
- `C` security
- `T` troubleshooting
- `E` examples
- `B` branches

When adding a new page:

1. Use the next sensible code in the right group.
2. Put the code in the page title.
3. Add the page to `sidebars.ts`.
4. Add at least two useful relative crosslinks.

## Linking rules

- Always use relative Markdown links inside docs.
- Prefer links like `[H2. VPS path](../hosting/vps-path.md)`.
- Do not use hardcoded GitHub blob URLs for internal repo navigation.
- Same-page jumps should use normal heading anchors.

## Stubs

If a page is not fully written yet, it still needs:

- a real title with a page code
- a short explanation of what the page will cover
- a recommended default
- at least one next step
- at least one related page link
- a clearly marked `TODO for contributors` section

Do not leave empty placeholder pages.

## Agent layer contributions

When adding or editing audit checks:

- keep the checklist useful without requiring a special metadata file in the target project
- keep the wording simple and evidence-focused
- make `what_to_look_for` concrete
- make `report_if_missing` useful enough to show directly to a user
- keep the severity realistic

Every checklist item should keep the shared shape:

- `id`
- `title`
- `applies_to`
- `severity`
- `description`
- `what_to_look_for`
- `example_evidence`
- `report_if_missing`

## Local workflow

```bash
npm install
npm run check
```

Use `npm start` if you want to preview the docs site while you write.

## Pull requests

Before opening a PR:

- run `npm run check`
- check for broken relative links
- read the page out loud once to catch jargon and awkward phrasing
- make sure new pages are added to the sidebar if needed
