# Website development and release workflow

This repository is the source of truth for the Synergistic Kinesiology website.

## Non-negotiable operating rules
1. Never edit production directly.
2. Never commit secrets, credentials, client records, onboarding answers, or database exports.
3. Never change authentication, Supabase policies/schema, environment variables, DNS, domain settings, or production configuration as an incidental part of another task.
4. Never deploy to production or merge a production-bound change without Kenneth's explicit approval after reviewing the preview.
5. Never claim a test passed unless it was actually run and its result inspected.
6. If repository state, deployment state, database state, or requested behaviour is uncertain, stop and inspect rather than guess.
7. Make the smallest coherent change. Avoid unrelated refactoring and dependency upgrades.

## Roles of the systems
- GitHub is the authoritative, versioned source of website code and documentation.
- Vercel builds deployments. Feature branches and pull requests should create Preview Deployments; the protected production branch should feed the production domain only after approval.
- Supabase stores application data. Database schema and Row Level Security (RLS) changes are high-risk operations and require a separately reviewed plan.
- Local development is for implementation and tests, not an alternative source of truth.

## Standard change cycle

### 1. Establish the current state
Before editing, confirm the repository, current branch, latest commit and uncommitted changes; read relevant pages, components, API routes, shared libraries and configuration; identify related Supabase tables, policies, auth flows and environment variables where relevant; inspect the latest Vercel deployment and production health; and record the production commit/deployment as the rollback reference. If any cannot be verified, state what is unknown and do not proceed with risky changes.

### 2. Write a short change plan
State the requested outcome and acceptance criteria; files and systems expected to change; risks, especially client data, privacy, authentication and accessibility; tests that will demonstrate the change works; and rollback approach. Do not start implementation until the plan is understood. Ask one focused question only if an essential requirement is missing.

### 3. Protect and isolate
Create a feature branch from the verified production branch. Keep production unchanged during development. Make a recoverable commit before substantial work if the branch contains existing uncommitted work. Never overwrite or discard existing work without explicit permission. Keep secrets in deployment environment settings, never in source control.

### 4. Implement narrowly
Make one logical change at a time. Preserve existing behaviour unless the request explicitly changes it. Do not silently change pricing, claims, disclaimers, booking routes, contact details, client-data handling or SEO metadata. For forms, validate input on the server as well as the client. For Supabase, verify least-privilege access and RLS for every exposed table; hiding a UI element is not security. Avoid real client data in test fixtures, logs, screenshots and preview environments.

### 5. Test before preview
Run available checks, normally: npm ci; npm run build; lint/static checks if configured and working; focused tests for the changed feature; manual checks at desktop and mobile widths; browser console and network checks; and accessibility basics (labels, keyboard operation, contrast and meaningful error messages). For forms and authentication, test valid, invalid, unauthorised, expired-session and failure cases. For database work, test allowed and denied access using appropriate test accounts. Do not use production client records for testing.

If a test cannot run, report that clearly. A successful build is not proof that a feature works correctly.

### 6. Preview and review
Push the feature branch and obtain a Vercel Preview Deployment. Test the preview URL, not production. Compare the preview with acceptance criteria. Provide Kenneth with a concise change summary, preview URL, tests actually run, known limitations and rollback plan. Do not merge or promote until Kenneth explicitly approves the specific version.

### 7. Production release
After explicit approval, merge the reviewed pull request into the production branch, or use the agreed controlled release method. Confirm production deployment completed successfully. Smoke-test the live home page, navigation, contact links, booking/enquiry pathways and changed feature. Check logs and error reporting for new failures. Record the production commit and deployment URL. If production fails, stop further changes and use rollback.

### 8. Database and authentication changes — separate approval gate
Before any Supabase schema, RLS, authentication, storage or data-retention change: document current and intended state; identify affected tables, policies, functions, triggers, buckets and user flows; prepare a reviewed migration; establish a backup/recovery method and understand rollback safety; test in a non-production environment; obtain Kenneth's explicit approval before production; and verify authorised and unauthorised access after deployment. A code rollback does not reverse a database migration or restore deleted data.

## Rollback
For a code-only regression: stop further releases; identify the last known-good production commit and Vercel deployment; prefer reverting the offending commit through Git; redeploy/promote the known-good version as appropriate; verify the live site and record the incident. For database or authentication incidents, do not blindly revert code or migrations. Preserve evidence, assess data integrity and use the separately prepared recovery plan.

## Required completion report
Every task ends with: Changed (files and systems); Not changed (important adjacent systems deliberately left alone); Tests (exact commands and observed outcomes); Preview (URL and review status); Production (whether released and deployment reference); Risks/limitations (anything not verified); Rollback (known-good commit/deployment and recovery route); Next action (one clear action for Kenneth, if needed).

## Session handover
At the end of a development session, update the project handover with current production commit/deployment; active feature branch and pull request; completed and outstanding tasks; tests run and failures; environment/database changes pending; and the next single action. A new session must read this workflow and current handover, then inspect live repository state. Never rely solely on an old chat transcript.