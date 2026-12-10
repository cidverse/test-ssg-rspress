# *Static Site - Rspress*

# Description

> A sample static website built with [Rspress](https://rspress.rs/), used to test and validate continuous integration pipelines.

## Requirements

- [Node.js](https://nodejs.org/) >= 20.19.0

## Usage

```bash
# install dependencies
npm install

# start the local development server (http://localhost:3000)
npm run dev

# build the site into ./doc_build
npm run build

# preview the production build
npm run preview
```

## Structure

| Path                | Description                                 |
|---------------------|---------------------------------------------|
| `rspress.config.ts` | Site configuration                          |
| `package.json`      | Dependencies and npm scripts                |
| `docs/`             | Markdown content (home, guide, about)       |
| `docs/_nav.json`    | Top navigation                              |
| `docs/**/_meta.json` | Sidebar ordering                          |
| `theme/styles.css`  | Theme overrides (colors, fonts)             |

## License

Released under the [MIT License](./LICENSE).
