import {Config} from '@docusaurus/types';
import {themes as prismThemes} from 'prism-react-renderer';

const config: Config = {
  title: 'EHT Companion Hub',
  tagline: 'Unofficial fan-made tools + wiki for Evil Hunter Tycoon',
  favicon: 'img/og-image.png',
  url: 'https://your-domain.com',
  baseUrl: '/',
  organizationName: 'your-github',
  projectName: 'eht-companion-wiki',
  onBrokenLinks: 'throw',
  onBrokenMarkdownLinks: 'warn',
  i18n: { defaultLocale: 'en', locales: ['en'] },
  presets: [
    [
      'classic',
      {
        docs: {
          path: 'docs',
          routeBasePath: 'wiki',
          sidebarPath: require.resolve('./sidebars.ts'),
          editUrl: 'https://github.com/your-github/eht-companion-wiki/edit/main/',
        },
        blog: false,
        theme: {
          customCss: require.resolve('./src/css/custom.css'),
        },
      },
    ],
  ],
  themes: [],
  themeConfig: {
    image: 'img/og-image.png',
    navbar: {
      title: 'EHT Companion',
      logo: { alt: 'EHT', src: 'img/og-image.png' },
      items: [
        { to: '/tools/aspd', label: 'Attack Speed', position: 'left' },
        { to: '/tools/builds', label: 'Build Planner', position: 'left' },
        { to: '/wiki/intro', label: 'Wiki', position: 'left' },
        { to: '/about', label: 'About', position: 'right' },
        { href: 'https://discord.gg/yourinvite', label: 'Discord', position: 'right' },
      ],
    },
    footer: {
      style: 'dark',
      links: [
        { title: 'Wiki', items: [{label: 'Start here', to: '/wiki/intro'}] },
        { title: 'Tools', items: [{label: 'Attack Speed', to: '/tools/aspd'}] },
        { title: 'Project', items: [{label: 'GitHub', href: 'https://github.com/your-github/eht-companion-wiki'}] },
      ],
      copyright: `© ${new Date().getFullYear()} EHT Companion Hub — Unofficial fan project.`,
    },
    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.dracula,
    },
  },
};
export default config;
