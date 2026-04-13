import {themes as prismThemes} from 'prism-react-renderer';
import type {Config} from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';

const config: Config = {
  title: 'VibeLaunch Framework',
  tagline: 'Ship vibe-coded apps safely',
  favicon: 'img/favicon.ico',
  future: {
    v4: true,
  },
  url: 'https://jackygohsg.github.io',
  baseUrl: '/vibelaunch-framework/',
  organizationName: 'JackyGohSG',
  projectName: 'vibelaunch-framework',
  deploymentBranch: 'gh-pages',
  trailingSlash: false,
  onBrokenLinks: 'throw',
  i18n: {
    defaultLocale: 'en',
    locales: ['en'],
  },
  markdown: {
    hooks: {
      onBrokenMarkdownLinks: 'throw',
    },
  },
  presets: [
    [
      'classic',
      {
        docs: {
          routeBasePath: '/',
          sidebarPath: './sidebars.ts',
          editUrl:
            'https://github.com/JackyGohSG/vibelaunch-framework/edit/main/',
        },
        blog: false,
        theme: {
          customCss: './src/css/custom.css',
        },
      } satisfies Preset.Options,
    ],
  ],
  themeConfig: {
    image: 'img/logo.svg',
    colorMode: {
      defaultMode: 'light',
      respectPrefersColorScheme: true,
    },
    navbar: {
      title: 'VibeLaunch',
      logo: {
        alt: 'VibeLaunch Framework',
        src: 'img/logo.svg',
      },
      items: [
        {
          type: 'docSidebar',
          sidebarId: 'guideSidebar',
          position: 'left',
          label: 'Guide',
        },
        {to: '/quick-start', label: 'S2 Quick start', position: 'left'},
        {
          to: '/production/launch-checklist',
          label: 'R8 Launch checklist',
          position: 'left',
        },
        {
          href: 'https://github.com/JackyGohSG/vibelaunch-framework',
          label: 'GitHub',
          position: 'right',
        },
      ],
    },
    footer: {
      style: 'light',
      links: [
        {
          title: 'Start',
          items: [
            {label: 'S1. Start here', to: '/'},
            {label: 'S4. Choose your path', to: '/start/choose-your-path'},
            {label: 'S7. Glossary', to: '/glossary'},
          ],
        },
        {
          title: 'Launch',
          items: [
            {label: 'H1. Choose hosting', to: '/hosting/choose-hosting'},
            {
              label: 'D2. Set up Cloudflare',
              to: '/domain/cloudflare-setup',
            },
            {
              label: 'R8. Launch checklist',
              to: '/production/launch-checklist',
            },
          ],
        },
        {
          title: 'Project',
          items: [
            {
              label: 'Repository',
              href: 'https://github.com/JackyGohSG/vibelaunch-framework',
            },
            {
              label: 'Contributing',
              href: 'https://github.com/JackyGohSG/vibelaunch-framework/blob/main/CONTRIBUTING.md',
            },
            {
              label: 'Agent README',
              href: 'https://github.com/JackyGohSG/vibelaunch-framework/blob/main/agent/README.md',
            },
          ],
        },
      ],
      copyright: `Copyright © ${new Date().getFullYear()} VibeLaunch Framework contributors.`,
    },
    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.dracula,
    },
  } satisfies Preset.ThemeConfig,
};

export default config;
