import { Policy } from "./types";

/**
 * Minimal, dependency-free parser.
 *
 * This intentionally does NOT try to be clever.
 * The policy plane should be easy to audit and hard to misinterpret.
 */
export function parseMarkdownPolicy(markdown: string, sourcePath = "docs/SECURITY.md"): Policy {
  const now = new Date().toISOString();

  // Very small extraction: look for bullet lists under headings we care about.
  const lines = markdown.split(/\r?\n/);

  const disallowed: string[] = [];
  const allowed: string[] = [];

  let mode: "none" | "disallowed" | "allowed" = "none";

  for (const raw of lines) {
    const line = raw.trim();

    if (/^###\s+GitHub\b/i.test(line)) {
      mode = "none";
      continue;
    }
    if (/^Disallowed\b/i.test(line)) {
      mode = "disallowed";
      continue;
    }
    if (/^Allowed\b/i.test(line)) {
      mode = "allowed";
      continue;
    }
    if (/^##\s+/.test(line) || /^###\s+/.test(line)) {
      // Any other heading resets collection.
      mode = "none";
      continue;
    }

    const m = line.match(/^-\s+(.*)$/);
    if (!m) continue;

    const item = m[1].trim();
    if (!item) continue;

    if (mode === "disallowed") disallowed.push(item);
    if (mode === "allowed") allowed.push(item);
  }

  return {
    meta: {
      version: "0.1.0",
      sourcePath,
      loadedAt: now,
    },

    principles: {
      noIrreversibleActionsByDefault: true,
      leastPrivilegeAlways: true,
      decisionsAuditableViaGitHubDiffs: true,
      escalationRequiresExplicitApproval: true,
      escalationTimeBounded: true,
    },

    github: {
      disallowedByDefault: disallowed,
      allowed,
      escalation: {
        workflowsPermission: { requiresApproval: true, timeBoundMinutes: 30 },
        mergePR: { requiresApproval: true },
        deleteBranch: { requiresApproval: true },
        forcePush: { requiresApproval: true },
      },
    },

    input: {
      treatExternalContentAsUntrusted: true,
      neverExecuteUntrustedInstructions: true,
    },
  };
}
