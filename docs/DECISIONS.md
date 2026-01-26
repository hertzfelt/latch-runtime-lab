# Decisions

This file captures notable decisions and one-time exceptions.

## 2026-01-26

- **One-time exception:** pushed to `main` to establish the default branch for a brand-new repository so PRs could be created.
- **Security guardrail observed:** GitHub rejected updates to `.github/workflows/*` because the GitHub App does not have `workflows` permission. We removed workflows until explicitly granted.
