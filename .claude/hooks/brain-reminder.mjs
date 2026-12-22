// Runs when a Claude Code session starts.
// Reminds me when a finished phase isn't in my Brain vault yet.
import { readFileSync, existsSync } from "node:fs";
import { join } from "node:path";

const dir = process.env.CLAUDE_PROJECT_DIR ?? process.cwd();
const logPath = join(dir, "docs", "learning-log.md");
if (!existsSync(logPath)) process.exit(0);

const log = readFileSync(logPath, "utf8");

// First line: "Last processed into Brain: P<n>" (P0 before anything is processed)
const lastMatch = log.match(/^Last processed into Brain: P(\d+)/m);
const last = lastMatch ? Number(lastMatch[1]) : 0;

// Phase headings look like "## 2026-12-20 - P1 Foundations"
const phases = [...log.matchAll(/^## .*\bP(\d+)\b/gm)].map((m) => Number(m[1]));
const current = phases.length ? Math.max(...phases) : 0;

// A phase is finished once a later phase starts, or a "Phase finished: P<n>" line exists
const marked = [...log.matchAll(/^Phase finished: P(\d+)/gm)].map((m) => Number(m[1]));
const finished = Math.max(current - 1, ...marked, 0);

if (finished <= last) process.exit(0);

const todo = [];
for (let p = last + 1; p <= finished; p++) todo.push(`P${p}`);
const message = `Not in your Brain vault yet: ${todo.join(", ")}. Open a Claude chat and say "process ${todo[0]}".`;

console.log(
  JSON.stringify({
    systemMessage: message,
    hookSpecificOutput: {
      hookEventName: "SessionStart",
      additionalContext: `${message} Mention this once at the start of your first reply.`,
    },
  })
);