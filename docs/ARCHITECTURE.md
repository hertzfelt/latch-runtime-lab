# Architecture

Goal: a **repo-scoped, auditable agent runtime**.

## Separation of concerns

- **Agent runtime (VPS):** executes tasks with constrained tools.
- **Policy plane (Markdown in this repo):** human-auditable constraints + intent.
- **Control surface (future Vercel UI):** human oversight and approvals; *not* where the agent runs.

## Trust boundaries

- **VPS**: execution environment. Treat as the primary risk surface.
- **GitHub App**: least-privilege, repo-scoped access token minting.
- **Public repo**: must contain no secrets; only policy + code.

## Invariants

- Default deny.
- Every tool action should be gated by a local policy check (Policy 2192 Decision 2192 Action).
- All decisions auditable via GitHub diffs.
- Escalations require explicit human approval and should be time-bounded.

## Future direction (non-binding)

- Agent proposes changes to its own constraints via PRs.
- Human approves or rejects.
- Approved constraints unlock scoped capability for a limited window.
