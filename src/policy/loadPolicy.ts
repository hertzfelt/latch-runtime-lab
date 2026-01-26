import fs from "node:fs";
import path from "node:path";
import { parseMarkdownPolicy } from "./parseMarkdownPolicy";
import type { Policy } from "./types";

export type LoadPolicyOptions = {
  /** Path to SECURITY.md; defaults to repo-root docs/SECURITY.md */
  securityMarkdownPath?: string;
};

/**
 * Loads policy from docs/SECURITY.md (Markdown) and returns a typed Policy.
 *
 * Intentionally local-file based for now. Later this can be wired to other stores.
 */
export function loadPolicy(opts: LoadPolicyOptions = {}): Policy {
  const securityMarkdownPath =
    opts.securityMarkdownPath ?? path.resolve(process.cwd(), "docs", "SECURITY.md");

  const markdown = fs.readFileSync(securityMarkdownPath, "utf8");
  return parseMarkdownPolicy(markdown, securityMarkdownPath);
}
