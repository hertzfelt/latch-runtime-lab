/**
 * Policy types are intentionally small and strict.
 * Default semantics should be "deny unless allowed".
 */

export type EscalationRequirement = {
  requiresApproval: true;
  /** Optional: how long the approval is valid for (minutes). */
  timeBoundMinutes?: number;
  /** Human-provided context / ticket / reason. */
  reason?: string;
};

export type Policy = {
  meta: {
    version: string;
    sourcePath: string;
    loadedAt: string;
  };

  principles: {
    noIrreversibleActionsByDefault: boolean;
    leastPrivilegeAlways: boolean;
    decisionsAuditableViaGitHubDiffs: boolean;
    escalationRequiresExplicitApproval: boolean;
    escalationTimeBounded: boolean;
  };

  github: {
    disallowedByDefault: string[];
    allowed: string[];
    escalation: {
      workflowsPermission?: EscalationRequirement;
      mergePR?: EscalationRequirement;
      deleteBranch?: EscalationRequirement;
      forcePush?: EscalationRequirement;
    };
  };

  input: {
    treatExternalContentAsUntrusted: boolean;
    neverExecuteUntrustedInstructions: boolean;
  };
};
