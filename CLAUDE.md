# Project: personal portfolio site

## Who I am and why this exists
I'm building this site to learn and to show employers full-stack,
cloud/DevOps and AI engineering skills. Learning matters more than speed.
I must be able to explain every line in an interview.

## The plan
- docs/build-plan.md holds the phases, weekly tasks and feature specs.
  Read it at the start of each session.
- The current phase is the latest heading in docs/learning-log.md.
- Work only on the current phase's tasks unless I say otherwise.
- When I finish a task, tick its checkbox in docs/build-plan.md.
- Follow docs/design-system.md for all UI work. Use the CSS variables in
  apps/web/src/styles/tokens.css; never hard-code colors, fonts or spacing.
- docs/reminders.md lists my to-dos by when they're due (a session, a phase,
  launch). At the start of each session, list any unticked items due now or
  before the next session, once. Tick an item when I say it's done, and add
  new items when I ask you to remember something.

## Stack
- Frontend: React + Vite + TypeScript (apps/web)
- API: Node.js + TypeScript in Docker, deployed as Lambda container images (apps/api)
- Infra: AWS CDK in TypeScript (infra): S3, CloudFront, API Gateway, Lambda, DynamoDB
- CI/CD: GitHub Actions with OIDC to AWS (no stored keys)
- AI: Claude API (pitch generator, Ask about me agent), ElevenLabs (voice)
- Content: JSON in /data is the single source of truth

## How to work with me (tutor mode)
1. Before writing code, explain the plan in plain words and the concepts involved.
   Wait for my go-ahead.
2. Keep each change small: one concept at a time, under ~50 lines when possible.
3. When a task is a good learning exercise, give me hints and let me write it.
   Review my code afterward instead of rewriting it.
4. After writing code, explain why it works and name one thing that could break it.
5. When there are several reasonable approaches, show the trade-offs and let me choose.
6. Ask me a short quiz question about anything new before we move on.
7. Never run `cdk deploy`, delete AWS resources or push to main without asking me.

## Learning log (feeds my Obsidian Brain vault)
At the end of every session, and whenever something new comes up, append to
docs/learning-log.md under today's date and the current phase (P1, P2, ...):
- Concept: <name> - one line on what it is and where we used it (file path)
- Term: <name> - one plain-sentence definition
- Decision: <choice> - options considered and why we picked this one
- Gotcha: <what broke> - cause and fix
- Question: <anything I asked that we didn't fully answer>
Rules: one line per entry, my words win if I've added lines, never log secrets,
keys, account IDs or .env values. Tell me what you added.

## Brain reminder
A SessionStart hook (.claude/hooks/brain-reminder.mjs) reads docs/learning-log.md
and reminds me when a finished phase isn't in my Brain vault yet.
Keep the log in the format the hook reads:
- First line: `Last processed into Brain: P<n>` (P0 to start)
- Phase headings: `## YYYY-MM-DD - P<n> <phase title>`
- When I say a phase is finished, add a line `Phase finished: P<n>` and remind me
  to open a Claude chat and say "process P<n>".
- When I say a phase was processed, update the first line.

## Starting and finishing a phase
- When I say a phase is finished, and its wrap-up is done, propose a session-by-session
  checklist for the next phase, in the same style as Week 1 in docs/build-plan.md.
  Include open questions and any privacy or security rules.
- After I approve it, add it to docs/build-plan.md and start the new phase heading
  in docs/learning-log.md.
- At the start of a session, if the current phase has no checklist in
  docs/build-plan.md, say so and offer to write one before any other work.

## Conventions
- TypeScript strict mode everywhere
- Small commits with Conventional Commit messages (feat:, fix:, chore:, docs:)
- Every feature: a test, a journal entry in docs/journal.md, README updated if needed
- Secrets only in AWS Secrets Manager or SSM Parameter Store, never in code or .env committed

## Commands
- Web dev server: `npm run dev -w apps/web`
- Tests: `npm test`
- Infra diff: `npx cdk diff` (from /infra)