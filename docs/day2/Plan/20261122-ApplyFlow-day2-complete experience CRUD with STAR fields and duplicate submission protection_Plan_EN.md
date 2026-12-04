# ApplyFlow Detailed Development Work Plan — Experience Vault Progress

> Record date: 2026-11-22 · Environment: Windows PowerShell, `H:\applyflow` · Stack: Next.js 16 App Router, TypeScript, Supabase, Tailwind CSS v4
>
> **Evidence policy:** Record only what shared code, screenshots, SQL results, and user-reported tests support. Do not invent dates for tasks whose execution dates are unknown.

## 0. How to Use This Plan

This updates Phase 1 (data model/security) and Phase 2 (Experience Vault) of the earlier plan based on observed tests. `[x]` means verified; `[ ]` means pending or not verified.

**Priorities:** P0 = MVP required; P1 = quality improvement; P2 = later enhancement.

**Build order:** Foundation → database/RLS → Experience Vault → applications → deadlines → dashboard → testing → deployment.

---

## 1. Current Progress

- [x] Experience create/list/detail/update/delete: user-reported tests passed
- [x] STAR fields and activity dates: entry/display tests passed
- [x] Repeated `submission_id`: redirected to existing detail; one DB row
- [x] Account B accessing account A’s experience detail: 404
- [x] Deleted experience detail URL: 404
- [ ] Direct cross-account UPDATE/DELETE denial tests
- [ ] Final successful `npx tsc --noEmit` and `npm run build`
- [ ] Production deployment and session-refresh regression tests

---

## 2. Phase 0 — Environment and Authentication Stabilization

- [x] Login and post-password-change login tested
- [x] Tailwind v4/PostCSS fix reported working
- [ ] Recheck Next.js `Date.now()` error and production build
- [ ] Verify Supabase SSR cookies, `proxy.ts`, and callback `next` handling

---

## 3. Phase 1 — Data Model and Security

- [x] `experiences` table and STAR fields
- [x] Experience RLS enabled; CRUD policies inspected
- [x] Cross-account detail URL returns 404
- [x] `submission_id` duplicate-submission test
- [ ] Direct cross-account update/delete denial tests
- [ ] Review foreign keys, indexes, and migrations

---

## 4. Phase 2 — Experience Vault

- [x] List, create, and detail pages
- [x] Edit page and Server Action
- [x] Delete confirmation dialog and Server Action: user-tested
- [x] Title, organization, role, dates, and STAR fields
- [x] Title and date validation
- [x] CRUD integration test: user-reported pass
- [ ] Search, tags, filters, and pagination
- [ ] Keyboard accessibility for delete dialog
- [ ] Mobile, error-state, and automated tests

---

## 5. Phase 3 — Applications and Personal Statements

- [ ] `applications` table and per-user RLS
- [ ] Company/position/posting URL/deadline/status CRUD
- [ ] Question and answer CRUD with experience links
- [ ] Validation and status-based sorting/filtering

---

## 6. Phase 4–5 — Deadlines and Dashboard

- [ ] D-day and upcoming deadlines
- [ ] Counts by application status
- [ ] Connect live data to dashboard

---

## 7. Phase 6–7 — Quality and Deployment

- [ ] Pass type checking and production build
- [ ] Automate auth/RLS/CRUD regression tests
- [ ] Confirm GitHub commit
- [ ] Verify Vercel production deployment and end-to-end flows

---

## 8. Definition of Done / Completion Boundary

Basic Experience Vault CRUD meets the user-tested acceptance criteria. Do not mark the entire original Phase 2 complete while search, tags, comprehensive security checks, and deployment remain outstanding.

## 9. Next 10 Action Items

1. [ ] Confirm restoration of the fixed test UUID
2. [ ] Recheck unique `submission_id` constraint and duplicate-error handling
3. [ ] Test cross-account update/delete denial
4. [ ] Improve delete dialog accessibility
5. [ ] Run `npx tsc --noEmit`
6. [ ] Run `npm run build`
7. [ ] Decide scope of experience search/tags
8. [ ] Design `applications` schema and RLS
9. [ ] Implement company/application CRUD
10. [ ] Verify commit, deployment, and production authentication

## 10. Work Ticket Template

```md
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

```powershell
cd H:\applyflow
npx tsc --noEmit
npm run build
git status
```
