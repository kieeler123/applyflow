# Day 3 — Application management and integration tests — Questions, answers and explanations

> 2026-12-04

New practice exercises based on development records. Example code is not a complete reconstruction and has not been execution-tested. Five points per question (requirements 3, edge cases 2). Use a separate practice branch/database; consult local Next.js version documentation.

## D3-01. Application status type (Basic)

**Question:** Define seven statuses as a literal union and group active and closed statuses.

**Grading criteria:** Four active, three closed, no overlap.

**Sample answer:**

    export const STATUSES = ["interested","preparing","applied","interview",
      "accepted","rejected","withdrawn"] as const;
    export type ApplicationStatus = typeof STATUSES[number];
    export const ACTIVE = ["interested","preparing","applied","interview"] as const;
    export const CLOSED = ["accepted","rejected","withdrawn"] as const;

**Explanation:** Adapt constant names to the actual project structure.

## D3-02. Runtime status validation (Intermediate)

**Question:** Validate unknown values and normalize only empty values to interested.

**Grading criteria:** Reject APPLIED, whitespace, numbers and objects.

**Sample answer:**

    function isApplicationStatus(v: unknown): v is ApplicationStatus {
      return typeof v === "string" && STATUSES.some(s => s === v);
    }
    function validateApplicationStatus(v: unknown): ApplicationStatus {
      if (!isApplicationStatus(v)) throw new Error("올바른 지원 상태를 선택해 주세요.");
      return v;
    }
    function normalizeApplicationStatus(v: unknown): ApplicationStatus {
      return v === null || v === undefined || v === ""
        ? "interested" : validateApplicationStatus(v);
    }

**Explanation:** Use STATUSES and the type from the previous exercise. Do not overwrite omitted status with a default during updates.

## D3-03. List aggregation (Basic)

**Question:** Calculate total, active and closed counts from application rows.

**Grading criteria:** Return 7/4/3 when each of the seven statuses appears once.

**Sample answer:**

    function summarize(rows: {status: ApplicationStatus}[]) {
      return {
        total: rows.length,
        active: rows.filter(r => ACTIVE.some(s => s === r.status)).length,
        closed: rows.filter(r => CLOSED.some(s => s === r.status)).length
      };
    }

**Explanation:** Use ACTIVE/CLOSED from the earlier exercise. applied is active.

## D3-04. User-specific list retrieval (Intermediate)

**Question:** Authenticate and retrieve owned applications in newest-first order.

**Grading criteria:** Exclude other users' data and distinguish errors from empty lists.

**Sample answer:**

    const {data: {user}, error: authError} = await supabase.auth.getUser();
    if (authError || !user) redirect("/login");
    const {data, error} = await supabase.from("applications")
      .select("id,company_name,position,status,deadline_at,created_at")
      .eq("user_id", user.id).order("created_at", {ascending:false});
    if (error) throw error;
    const rows = data ?? [];

**Explanation:** An empty list is normal. Display an unspecified deadline when deadline_at is null.

## D3-05. Duplicates and data integrity (Intermediate)

**Question:** Write read-only SQL comparing total and distinct submission IDs per user.

**Grading criteria:** Expect 7/7/0 for the test user.

**Sample answer:**

    select user_id, count(*) as total_count,
     count(distinct submission_id) as unique_submission_count,
     count(*) - count(distinct submission_id) as duplicate_count
    from public.applications
    group by user_id;

**Explanation:** Assumes the documented NOT NULL submission_id. Administrator queries do not verify RLS or actual UI duplicate prevention.

## D3-06. Unit tests (Intermediate)

**Question:** Write Node tests for valid status, uppercase rejection, empty default and invalid-value exception.

**Grading criteria:** Write at least four independent tests.

**Sample answer:**

    import {test} from "node:test";
    import assert from "node:assert/strict";
    import {isApplicationStatus, normalizeApplicationStatus,
      validateApplicationStatus} from "../lib/validations/applications";
    test("valid", () => assert.equal(isApplicationStatus("applied"), true));
    test("uppercase", () => assert.equal(isApplicationStatus("APPLIED"), false));
    test("default", () => assert.equal(normalizeApplicationStatus(""), "interested"));
    test("invalid", () => assert.throws(() => validateApplicationStatus("finished")));

**Explanation:** A learning reconstruction of a subset of the actual 25 tests.

## D3-07. Final verification and Git (Intermediate)

**Question:** Write type, lint, test, build and Git review commands and explain the scope of PASS.

**Grading criteria:** Exit code 0, 25/25 tests, separate review of untracked files.

**Sample answer:**

    npx tsc --noEmit
    npx eslint . --max-warnings 0
    npx tsx --test tests/applications.test.ts
    npm run build
    git status --short
    git diff --check
    git diff --cached --check
    git ls-files --others --exclude-standard

**Explanation:** Recorded build: 23.62 seconds, tests 25/25. Check each exit code immediately. Build success is not deployment success; diff check excludes untracked files.

Source: previous Korean study materials and supplied development records.
