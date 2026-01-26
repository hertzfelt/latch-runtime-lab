import { loadPolicy, decide } from "../src/policy/index.js";

const policy = loadPolicy();

const actions = [
  "github.open_pr",
  "github.push_branch",
  "github.merge_pr",
  "github.modify_workflows",
] as const;

for (const a of actions) {
  const d = decide(policy, a, { approved: false });
  console.log(`${a}: allowed=${d.allowed} requiresApproval=${d.requiresApproval} :: ${d.rationale}`);
}

// Example: approved, time-bounded escalation
const expires = new Date(Date.now() + 30 * 60_000).toISOString();
const approved = decide(policy, "github.merge_pr", { approved: true, approvalExpiresAt: expires });
console.log(`github.merge_pr (approved): allowed=${approved.allowed} :: ${approved.rationale}`);
