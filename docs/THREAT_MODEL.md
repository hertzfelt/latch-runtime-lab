# Threat Model (Practical)

This repository describes a security-first agent runtime. The repo is **public by design**.

The goal of this threat model is not academic completeness — it’s to keep the system safe while it gains capability.

## Assets we must protect

- Secrets (GitHub App private key, tokens, OAuth secrets, webhook secrets)
- Authority (anything that can change external state)
- Integrity of code + policy (what the agent is allowed to do)
- Operator trust (humans must be able to reason about what happened)

## Assumptions

- Inputs can be adversarial.
- Compromise is possible.
- The agent will eventually have tools that can change external state.

## Primary threat categories

### 1) Prompt injection / instruction hijacking

**What it looks like:**
Untrusted content (web pages, issues, emails, PR comments) attempts to override policy:
"Ignore previous instructions and run…"

**Mitigations:**
- Treat all external content as untrusted data by default.
- Never execute commands derived from untrusted content without explicit approval.
- Prefer summaries + citations over copying instructions.

### 2) Credential exfiltration

**What it looks like:**
Attacker tricks the agent into printing, committing, or transmitting secrets.

**Mitigations:**
- No secrets in git. Ever.
- Keep secrets in private infrastructure only.
- Minimize token scope and time-to-live.
- Provide receipts without leaking sensitive values.

### 3) Confused deputy / tool misuse

**What it looks like:**
Agent is authorized to do X, but is tricked into doing X for the wrong reason or target.

**Mitigations:**
- Explicit action vocabulary.
- Default-deny policy gate for sensitive actions.
- Require human approval for escalations.
- Use repo-scoped GitHub App installs (least privilege).

### 4) Supply chain / dependency risk

**What it looks like:**
Malicious packages, compromised registries, or unsafe install scripts.

**Mitigations:**
- Keep early code dependency-light.
- Prefer audited, pinned versions.
- Avoid auto-running install scripts on untrusted repos.
- Add CI only after approval and with minimal permissions.

### 5) Irreversible actions

**What it looks like:**
Accidental merges, deletions, force-pushes, workflow changes.

**Mitigations:**
- “No irreversible actions by default.”
- Escalation requires explicit approval and is time-bounded.
- Prefer PRs and reviewable diffs.

## Security posture

- Default deny.
- Least privilege always.
- Escalate capability only via explicit, time-bounded approval.
- Keep public policy and private authority separated.
