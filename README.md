# portfolio-website

My personal portfolio site: my work history, education and certifications, and stories from traveling to 50 countries. It's also a hands-on project showing full-stack, cloud/DevOps and AI engineering, built end to end and deployed on AWS as infrastructure as code.

I'm building it in public, one phase at a time; the [roadmap](#roadmap) shows what's done.

**Live site:** https://nomadicnode.net

## Highlights

**Live now**

- **Infrastructure as code:** the hosting, certificate, DNS records and deploy roles are defined in AWS CDK, with tests on the security rules that matter most.
- **Automated deploys:** GitHub Actions checks every pull request, shows what would change in AWS, and deploys on merge. It signs in with OIDC, so no AWS keys are stored.
- **Private by default:** the site's files sit in a private S3 bucket, and visitors can only reach them through CloudFront.

**Planned**

- **Personalized invites:** each recruiter I invite gets a link that opens a homepage built for their role, with a short pitch in my AI-generated voice and the experience most relevant to the job.
- **"Ask about me" agent:** a chat assistant that answers questions about my experience, skills and travels, using only my own data.
- **Travel map:** an interactive world map of the countries I've visited, each with photos and stories.

## Tech stack

| Area | In use | Planned |
| --- | --- | --- |
| Frontend | React, Vite, TypeScript | |
| Backend | | Node.js API, Docker, Lambda container images |
| Cloud | AWS CDK, S3, CloudFront, Route 53, ACM, IAM | API Gateway, Lambda, DynamoDB, CloudWatch |
| CI/CD | GitHub Actions with OIDC to AWS | |
| AI | | Claude API (agent and pitch generation), ElevenLabs (voice) |

## Architecture

What's running today:

```mermaid
flowchart LR
  subgraph visit [Visiting the site]
    V[Visitor] -->|finds the address| R53[Route 53]
    V -->|HTTPS| CF[CloudFront<br/>+ ACM certificate]
    CF -->|signed requests only| S3[(Private S3 bucket<br/>React app)]
  end

  subgraph ship [Shipping a change]
    PR[Pull request] --> CI[CI checks<br/>+ cdk diff, read-only role]
    CI -->|merge to main| CD[Deploy workflow<br/>OIDC, no stored keys]
  end

  CD -->|cdk deploy| CFN[CloudFormation]
  CD -->|upload files| S3
  CD -->|clear the cache| CF
```

### Planned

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
- [x] Static site with experience, education and certifications
- [x] Deployed on AWS with CDK and GitHub Actions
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
| `npm test` | Runs the tests, including checks on the content in `/data` and the AWS templates |
| `npm run lint` | Looks for likely mistakes with ESLint |
| `npm run build` | Type-checks, then builds the site into `apps/web/dist` |
| `npm run format` | Formats the code with Prettier |
| `npm run typecheck -w infra` | Type-checks the CDK code |
| `npm run diff -w infra` | Compares the CDK code with what's deployed (needs AWS access) |

## License

The code is available under the [MIT License](LICENSE). My personal content, including everything in `data/`, isn't covered by it; please don't reuse it.
