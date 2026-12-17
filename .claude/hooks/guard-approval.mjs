// PreToolUse hook for Edit and Write (matcher: Edit|Write|MultiEdit|NotebookEdit).
// Product code and tests change only while executing an approved plan (AGENTS.md, Workflow, step 7):
// on a task branch (feature|bugfix/<year>/VK<n>-<slug>) whose task carries both labels
// `approved` and `plan-approved`. Everything else (docs, task files, configuration) is not gated here.
// Labels come from Vikunja when it answers, otherwise from the exported task file.
// Exit code 2 blocks the call and sends stderr back to the agent.

import { readFileSync, existsSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { join, relative, isAbsolute } from "node:path";

const REQUIRED = ["approved", "plan-approved"];
const GATED = /^(src|tests)[\\/]/;

const input = JSON.parse(readFileSync(0, "utf8"));
const root = process.env.CLAUDE_PROJECT_DIR ?? process.cwd();
const target = String(input?.tool_input?.file_path ?? input?.tool_input?.notebook_path ?? "");
if (!target) process.exit(0);

const rel = isAbsolute(target) ? relative(root, target) : target;
if (!GATED.test(rel)) process.exit(0);

function block(reason) {
  process.stderr.write(`Blocked by guard-approval: ${reason}\nFile: ${rel}\n`);
  process.exit(2);
}

const branch = execFileSync("git", ["rev-parse", "--abbrev-ref", "HEAD"], { cwd: root, encoding: "utf8" }).trim();
const match = branch.match(/^(feature|bugfix)\/\d{4}\/VK(\d+)-/);
if (!match) block(`code changes happen on a task branch (feature|bugfix/<year>/VK<n>-<slug>), not on "${branch}".`);
const id = `VK-${match[2]}`;

const labels = (await labelsFromVikunja(id)) ?? labelsFromExport(id);
if (!labels) block(`cannot read the labels of ${id}: Vikunja does not answer and docs/tasks/${id}.md has no export. Run the export first.`);
const missing = REQUIRED.filter((label) => !labels.includes(label));
if (missing.length) block(`${id} lacks the label(s) ${missing.join(", ")}. The architect sets them after approving the task and its plan.`);

process.exit(0);

async function labelsFromVikunja(identifier) {
  const base = (process.env.VIKUNJA_URL ?? "").replace(/\/+$/, "");
  const token = process.env.VIKUNJA_TOKEN;
  if (!base || !token) return null;
  try {
    for (let page = 1; page < 20; page++) {
      const res = await fetch(`${base}/api/v1/tasks?per_page=50&page=${page}`, {
        headers: { Authorization: `Bearer ${token}` },
        signal: AbortSignal.timeout(3000),
      });
      if (!res.ok) return null;
      const tasks = await res.json();
      const hit = tasks.find((t) => t.identifier === identifier);
      if (hit) return (hit.labels ?? []).map((l) => l.title);
      if (tasks.length < 50) return null;
    }
  } catch {
    return null; // Vikunja not running on this machine: fall back to the exported file.
  }
  return null;
}

function labelsFromExport(identifier) {
  const file = join(root, "docs", "tasks", `${identifier}.md`);
  if (!existsSync(file)) return null;
  const row = readFileSync(file, "utf8").match(/^\| Labels \| (.*) \|$/m);
  return row ? row[1].split(",").map((s) => s.trim()) : null;
}
