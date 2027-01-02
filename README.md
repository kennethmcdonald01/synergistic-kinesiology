# Synergistic Kinesiology website

This is the Next.js source repository for synergistickinesiology.com.au.

## How changes are managed

All website development must follow [DEVELOPMENT_WORKFLOW.md](DEVELOPMENT_WORKFLOW.md). That workflow is the authority for inspecting the current state, planning changes, protecting working versions, testing, previewing, obtaining Kenneth's approval and releasing to production.

**Important:** Do not push routine development changes directly to the production branch. Work on a feature branch, review the Vercel Preview Deployment, and obtain explicit approval before merging or publishing.

## Main technologies
- Next.js 14 and React 18
- Vercel deployment
- Supabase integration (where configured)
- GitHub for source control and change history

## Project structure
- app/ — routes and page components
- components/ — shared interface components
- content/ — content such as blog entries
- lib/ — shared application logic
- public/ — static assets

## Before starting a new development session
1. Read DEVELOPMENT_WORKFLOW.md.
2. Inspect the current GitHub branch, latest commit and working state.
3. Check the latest Vercel production deployment and any active preview deployments.
4. Read the relevant implementation and the latest project handover.
5. Confirm the requested change and acceptance criteria before editing.

## Deployment and configuration
See [DEPLOYMENT.md](DEPLOYMENT.md) for environment and service configuration notes. Never put secrets, API keys, Supabase service-role keys, client data or credentials in this repository. Configure secrets only in the appropriate secure environment settings.

## Safety
Production changes, Supabase schema/RLS/authentication changes, domain/DNS changes and changes affecting client information require separate explicit approval. A successful build alone does not prove a feature is safe or works correctly.