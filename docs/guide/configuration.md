# Configuration

The site is configured in `rspress.config.ts`.

```ts title="rspress.config.ts"
import { defineConfig } from '@rspress/core';

export default defineConfig({
  root: 'docs',
  title: 'Hello Rspress',
  llms: true,
});
```

## Navigation

The top navigation is defined in `docs/_nav.json`, the sidebar order in `_meta.json` files next to the pages.

| File                    | Purpose                       |
|-------------------------|-------------------------------|
| `docs/_nav.json`        | Top navigation bar            |
| `docs/guide/_meta.json` | Sidebar order for the guide   |
