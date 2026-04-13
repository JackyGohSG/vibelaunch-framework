# Where to look

When auditing a target project, start with the places most likely to reveal launch readiness.

## Common evidence locations

- `README.md`
- `docs/`
- `.github/workflows/`
- `package.json`
- `pyproject.toml`
- `requirements.txt`
- `Dockerfile`
- `docker-compose.yml`
- `compose.yml`
- `.env.example`
- `.env.sample`
- `infra/`
- `terraform/`
- `deployment/`
- `render.yaml`
- `fly.toml`
- `railway.json`
- `vercel.json`
- `netlify.toml`
- `Procfile`
- `nginx.conf`
- `coolify` or platform-specific config

## Things to look for by topic

### Deploy path

- hosting config files
- deploy scripts
- CI workflows
- platform manifests
- production build commands

### Secrets handling

- `.env.example`
- secret manager references
- environment variable docs
- signs of committed real keys or tokens

### Backups

- backup docs
- database provider config
- backup scripts
- restore notes

### Logs and error tracking

- logging libraries
- error tracking setup
- production monitoring notes
- CI or deploy output references

### Domain and HTTPS

- Cloudflare mentions
- custom domain docs
- DNS notes
- reverse proxy config
- TLS or certificate references

### Security basics

- auth libraries
- admin route protection
- validation middleware
- rate limiting or abuse controls

## Monorepo reminder

In a monorepo, launch evidence may live:

- in the app folder
- in shared infra folders
- in root-level docs
- in a deployment-specific subproject

Do not stop at the first `package.json`.
