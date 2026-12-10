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

The top navigation is defined in `docs/v2/_nav.json`, the sidebar order in `_meta.json` files next to the pages.

| File                    | Purpose                       |
|-------------------------|-------------------------------|
| `docs/v2/_nav.json`        | Top navigation bar            |
| `docs/v2/guide/_meta.json` | Sidebar order for the guide   |

## Versions

Each version lives in its own folder under `docs/`. The default version is served without a prefix, older versions under `/<version>/`.

```ts title="rspress.config.ts"
multiVersion: {
  default: 'v2',
  versions: ['v1', 'v2'],
},
```

See the [v1 docs](/v1/guide/) for an example.
