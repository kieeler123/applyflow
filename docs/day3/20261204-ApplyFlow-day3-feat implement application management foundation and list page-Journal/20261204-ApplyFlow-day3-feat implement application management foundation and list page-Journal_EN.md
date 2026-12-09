# ApplyFlow Development Journal --- AF-402 / AF-403

## 1. General Information

-   Record date: 2026-12-04
-   Environment: Windows, VS Code, PowerShell
-   Stack: Next.js 16.4.6, TypeScript, Supabase, Tailwind CSS v4
-   Branch: main
-   Status: COMPLETED

## 2. AF-402 --- Shared development foundation

-   `types/application.ts`: ApplicationStatus, Application, ApplicationInsert, ApplicationUpdate, ApplicationFormValues.
-   `lib/constants/applications.ts`: seven statuses, default interested, Korean labels, descriptions, styles, selection options, four active and three closed statuses.
-   `lib/validations/applications.ts`: isApplicationStatus, validateApplicationStatus, normalizeApplicationStatus, isActiveApplicationStatus, isClosedApplicationStatus.
-   `tests/applications.test.ts`: 25 unit tests using tsx.

## 3. AF-403 --- Application list

`app/app/applications/page.tsx` (`/app/applications`): authentication, user-specific Supabase retrieval, total and active counts, status badges, company, position, deadline and registration date, unspecified deadlines, newest-first sorting, empty state, dashboard return link and registration placeholder.

  Company               Position             Status
  --------------------- -------------------- -----------------------
  Samsung Electronics   Frontend Developer   Interested
  NAVER                 Backend Developer    Preparing
  Kakao                 Service Developer    Applied
  LG CNS                Cloud Engineer       Interview in Progress
  Hyundai Motor         Software Developer   Accepted
  Coupang               Web Developer        Rejected
  Toss                  Frontend Developer   Withdrawn

## 4. Data integrity and security

-   Removed one duplicate record. Total 7, active 4, closed 3, unspecified deadlines 2, unique submission IDs 7, duplicates 0.
-   All seven duplicate insertion attempts using identical submission IDs were blocked.
-   Confirmed RLS and applications_select_own. User A retrieved seven owned records; User B could not access A's records and saw the empty state.
-   Verified unauthenticated access denial, login redirect, anon SELECT denial (42501), and successful retrieval after logging in again.

## 5. Final integration verification

  ID                Verification            Result
  ----------------- ----------------------- --------
  AF-403-09-09-01   TypeScript              PASS
  AF-403-09-09-02   ESLint                  PASS
  AF-403-09-09-03   Unit Tests              PASS
  AF-403-09-09-04   Production Build        PASS
  AF-403-09-09-05   Git file list review    PASS
  AF-403-09-09-06   Completion assessment   PASS

``` text
TypeScript Exit Code: 0
ESLint Exit Code: 0; errors: 0; warnings: 0
Tests: 25; pass: 25; fail: 0; cancelled: 0; skipped: 0; todo: 0
Duration: 503.7496ms; Exit Code: 0
Next.js 16.4.6 (Turbopack)
Build: 23.62s; compilation: 10.2s; TypeScript: 3.0s
Page data: 1.637s; static generation: 1.543s; optimization: 0.344s
Generation progress: 14/14
Routes: 14 (static 6, dynamic 8); Proxy separate
/app/applications: dynamic
Build Exit Code: 0
```

  Test category                        Total   Passed
  ---------------------------------- ------- --------
  Statuses and constants                   6        6
  Validity checks                          7        7
  Validation and error handling            3        3
  Normalization                            5        5
  Active and closed classification         4        4

## 6. Git changes and issue resolution

``` text
?? app/app/applications/page.tsx
?? lib/constants/applications.ts
?? lib/validations/applications.ts
?? tests/applications.test.ts
?? types/application.ts
 M package.json
 M package-lock.json
```

Existing tracked files gained 520 lines (519+1); untracked files are excluded. Both diff checks exited with code 0. No files were staged. Confirmed exclusions for `.env.local`, `.next/`, and `node_modules/`, and that inspected environment files were not tracked. LF-to-CRLF warnings did not cause build failure; settings were retained. Error 42501 was an intended access denial; no permissions were added.

## 7. Remaining tasks

Review new file contents, staged diffs and dependency changes; Git commit/push; production runtime and Vercel deployment tests; Supabase usage limits; insert/update/delete RLS; actual UI double-click and concurrent-request tests. Retain seven test records.

## 8. Completion

AF-402 and AF-403 completed. Integration verification 6/6; unit tests 25/25. Proposed application management tasks: 3/10 (30%). This does not imply deployment completion.

## 9. Next task --- AF-404

Registration page, required-field and URL validation, deadline handling, authenticated insertion, repeated-click prevention, submission_id reuse and UNIQUE constraint integration, registration integration tests.

> Based on shared execution logs and development records; the entire local source was not directly reviewed. The previous journal's route count was corrected to 14 (6 static, 8 dynamic) based on the actual build log.
