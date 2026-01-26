/**
 * A small, explicit action vocabulary.
 *
 * Keep this list short and security-relevant.
 * It's better to add actions deliberately than to accept arbitrary strings.
 */
export type Action =
  | "github.merge_pr"
  | "github.delete_branch"
  | "github.force_push"
  | "github.modify_workflows"
  | "github.push_branch"
  | "github.open_pr";

export type ActionContext = {
  /** Freeform notes for auditing; avoid secrets. */
  reason?: string;

  /** Human approval flag for escalations. */
  approved?: boolean;

  /** If approval is time-bounded, expiration ISO timestamp. */
  approvalExpiresAt?: string;
};
