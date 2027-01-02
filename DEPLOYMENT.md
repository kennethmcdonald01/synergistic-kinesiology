# Deployment and service configuration

## Release policy

Follow DEVELOPMENT_WORKFLOW.md for every code change. The production branch must not be used as a development workspace. Work on a feature branch, use its Vercel Preview Deployment for review, and obtain Kenneth's explicit approval before merging or promoting a release. Do not assume that a Git push is safe to publish.

Before changing Vercel project settings, environment variables, domains, DNS, Supabase configuration, authentication or database policies, inspect the current configuration and document the proposed change. Obtain explicit approval first. Never copy secrets into GitHub, chat transcripts, logs or screenshots.

## Vercel deployment model

- Connect the GitHub repository to the existing Vercel project.
- Confirm which branch is configured as the Production Branch before making changes.
- Feature branches and pull requests should generate Preview Deployments.
- Only the approved production branch should generate production deployments for the live domain.
- After an approved release, verify the deployment status and test the live site.
- Record the deployment URL and source commit. Keep the previous known-good deployment available for rollback.

Do not change the production branch or deployment settings merely to make a preview work. If the current Vercel configuration does not support this workflow, document the gap and obtain approval before changing it.

## Environment variables and Supabase

Environment variables must be configured in Vercel's secure project settings for the correct environment (Development, Preview or Production). Do not commit .env files or real credentials. Public NEXT_PUBLIC variables are exposed to browsers and must never contain secrets.

Supabase schema, Row Level Security (RLS), authentication, storage and data-retention changes require the separate approval gate in DEVELOPMENT_WORKFLOW.md. Confirm backups and recovery before production changes. A code rollback does not undo a database migration.

## Existing integrations

The repository has historically documented optional Mailchimp, Tawk.to and Cal.com integrations. Treat those notes as historical setup guidance only: inspect the current code and live service configuration before assuming any integration is active. Do not enable or replace booking, chat, mailing-list or contact pathways without an explicit request and preview review.

## Domain and DNS

Do not alter the live domain, DNS records, registrar or nameservers as part of ordinary website development. Any such change needs a separate plan, current-record capture, expected impact, rollback plan and Kenneth's explicit approval.

## Recovery

For a code-only problem, identify the last known-good production deployment and commit, stop further releases, revert the offending code through Git, redeploy the known-good version and verify the live site. For data, authentication or database incidents, preserve evidence and use a separately reviewed recovery plan; do not assume reverting code restores data.