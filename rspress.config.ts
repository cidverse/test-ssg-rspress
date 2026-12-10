import { defineConfig } from '@rspress/core';

export default defineConfig({
  root: 'docs',
  base: '/',
  title: 'Hello Rspress',
  description: 'A minimal Rspress demo site.',
  llms: true,
  themeConfig: {
    nav: [
      { text: 'Docs', link: '/guide/' },
      { text: 'About', link: '/about' },
    ],
    footer: {
      message: 'Powered by Rspress',
    },
  },
});
