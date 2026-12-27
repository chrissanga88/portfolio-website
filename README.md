# portfolio-website

My personal portfolio site: my work history, education and certifications, and stories from traveling to 50 countries. It's also a hands-on project showing full-stack, cloud/DevOps and AI engineering, built end to end and deployed on AWS as infrastructure as code.

**Live site:** coming soon

## Highlights

- **Personalized invites:** each recruiter I invite gets a link that opens a homepage built for their role, with a short pitch in my AI-generated voice and the experience most relevant to the job.
- **"Ask about me" agent:** a chat assistant that answers questions about my experience, skills and travels, using only my own data.
- **Travel map:** an interactive world map of the countries I've visited, each with photos and stories.
- **Infrastructure as code:** every AWS resource is defined in AWS CDK and deployed by GitHub Actions, with no stored AWS keys.

## Tech stack

| Area | Tools |
| --- | --- |
| Frontend | React, Vite, TypeScript |
| Backend | Node.js, TypeScript, Docker (Lambda container images) |
| Cloud | AWS CDK, S3, CloudFront, API Gateway, Lambda, DynamoDB, CloudWatch |
| CI/CD | GitHub Actions with OIDC to AWS |
| AI | Claude API (agent and pitch generation), ElevenLabs (voice) |

## Architecture (planned)

```mermaid
flowchart TD
  V[Visitor] --> CF[CloudFront + S3<br/>React app, photos, audio]
  V --> APIGW[API Gateway]
  A[Admin tool] --> APIGW
  APIGW --> L1[Content API<br/>Node + TypeScript in Docker]
  APIGW --> L2[Ask about me agent]
  APIGW --> L3[Pitch generator]
  L1 --> DDB[(DynamoDB)]
  L2 --> DDB
  L2 --> C[Claude API]
  L3 --> C
  L3 --> E[ElevenLabs]
```

## Roadmap

- [x] Repository setup and project structure
- [ ] Static site with experience, education and certifications
- [ ] Deployed on AWS with CDK and GitHub Actions
- [ ] Travel section with interactive world map
- [ ] Content API (Node.js in Docker on Lambda) with DynamoDB
- [ ] Personalized invite links and admin tool
- [ ] AI voice pitch on the invited homepage
- [ ] "Ask about me" chat agent with guardrails and evaluations
- [ ] Monitoring, alarms and a "How I built this" page

## Project structure

```
apps/
  web/     React frontend
  api/     Node.js API (Docker)
infra/     AWS CDK app
data/      Resume and travel content (JSON)
docs/      Project documentation
```

## How I use AI in this project

I build with Claude Code as a tutor, not an autopilot. [CLAUDE.md](CLAUDE.md) sets the rules: explain before writing code, keep changes small, let me write the parts worth learning, and review my code instead of rewriting it. The goal is that I can explain every line.

## Running locally

You need Node.js 24 (see `.nvmrc`). From the repo root:

```bash
npm install
npm run dev
```

| Command | What it does |
| --- | --- |
| `npm run dev` | Starts the site with live updates |
| `npm test` | Runs the tests, including checks on the content in `/data` |
| `npm run lint` | Looks for likely mistakes with ESLint |
| `npm run build` | Type-checks, then builds the site into `apps/web/dist` |
| `npm run format` | Formats the code with Prettier |
