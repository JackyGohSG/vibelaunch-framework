# VibeLaunch Framework

[![CI](https://github.com/JackyGohSG/vibelaunch-framework/workflows/CI/badge.svg)](https://github.com/JackyGohSG/vibelaunch-framework/actions/workflows/ci.yml)
[![Deploy Docs](https://github.com/JackyGohSG/vibelaunch-framework/workflows/Deploy%20Docs/badge.svg)](https://github.com/JackyGohSG/vibelaunch-framework/actions/workflows/deploy.yml)

Ship vibe-coded apps safely.

VibeLaunch Framework is an open-source, plain-English guide for getting an app from idea to live production safely. It is built for solo builders, indie hackers, AI-assisted developers, vibe coders, and non-expert developers who want a practical path to launch without drowning in platform jargon.

This repo is also an audit standard for AI agents. You can point an agent at this repository and say:

> Check my project against VibeLaunch Framework and tell me what I am missing before launch.

The agent layer is designed so the user does not need to fill out a separate project profile first.

Live docs: https://jackygohsg.github.io/vibelaunch-framework/

## Start in 60 seconds

- New here? Start with [S1. Start here](docs/index.md).
- Want the shortest route? Use [S2. Quick start](docs/quick-start.md).
- Already partway through? Jump to [S5. What you already have](docs/start/what-you-already-have.md).
- Want an agent audit? Use [agent/prompts/audit-project.md](agent/prompts/audit-project.md).

## What this project is

- Open-source docs for shipping an app safely
- A branching playbook that lets readers skip ahead when they already finished something
- An agent-readable audit layer with reusable prompts, evidence guidance, and machine-readable checklists
- A GitHub-friendly docs repo that can also be served as a static docs site

## Who this is for

- Solo builders shipping their first real app
- Indie hackers trying to avoid obvious launch mistakes
- AI-assisted developers who can build features faster than they can judge production risk
- Non-expert developers who want plain-English guidance before they go live

## How navigation works

This guide is meant to feel more like a gamebook than a textbook.

You can use it in three ways:

1. Guided beginner path
2. Jump by checkpoint
3. Solve one problem

Every important page has a short code so people and agents can refer to it quickly.

- `S` = Start
- `P` = Path
- `F` = Foundations
- `H` = Hosting
- `D` = Domain
- `R` = Ready / release
- `C` = Security
- `T` = Troubleshooting
- `E` = Examples
- `B` = Branches and skip-ahead pages

Examples:

- [S1. Start here](docs/index.md)
- [S2. Quick start](docs/quick-start.md)
- [S4. Choose your path](docs/start/choose-your-path.md)
- [F1. Put your code on GitHub](docs/foundations/github-repo.md)
- [H2. VPS path](docs/hosting/vps-path.md)
- [R8. Launch checklist](docs/production/launch-checklist.md)
- [T1. App works locally but not online](docs/troubleshooting/works-locally-not-online.md)

Branch pages help people skip ahead:

- Already have GitHub? Go to [B1. Already have GitHub](docs/branches/already-have-github.md).
- Already running locally? Go to [B2. Already running locally](docs/branches/already-running-locally.md).
- Already have a server? Go to [B3. Already have server](docs/branches/already-have-server.md).
- App already online but messy? Go to [B12. App already online but messy](docs/branches/app-already-online-but-messy.md).

## Default recommended path

If you want the shortest sensible route, start here:

1. [S1. Start here](docs/index.md)
2. [S2. Quick start](docs/quick-start.md)
3. [S4. Choose your path](docs/start/choose-your-path.md)
4. [F1. Put your code on GitHub](docs/foundations/github-repo.md)
5. [F4. Run your app locally](docs/foundations/local-run.md)
6. [H1. Choose hosting](docs/hosting/choose-hosting.md)
7. [H6. Deploy your app](docs/hosting/deploy-your-app.md)
8. [D2. Set up Cloudflare](docs/domain/cloudflare-setup.md)
9. [D3. Point your domain to your app](docs/domain/point-domain-to-app.md)
10. [R8. Launch checklist](docs/production/launch-checklist.md)

If your app is already live but feels fragile, skip the normal path and start with [B12. App already online but messy](docs/branches/app-already-online-but-messy.md).

## Agent audit layer

The `agent/` folder turns this repo into a reusable launch audit standard.

- [agent/README.md](agent/README.md) explains how agents should use the repo
- [agent/prompts/audit-project.md](agent/prompts/audit-project.md) is the reusable general audit prompt
- [agent/prompts/prelaunch-audit.md](agent/prompts/prelaunch-audit.md) is the stricter launch gate prompt
- [agent/prompts/missing-pieces-check.md](agent/prompts/missing-pieces-check.md) is the short obvious-gaps prompt
- `agent/checklists/*.yaml` contains machine-readable checks for common launch basics and app-type-specific risks

The reporting model is intentionally honest:

- Found
- Likely missing
- Could not verify
- Launch blockers
- Highest priority fixes

## Run the docs locally

Requirements:

- Node.js 20 or newer
- npm

Commands:

```bash
npm install
npm start
```

Build the static site:

```bash
npm run build
```

Run the full repo checks:

```bash
npm run check
```

## Contributing

This is a docs-first repository. Good contributions are usually one of these:

- make a page clearer
- add a useful branch page
- improve a checklist item so an agent can verify it better
- add a realistic example stack
- fix broken links or weak crosslinks

Start with [CONTRIBUTING.md](CONTRIBUTING.md) and browse [good-first-issues.md](good-first-issues.md).

## Philosophy

This project is built around a simple idea:

Builders should be able to ship safely before they understand every piece of infrastructure.

That means:

- plain English first
- technical detail second
- opinionated defaults
- real-world goals instead of tool jargon
- practical next steps instead of vague theory

If you want formal enterprise platform documentation, this is not that. This repo aims to feel more like a trustworthy builder friend helping you ship.
