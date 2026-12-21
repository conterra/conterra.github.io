# con terra Developer Network – conterra.github.io

Website of the con terra Developer Network, built with React, Chakra UI and Vite.

## Requirements

- Node.js 24 or newer
- pnpm (version is pinned in `package.json` → `packageManager`; run `corepack enable` to get it automatically)

## Getting started

```sh
pnpm install   # install dependencies
pnpm start     # start the dev server (http://localhost:5173)
```

In VS Code the same steps are available as the tasks **Init** and **Run** (`Ctrl+Shift+B`).

## Scripts

| Command             | Description                                                                  |
| ------------------- | ---------------------------------------------------------------------------- |
| `pnpm start`        | Starts the Vite dev server with hot reload.                                  |
| `pnpm fetch-data`   | Fetches current repository and release data from GitHub into `public/data/`. |
| `pnpm build`        | Fetches the data and builds the site into `build/`.                          |
| `pnpm run deploy`   | Builds the site and publishes it to the `gh-pages` branch.                   |

`fetch-data` reads a GitHub token from a `.env` file (`GITHUB_TOKEN=...`). Without a token the GitHub API rate limit is reached quickly.

The data on the live site is refreshed daily by the GitHub Actions workflow `.github/workflows/fetch-data.yml`.
