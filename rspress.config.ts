import { fileURLToPath } from 'node:url';
import { defineConfig } from '@rspress/core';

export default defineConfig({
  root: 'docs',
  base: '/',
  title: 'Hello Rspress',
  description: 'A minimal Rspress demo site.',
  llms: true,
  darkMode: 'dark',
  globalStyles: fileURLToPath(new URL('./theme/styles.css', import.meta.url)),
  multiVersion: {
    default: 'v2',
    versions: ['v1', 'v2'],
  },
  themeConfig: {
    footer: {
      message: 'Powered by Rspress',
    },
  },
});
