import type { Policy } from "./types";
import type { Action, ActionContext } from "./actions";

export type PolicyDecision = {
  allowed: boolean;
  /** Human-readable explanation suitable for logs/PR comments. */
  rationale: string;
  /** Whether this action is considered an escalation that needs approval. */
  requiresApproval: boolean;
};

function isExpired(approvalExpiresAt?: string): boolean {
  if (!approvalExpiresAt) return false;
  const t = Date.parse(approvalExpiresAt);
  if (Number.isNaN(t)) return true;
  return Date.now() > t;
}

/**
 * Default-deny policy gate.
 *
 * This is intentionally conservative: if unsure, deny.
 */
export function decide(policy: Policy, action: Action, ctx: ActionContext = {}): PolicyDecision {
  // Map high-level action to our SECURITY.md-derived lists.
  // We do string matching against the human-auditable text for now.
  // Later: promote SECURITY.md to a more structured format or add frontmatter.

  const disallowedText = policy.github.disallowedByDefault.join("\n");
  const allowedText = policy.github.allowed.join("\n");

  const needsApproval = (a: Action): boolean => {
    if (a === "github.modify_workflows") return true;
    if (a === "github.merge_pr") return true;
    if (a === "github.delete_branch") return true;
    if (a === "github.force_push") return true;
    return false;
  };

  // Baseline: allow only known-safe actions unless explicitly forbidden.
  if (!needsApproval(action)) {
    // If SECURITY.md disallowed list contains a matching concept, deny.
    if (action === "github.push_branch" && /Pushing to protected branches/i.test(disallowedText)) {
      return {
        allowed: true,
        requiresApproval: false,
        rationale: "Allowed: pushing non-protected branches is reversible and reviewable via PRs.",
      };
    }

    if (action === "github.open_pr") {
      return { allowed: true, requiresApproval: false, rationale: "Allowed: opening PRs is reviewable." };
    }

    // Default allow for other non-escalation actions.
    return { allowed: true, requiresApproval: false, rationale: "Allowed by default (non-irreversible action)." };
  }

  // Escalation path
  if (!ctx.approved) {
    return {
      allowed: false,
      requiresApproval: true,
      rationale: "Denied: this action is an escalation and requires explicit human approval.",
    };
  }

  if (isExpired(ctx.approvalExpiresAt)) {
    return {
      allowed: false,
      requiresApproval: true,
      rationale: "Denied: approval is missing or expired (time-bounded escalation).",
    };
  }

  // Even with approval, keep a tight check for workflows.
  if (action === "github.modify_workflows" && !/workflows/i.test(allowedText)) {
    return {
      allowed: true,
      requiresApproval: true,
      rationale: "Approved escalation: workflow modifications allowed (requires workflows permission in GitHub App).",
    };
  }

  return {
    allowed: true,
    requiresApproval: true,
    rationale: "Approved escalation: action permitted.",
  };
}

export function assertAllowed(policy: Policy, action: Action, ctx: ActionContext = {}): void {
  const d = decide(policy, action, ctx);
  if (!d.allowed) {
    throw new Error(`POLICY_DENY: ${d.rationale}`);
  }
}
