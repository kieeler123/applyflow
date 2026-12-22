# Day 04 --- Development Log

> ApplyFlow · 2026-12-09 · application registration form foundation and required input validation

## Work completed

Define the trust boundary for application registration and implement initial form state, validation result types, and required company/position validation. AF-404-01, 02, 03-01 and 03-02 are complete; registration as a whole is not.

Five changed files, 403 cumulative added lines (including previously verified untracked file counts). Commit and push are unconfirmed.

  File                                        Added lines
  ----------------------------------------- -------------
  `lib/constants/applications.ts`                      13
  `types/application.ts`                               97
  `lib/applications/form-state.ts`                     35
  `lib/validations/application-create.ts`              88
  `tests/application-form.test.ts`                    170
  Total                                               403

## Observed errors and behavior

T-40 lacked a submission ID retention assertion, which was added. The company-name 201-character result and valid-input exit code were missing from terminal output; 12 assertion cases resolved the evidence gap. The cause of missing output is unknown. A no-index comparison can exit 1 when differences exist; no whitespace error was printed.

## Root cause and fixes

Narrow with typeof, trim, then check emptiness and maximum length. Separate success values from errors.

``` typescript
assert.equal(stateB.values.submission_id, SUBMISSION_ID_B);
```

``` typescript
import assert from "node:assert/strict";
import { validateRequiredText } from "./lib/validations/application-create";

assert.deepEqual(validateRequiredText("  삼성전자  ", "company_name"),
  { success: true, value: "삼성전자" });
assert.deepEqual(validateRequiredText("  프론트엔드 개발자  ", "position"),
  { success: true, value: "프론트엔드 개발자" });
for (const field of ["company_name", "position"] as const) {
  for (const length of [0, 1, 199, 200, 201]) {
    assert.equal(validateRequiredText("가".repeat(length), field).success,
      length >= 1 && length <= 200);
  }
}
```

## Actual verification results

Observed: DB index and status constraints checked; 15 form tests added to 25 existing tests. Latest regression: 40/40, 609.5682ms; TypeScript, ESLint and Git diff --check exited 0. Additional valid-input 2/2 and boundary 10/10 checks both exited 0. Six invalid types rejected and 204→200 length normalization verified.

## Reflection and next steps

Tip: logging alone does not detect mismatched expectations. Use assert. Preserve submission IDs on retry and isolate form objects. Actual DB INSERT and concurrent submissions remain untested.

Resume with AF-404-03-03 URL validation, then deadline, status, memo, UUID, integration and new tests. The Supabase quota warning remains unresolved.

## Git / Conventional Commits

``` text
feat: implement application registration form foundation and required input validation

Define field limits and form state types, add initial state creation and company/position validation, and verify form regressions and boundaries.
```

``` text
docs: add ApplyFlow Day 4 learning materials
```
