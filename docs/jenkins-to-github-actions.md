# Jenkins To GitHub Actions Migration Notes

## Concept Mapping

| Jenkins | GitHub Actions |
| --- | --- |
| `agent` | `runs-on` |
| `environment` | top-level or job-level `env` |
| `stages` | jobs or sequential steps |
| `sh` | `run` |
| credentials binding | repository/environment secrets |
| `post` | conditional steps with `if:` |
| `archiveArtifacts` | `actions/upload-artifact` |
| branch condition | `if: github.ref == 'refs/heads/main'` |

## Monorepo CI Strategy

The Jenkinsfile runs all workspace lint, test, and build tasks. That is simple, but expensive as the repo grows.

The GitHub Actions version uses Nx affected commands:

```bash
npx nx affected -t lint,test,build --base="$NX_BASE" --head="$NX_HEAD"
```

That lets CI focus on projects impacted by a pull request or branch push, using Nx's project graph and task cache.

## Practical Migration Checklist

1. Move Jenkins credentials into GitHub repository or environment secrets.
2. Replace Jenkins agents with GitHub-hosted or self-hosted runners.
3. Keep dependency installation deterministic with `npm ci`.
4. Use `actions/setup-node` with npm cache enabled.
5. Start with all-project commands if risk is high, then switch to Nx affected commands once base/head behavior is validated.
6. Put deployment behind GitHub Environments for approvals and secret scoping.
