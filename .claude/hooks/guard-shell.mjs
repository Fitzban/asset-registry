// PreToolUse hook for Bash and PowerShell.
// Blocks commands the agent must never run, whatever their spelling.
// The `deny` list in settings.json catches the plain forms; this catches variants
// such as `git -C . push`, `git -c x=y commit`, chained commands and shell file rewrites.
// Exit code 2 blocks the call and sends stderr back to the agent.

import { readFileSync } from "node:fs";

const input = JSON.parse(readFileSync(0, "utf8"));
const command = String(input?.tool_input?.command ?? "");

const rules = [
  {
    // any git invocation (with optional global options) followed by a state-changing subcommand
    pattern: /\bgit(\s+(-C\s+\S+|-c\s+\S+|--\S+))*\s+(commit|push|merge|rebase|tag|reset|stash|cherry-pick|revert|am|checkout\s+--|restore|clean|branch\s+-[dD])\b/i,
    reason: "Git state changes are the architect's job (AGENTS.md, Hard rules). Hand over the exact command instead.",
  },
  {
    pattern: /\b(Set-Content|Out-File|Add-Content)\b/i,
    reason: "Shell file rewrites can change encoding (BOM, mojibake). Use the editor tools.",
  },
  {
    pattern: /\bdocker(-compose|\s+compose)?\b[^|;&]*\s(down\s+(-v|--volumes)|volume\s+(rm|prune)|system\s+prune)/i,
    reason: "Destroys local data volumes. Ask the architect.",
  },
  {
    pattern: /\bmongosh\b/i,
    reason: "Database access goes through the read-only MongoDB MCP. For a write, hand the architect the script.",
  },
];

for (const rule of rules) {
  if (rule.pattern.test(command)) {
    process.stderr.write(`Blocked by guard-shell: ${rule.reason}\nCommand: ${command}\n`);
    process.exit(2);
  }
}

process.exit(0);
