# ApplyFlow Development Journal — Experience Vault CRUD

> Record date: 2026-11-22 · Environment: Windows PowerShell, `H:\applyflow` · Stack: Next.js 16 App Router, TypeScript, Supabase, Tailwind CSS v4
>
> **Evidence policy:** Record only what shared code, screenshots, SQL results, and user-reported tests support. Do not invent dates for tasks whose execution dates are unknown.

## 0. Executive Summary

Implemented and tested the Experience Vault create/list/detail/update/delete flows, STAR fields, date validation, submission-ID idempotency, and cross-account read isolation. The user reported that all CRUD integration tests passed.

### Current Status

- [x] Experience create/list/detail/update/delete: user-reported tests passed
- [x] STAR fields and activity dates: entry/display tests passed
- [x] Repeated `submission_id`: redirected to existing detail; one DB row
- [x] Account B accessing account A’s experience detail: 404
- [x] Deleted experience detail URL: 404
- [ ] Direct cross-account UPDATE/DELETE denial tests
- [ ] Final successful `npx tsc --noEmit` and `npm run build`
- [ ] Production deployment and session-refresh regression tests

---

## 1. Project Overview

ApplyFlow: Experience Vault → application writing → application/deadline tracking → dashboard.

**Key files:** `app/app/experiences/actions.ts`, `app/app/experiences/new/page.tsx`, `app/app/experiences/[id]/page.tsx`, `app/app/experiences/[id]/edit/page.tsx`, `app/app/experiences/delete-button.tsx`.

---

## 2. Entry 01 — 01 — Data Model and RLS

### Work Performed

Configured `public.experiences` with ownership and STAR fields, plus `submission_id` for duplicate-submission protection. Verified SELECT/INSERT/UPDATE/DELETE policies based on `auth.uid() = user_id`. Observed `relrowsecurity = true` and `relforcerowsecurity = false`; the latter is a normal table-owner exemption setting.

### Outcome / Evidence

Using an authenticated B account, the A account’s experience detail URL returned 404. Admin SQL Editor results alone were not treated as RLS proof.

---

## 3. Entry 02 — 02 — Experience Creation and Reading

### Work Performed

Implemented `/app/experiences`, `/app/experiences/new`, and `/app/experiences/[id]`. Fields include title, organization, role, dates, and Situation/Task/Action/Result/Reflection.

### Outcome / Evidence

The user confirmed creation, list/detail display, and persistence after refresh.

---

## 4. Entry 03 — 03 — Experience Updating

### Work Performed

Implemented `/app/experiences/[id]/edit` and the `updateExperience` Server Action. Authenticated the user and constrained updates with `.eq("id", experienceId).eq("user_id", user.id)`. Validated title length (1–200), actual calendar dates, and start ≤ end.

### Outcome / Evidence

The user reported successful prefilled values, save, and updated display.

---

## 5. Entry 04 — 04 — Duplicate Submission Protection

### Work Performed

Addressed duplicate rows caused by repeated save clicks. Added a UUID `submission_id` and logic to return to the existing experience on repeated submission. For testing, fixed the ID to `11111111-1111-4111-8111-111111111111`.

### Outcome / Evidence

A second save navigated to the first experience detail and SQL returned one row. Restoration to `randomUUID()` was instructed but not independently shown afterward.

---

## 6. Entry 05 — 05 — Deletion and Final CRUD Tests

### Work Performed

Added a `deleteExperience` Server Action with authentication, record/owner predicates, deleted-row verification, cache revalidation, and list redirect. Provided a confirmation dialog with cancel and pending-state disablement.

### Outcome / Evidence

The user reported successful confirmation/cancel/delete and overall CRUD tests. After deletion, SQL queries for the test titles returned zero rows and the old detail URL returned 404. A zero-row post-deletion query alone does not independently prove earlier creation/update events.

---

## 7. Retrospective / Lessons Learned

- Test RLS with two genuinely authenticated accounts.
- Combine UI pending-state protection with database-level idempotency.
- Authenticate and scope ownership in update/delete Server Actions.
- Separate direct SQL evidence, browser evidence, and user reports.

## 8. Next Steps

- [ ] Confirm the test UUID was restored to `randomUUID()`
- [ ] Directly test denial of cross-account UPDATE/DELETE requests
- [ ] Improve deletion dialog Escape/focus management
- [ ] Add search, tags, filters, and pagination
- [ ] Run `npx tsc --noEmit`, `npm run build`, and auth regression tests
- [ ] Design and implement application/company tracking
- [ ] Review Git changes, commit, and verify Vercel deployment

## 9. Verification Commands

```powershell
cd H:\applyflow
npx tsc --noEmit
npm run build
git status
```

## 10. Reusable Journal Template

```md
## YYYY-MM-DD — Task
### Goal
### Work Completed
### Issues / Troubleshooting
### Evidence and Outcome
### Remaining Verification
### Lessons Learned
### Next Steps
```
