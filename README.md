# latch-runtime-lab
webhook test
A public testbed for **Latch**: a security-first, repo-scoped agent runtime.

This repository is intentionally designed to treat “agents with tools” as **systems that act**, not chatbots that talk.

## What we’re shipping

**An auditable agent runtime loop** where:

- **Markdown is the policy plane** (human intent + constraints)
- **TypeScript is the enforcement plane** (runtime checks)
- The agent operates with **least privilege**, and expands capability only via **explicit, time-bounded approval**

This repo is public by design to force clean boundaries:

- Public repo contains: **policy, intent, architecture, constraints, enforcement code**
- Private infrastructure contains: **authority, secrets, execution, state**

## Core principles

- **Capability = environment + tools**
- **Safety = constraints + verification**
- **Default deny** (if unsure, do nothing)
- **No irreversible actions by default**
- **All decisions auditable via GitHub diffs**

## Trust boundaries (high level)

- **VPS**: where execution happens (primary risk surface)
- **GitHub App**: repo-scoped auth and token minting
- **This repo**: public policy + enforcement code
- **(Future) Vercel UI**: human oversight/control surface (not where the agent runs)

## How the enforcement loop works (today)

1. **Policy is written in Markdown**
   - See: `docs/SECURITY.md`
2. **Policy is parsed into a typed object**
   - See: `src/policy/parseMarkdownPolicy.ts`
3. **Actions are gated before execution**
   - See: `src/policy/check.ts` (`decide()` / `assertAllowed()`)

### Action vocabulary

We keep a small, explicit vocabulary of security-relevant actions (avoid arbitrary strings):

- `github.open_pr`
- `github.push_branch`
- `github.merge_pr` *(escalation)*
- `github.delete_branch` *(escalation)*
- `github.force_push` *(escalation)*
- `github.modify_workflows` *(escalation)*

Escalations require explicit approval and can be time-bounded.

## Repo layout

- `docs/` — policy, architecture, decisions
  - `docs/THREAT_MODEL.md` — practical threat model
  - `docs/ESCALATION.md` — escalation and approval rules
  - `docs/WEBHOOKS.md` — webhook posture + event handling
  - `docs/SECURITY.md` — operating constraints + public/private boundary
  - `docs/ARCHITECTURE.md` — trust boundaries + invariants
  - `docs/DECISIONS.md` — notable decisions and one-time exceptions
- `src/policy/` — policy parsing + enforcement scaffolding
- `scripts/` — small demos and utilities

## What’s intentionally *not* here (yet)

- No GitHub Actions workflows / CI (requires additional permissions)
- No deployments
- No secrets, keys, tokens, or environment-specific authority

## Contributing / operating model

This repo is operated via pull requests:

- The agent opens PRs with proposed changes.
- Humans review, request changes, and merge.
- Irreversible actions remain blocked unless explicitly approved.

## Safety note (public repo)

Never commit:

- private keys (`*.pem`, `id_rsa`, etc.)
- tokens (`ghs_…`, `github_pat_…`, `Bearer …`)
- `.env` files or credential material

If something feels like it shouldn’t be public, it belongs in **infra**, not in this repo.
