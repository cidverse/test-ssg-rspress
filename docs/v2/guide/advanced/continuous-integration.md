# Continuous Integration

This project is used to test and validate continuous integration pipelines for Rspress sites.

A pipeline typically runs:

```bash
npm ci
npm run build
```

:::info
Besides the HTML pages, the build also emits `llms.txt`, `llms-full.txt` and a Markdown copy of each page.
:::
