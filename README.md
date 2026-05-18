# Lerna + Nx Node.js Monorepo Demo

This repository is a compact interview-friendly example of a Node.js monorepo using:

- **npm workspaces** to link local apps and packages.
- **Lerna** to run workspace scripts across projects.
- **Nx** to understand the project graph, cache work, and run only affected tasks in CI.
- **Jenkins** as the starting-point CI system.
- **GitHub Actions** as the proposed migration target.

## Repository Shape

```text
apps/
  api/              # Node.js HTTP API app
packages/
  logger/           # Shared logging library
  math/             # Shared business/domain library
Jenkinsfile         # Current Jenkins pipeline example
.github/workflows/ # Proposed GitHub Actions rewrite
```

## Useful Commands

```bash
npm install
npm run lint
npm test
npm run build
npm run start:api
```

For CI-style affected runs:

```bash
npx nx affected -t lint,test,build --base=origin/main --head=HEAD
```

The example sets `NX_DAEMON=false` in CI-style commands. That avoids relying on a long-lived local daemon process on ephemeral build agents.

## How The Pieces Fit

The API app imports internal workspace packages:

- `@demo/api` depends on `@demo/logger`
- `@demo/api` depends on `@demo/math`
- `@demo/math` depends on `@demo/logger`

Nx can infer that a change in `packages/logger` affects both `packages/math` and `apps/api`, while a change in `apps/api` does not require rebuilding every package in the repository.

## CI Migration

The `Jenkinsfile` shows a traditional staged pipeline:

1. Checkout
2. Install dependencies
3. Lint
4. Test
5. Build
6. Archive artifacts
7. Deploy from `main`

The GitHub Actions rewrite splits this into:

- `.github/workflows/ci.yml`: pull request and branch validation using Nx affected tasks.
- `.github/workflows/release.yml`: main-branch build, artifact upload, and placeholder deployment.

See [docs/jenkins-to-github-actions.md](docs/jenkins-to-github-actions.md) for the mapping.
