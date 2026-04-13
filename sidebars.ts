import type {SidebarsConfig} from '@docusaurus/plugin-content-docs';

const sidebars: SidebarsConfig = {
  guideSidebar: [
    'index',
    'quick-start',
    'how-to-use-this-guide',
    'glossary',
    {
      type: 'category',
      label: 'Start',
      items: [
        'start/choose-your-path',
        'start/what-you-already-have',
        'start/app-types',
      ],
    },
    {
      type: 'category',
      label: 'Paths',
      items: [
        'paths/simple-website',
        'paths/saas-web-app',
        'paths/ai-app',
        'paths/internal-tool',
        'paths/api-backend',
      ],
    },
    {
      type: 'category',
      label: 'Foundations',
      items: [
        'foundations/github-repo',
        'foundations/project-structure',
        'foundations/environment-variables',
        'foundations/local-run',
        'foundations/database-basics',
      ],
    },
    {
      type: 'category',
      label: 'Hosting',
      items: [
        'hosting/choose-hosting',
        'hosting/vps-path',
        'hosting/managed-hosting-path',
        'hosting/self-hosted-platform-path',
        'hosting/server-setup',
        'hosting/deploy-your-app',
        'hosting/keep-app-running',
      ],
    },
    {
      type: 'category',
      label: 'Domain',
      items: [
        'domain/choose-a-domain',
        'domain/cloudflare-setup',
        'domain/point-domain-to-app',
        'domain/https-and-ssl',
      ],
    },
    {
      type: 'category',
      label: 'Production',
      items: [
        'production/backups',
        'production/secrets',
        'production/safer-deploys',
        'production/rollback',
        'production/uptime-monitoring',
        'production/error-tracking',
        'production/logs',
        'production/launch-checklist',
      ],
    },
    {
      type: 'category',
      label: 'Security',
      items: [
        'security/auth-basics',
        'security/protect-admin-pages',
        'security/input-validation',
        'security/rate-limits',
        'security/dependency-updates',
      ],
    },
    {
      type: 'category',
      label: 'Branches',
      items: [
        'branches/already-have-github',
        'branches/already-running-locally',
        'branches/already-have-server',
        'branches/already-have-domain',
        'branches/app-already-online-but-messy',
        'branches/using-docker',
        'branches/not-using-docker',
        'branches/need-payments',
        'branches/need-file-uploads',
        'branches/need-background-jobs',
        'branches/need-login',
        'branches/no-user-accounts',
      ],
    },
    {
      type: 'category',
      label: 'Examples',
      items: [
        'examples/github-cloudflare-vps',
        'examples/github-cloudflare-coolify',
        'examples/github-managed-hosting',
      ],
    },
    {
      type: 'category',
      label: 'Troubleshooting',
      items: [
        'troubleshooting/works-locally-not-online',
        'troubleshooting/domain-not-working',
        'troubleshooting/https-not-working',
        'troubleshooting/deploy-failed',
        'troubleshooting/database-not-connecting',
        'troubleshooting/uploads-broken',
        'troubleshooting/emails-not-sending',
        'troubleshooting/leaked-secret',
        'troubleshooting/no-backups',
      ],
    },
  ],
};

export default sidebars;
