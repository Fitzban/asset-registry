// PreToolUse hook for the Vikunja MCP tools (matcher: mcp__vikunja__.*).
// The architect approves, closes and labels tasks; the agent reads, creates, updates text and comments.
// settings.json denies the tools that only serve the architect; this hook catches the same effects
// reached through generic tools (tasks_update with done or labels). Exit code 2 blocks the call.

import { readFileSync } from "node:fs";

const input = JSON.parse(readFileSync(0, "utf8"));
const tool = String(input?.tool_name ?? "");
const args = input?.tool_input ?? {};

function block(reason) {
  process.stderr.write(`Blocked by guard-vikunja: ${reason}\nTool: ${tool}\n`);
  process.exit(2);
}

if (/tasks_update$/.test(tool)) {
  const text = JSON.stringify(args);
  if (/"done"\s*:\s*true/.test(text)) block("closing a task is the architect's step 9 (AGENTS.md, Workflow).");
  if (/"(labels|label_ids)"\s*:/.test(text)) block("labels (approved, plan-approved) are set by the architect only.");
}

process.exit(0);
