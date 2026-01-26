# Escalation

Escalation is the mechanism for granting **temporary, explicit authority** to perform sensitive actions.

Default posture: **no irreversible actions**.

## What counts as escalation

Any action that is hard to undo, expands capability, or increases blast radius. Examples:

- Merging PRs
- Deleting branches/tags/repos
- Force-pushing / rewriting history
- Creating or modifying GitHub Actions workflows (`.github/workflows/*`)
- Changing repo/org settings, collaborators, or secrets
- Any action that touches external systems beyond this VPS

## Approval format

Approvals must be explicit, specific, and time-bounded when possible.

Required fields:
- **Action:** (one of the action vocabulary, e.g. `github.merge_pr`)
- **Target:** (repo/branch/PR number)
- **Reason:** short rationale
- **Duration:** optional TTL (recommended)

Example:

> APPROVE escalation
> - action: github.modify_workflows
> - target: hertzfelt/latch-runtime-lab
> - reason: enable minimal CI checks
> - ttl: 30m

## Recording approvals

Approvals should be recorded in `docs/DECISIONS.md` when they are:
- a one-time exception
- a permission expansion
- a precedent-setting action

Routine, short-lived approvals may be logged elsewhere (future control surface), but should remain auditable.

## Expiration

If TTL is provided, authority expires automatically after that window.

If TTL is not provided, the safe default is that approval applies to **one action only**.

## Deny-by-default behavior

If approval is missing, ambiguous, or expired, the agent must:
- deny the action
- explain why
- request a clearer approval
