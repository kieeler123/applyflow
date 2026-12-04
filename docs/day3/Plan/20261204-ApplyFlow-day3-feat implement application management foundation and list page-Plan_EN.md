# ApplyFlow Detailed Development Work Plan — Application Management List Progress

> Record date: 2026-12-04 · Environment: Windows PowerShell, `H:\applyflow` · Stack: Next.js 16.4.6 App Router, TypeScript, Supabase, Tailwind CSS v4
>
> **Evidence policy:** Record only what shared code, screenshots, SQL results, and user-reported tests support. Do not invent unverified dates or results.

## 0. How to Use This Plan

This updates the earlier Experience Vault plan with AF-401–403 application management results. `[x]` means verified; `[ ]` means pending or not verified.

**Priorities:** P0 = MVP required; P1 = quality improvement; P2 = later enhancement.

**Build order:** Foundation → database/RLS → Experience Vault → applications → deadlines → dashboard → testing → deployment.

------------------------------------------------------------------------

## 1. Current Progress

- [x] Experience CRUD and STAR fields: earlier user-reported tests passed
- [x] Experience repeated submission_id protection and cross-account detail 404: earlier verification
- [x] AF-401 application database and RLS configuration
- [x] AF-402 types, status constants, validation functions and unit tests
- [x] AF-403 application list and user-specific retrieval
- [x] TypeScript, ESLint, unit tests 25/25 and production build passed
- [ ] Git commit/push and production verification

------------------------------------------------------------------------

## 2. Phase 0 — Environment and Authentication Stabilization

- [x] Login and post-password-change login: earlier verification
- [x] Tailwind v4/PostCSS fix: earlier verification
- [x] Current production build passed (23.62 seconds)
- [ ] Regression verification of Supabase SSR cookies, proxy.ts and callback next handling

------------------------------------------------------------------------

## 3. Phase 1 — Data Model and Security

- [x] experiences table, STAR fields and CRUD RLS policies inspected
- [x] Experience cross-account detail denial and repeated submission_id test
- [ ] Direct cross-account experience UPDATE/DELETE denial tests
- [x] applications table and per-user CRUD RLS policy configuration inspected
- [x] Seven statuses, submission_id and UNIQUE(user_id, submission_id) confirmed
- [x] Application SELECT RLS and anon access denial (42501) verified
- [x] Seven duplicate insertion attempts with identical submission_id blocked
- [ ] Verify actual application INSERT/UPDATE/DELETE RLS and updated_at trigger behavior
- [ ] Comprehensive review of migrations, foreign keys and indexes

------------------------------------------------------------------------

## 4. Phase 2 — Experience Vault

- [x] List/create/detail/edit/delete and Server Actions: earlier user verification
- [x] Title, organization, role, activity dates, STAR fields and title/date validation
- [x] Delete confirmation dialog and CRUD integration tests: earlier user verification
- [ ] Search, tags, filters and pagination
- [ ] Keyboard accessibility for delete dialog
- [ ] Mobile, error-state and automated tests

------------------------------------------------------------------------

## 5. Phase 3 — Applications and Personal Statements

- [x] AF-401 application database setup
- [x] AF-402 shared types, constants, status validation and 25 tests
- [x] AF-403 /app/applications dynamic list, newest-first sorting, badges, deadlines and empty state
- [x] Seven total, four active, three closed and two unspecified deadlines confirmed
- [x] User A retrieved seven owned records; B saw empty state and could not access A's records
- [x] Unauthenticated redirect and successful retrieval after logging in again
- [ ] AF-404 application registration and actual duplicate submission prevention
- [ ] AF-405 application detail
- [ ] AF-406 application editing
- [ ] AF-407 application deletion
- [ ] AF-408 status and deadline filtering
- [ ] Personal statement question/answer CRUD and experience links

------------------------------------------------------------------------

## 6. Phase 4–5 — Deadlines and Dashboard

- [ ] D-day and upcoming deadlines
- [ ] AF-409 dashboard application status integration
- [ ] Status counts and live data integration

------------------------------------------------------------------------

## 7. Phase 6–7 — Quality and Deployment

- [x] npx tsc --noEmit: exit code 0
- [x] npx eslint . --max-warnings 0: exit code 0
- [x] Unit tests 25/25: 503.7496ms; failed/cancelled/skipped/TODO 0
- [x] npm run build: exit code 0, 23.62 seconds, generation progress 14/14
- [x] Git file list and ignore settings reviewed: five new, two modified, diff check 0
- [ ] Review new file contents and staged diffs
- [ ] AF-410 automated auth/RLS/CRUD and integration tests
- [ ] GitHub commit/push and Vercel deployment verification
- [ ] Production runtime, session refresh and Supabase usage limit checks

------------------------------------------------------------------------

## 8. Definition of Done / Completion Boundary

AF-402 and AF-403 are complete within the current development scope. AF-403 final integration verification: 6/6; proposed application management tasks: 3/10 (30%). This does not establish completion of registration, editing, deletion, actual duplicate submission prevention, deployment or all of Phase 3. Outstanding Experience Vault checks remain open.

## 9. Next 10 Action Items

1.  \[ \] Review new file contents and package.json dependency diff
2.  \[ \] Stage the seven changed files and inspect staged diffs
3.  \[ \] Commit and push to Git
4.  \[ \] Design AF-404 registration form and input validation
5.  \[ \] Implement authenticated insertion and deadline handling
6.  \[ \] Reuse submission_id and handle UNIQUE conflicts
7.  \[ \] Test repeated clicks, concurrent requests and INSERT RLS
8.  \[ \] Implement AF-405 detail page
9.  \[ \] Implement AF-406 editing and AF-407 deletion
10. \[ \] Implement AF-408 filters, AF-409 dashboard, AF-410 integration tests and verify deployment

## 10. Work Ticket Template

``` md
### AF-XXX — Task title
- Priority: P0 / P1 / P2
- Dependencies:
- Files:
- Goal:

#### Tasks
- [ ] Implement
- [ ] Validate
- [ ] Verify authentication and RLS
- [ ] Test happy and failure paths

#### Definition of Done
- [ ] Functional tests pass
- [ ] TypeScript/build pass
- [ ] Commit reviewed
```

## 11. Commands

``` powershell
cd H:\applyflow
npx tsc --noEmit
npx eslint . --max-warnings 0
& .\node_modules\.bin\tsx.cmd --test .\tests\applications.test.ts
npm run build
git status --short
git diff --check
git diff --cached --check
```
