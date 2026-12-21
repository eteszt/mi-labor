// @ts-check
const { themes } = require('prism-react-renderer');

/** @type {import('@docusaurus/types').Config} */
const config = {
  title: 'MI-labor',
  tagline: 'Gyakorlati bevezető a mesterséges intelligencia használatába',
  favicon: 'img/favicon.ico',

  url: 'https://eteszt.github.io',
  baseUrl: '/mi-labor/',
  organizationName: 'eteszt',
  projectName: 'mi-labor',
  trailingSlash: false,

  onBrokenLinks: 'throw',
  scripts: [{
    src: 'https://static.cloudflareinsights.com/beacon.min.js',
    type: 'module',
    'data-cf-beacon': JSON.stringify({ token: '3b2bcd769e0340d48bac2af7378b6110' }),
  }],

  i18n: { defaultLocale: 'hu', locales: ['hu'] },

  markdown: { format: 'detect', mermaid: true, hooks: { onBrokenMarkdownLinks: 'throw' } },
  themes: [
    '@docusaurus/theme-mermaid',
    ['@easyops-cn/docusaurus-search-local', { hashed: true, language: ['hu'], docsRouteBasePath: '/', indexBlog: false }],
  ],

  presets: [
    [
      'classic',
      /** @type {import('@docusaurus/preset-classic').Options} */
      ({
        docs: {
          routeBasePath: '/',
          sidebarPath: require.resolve('./sidebars.js'),
          breadcrumbs: true,
        },
        blog: false,
        theme: { customCss: require.resolve('./src/css/custom.css') },
      }),
    ],
  ],

  themeConfig: {
    navbar: {
      title: '🤖 MI-labor',
      items: [
        { to: '/itt-kezdj', label: 'Itt kezdj!', position: 'left' },
        { to: '/ertekeles', label: 'Értékelés', position: 'left' },
        { to: '/linktar', label: 'Linktár', position: 'left' },
      ],
    },
    footer: {
      style: 'dark',
      copyright: `MI-labor · ${new Date().getFullYear()}`,
    },
    docs: { sidebar: { hideable: true, autoCollapseCategories: true } },
    colorMode: { defaultMode: 'light', respectPrefersColorScheme: true },
    prism: { theme: themes.github, darkTheme: themes.dracula },
  },
};

module.exports = config;
