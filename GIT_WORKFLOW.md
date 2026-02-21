# Git Workflow — NextGen Mission Critical

## Branching Strategy

- **`main`** — Production. Always deployable. Protected.
- **`feature/*`** — New features (e.g. `feature/ai-widget`, `feature/contact-form`)
- **`fix/*`** — Bug fixes (e.g. `fix/mobile-nav`)
- **`chore/*`** — Config, docs, dependencies (e.g. `chore/update-deps`)

## Process

1. Create a branch from `main`: `git checkout -b feature/my-feature`
2. Commit frequently with clear messages
3. Open a Pull Request into `main` when ready
4. Review (self or partner)
5. Merge via squash or merge commit
6. Delete the branch after merge

## Rules

- All changes to `main` go through a PR (no direct pushes)
- Run `npm run build` before merging
- Keep PRs small and focused
