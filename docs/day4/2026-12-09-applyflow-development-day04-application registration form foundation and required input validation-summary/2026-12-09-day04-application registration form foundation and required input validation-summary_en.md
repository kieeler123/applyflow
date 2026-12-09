# Day 04 --- Complete Review

> ApplyFlow · 2026-12-09 · application registration form foundation and required input validation

## Learning objectives

Define the trust boundary for application registration and implement initial form state, validation result types, and required company/position validation. AF-404-01, 02, 03-01 and 03-02 are complete; registration as a whole is not.

## Key concepts

Use unknown for external inputs and narrow with typeof before trimming. A discriminated union separates success values from errors; generics reuse the result structure. The state factory creates independent objects on each call.

## Implementation flow

Check DB baseline → field limits → form and error types → state factory → result union → required text validation → assertions. Limits: company/position 200, URL 2048, memo 5000 UTF-16 code units. URL and memo validators are not implemented yet.

## Key code

The following excerpts condense the implemented code rather than reproduce entire source files. Imports for the state factory are omitted.

``` typescript
export function createInitialApplicationState(
  submissionId: string,
): ApplicationCreateState {
  return {
    status: "idle", message: null, errors: {},
    values: {
      company_name: "", position: "", posting_url: "",
      deadline_at: "", status: DEFAULT_APPLICATION_STATUS,
      memo: "", submission_id: submissionId,
    },
  };
}
```

``` typescript
export type ApplicationCreateValidationResult =
  | { success: true; data: ApplicationInsert }
  | { success: false; errors: ApplicationFormErrors };
```

``` typescript
import { APPLICATION_FIELD_LIMITS } from "@/lib/constants/applications";

type FieldValidationResult<T> =
  | { success: true; value: T }
  | { success: false; error: string };

type RequiredTextField = "company_name" | "position";
const REQUIRED_TEXT_FIELD_LABELS: Record<RequiredTextField, string> = {
  company_name: "회사명",
  position: "지원 직무",
};

export function validateRequiredText(
  value: unknown,
  field: RequiredTextField,
): FieldValidationResult<string> {
  const label = REQUIRED_TEXT_FIELD_LABELS[field];
  const maxLength = APPLICATION_FIELD_LIMITS[field];
  if (typeof value !== "string") {
    return { success: false, error: `${label}은(는) 문자열이어야 합니다.` };
  }
  const normalized = value.trim();
  if (normalized.length === 0) {
    return { success: false, error: `${label}을(를) 입력해 주세요.` };
  }
  if (normalized.length > maxLength) {
    return { success: false, error: `${label}은(는) ${maxLength}자 이하로 입력해 주세요.` };
  }
  return { success: true, value: normalized };
}
```

## Errors and fixes

T-40 lacked a submission ID retention assertion, which was added. The company-name 201-character result and valid-input exit code were missing from terminal output; 12 assertion cases resolved the evidence gap. The cause of missing output is unknown. A no-index comparison can exit 1 when differences exist; no whitespace error was printed.

## Verification results

Observed: DB index and status constraints checked; 15 form tests added to 25 existing tests. Latest regression: 40/40, 609.5682ms; TypeScript, ESLint and Git diff --check exited 0. Additional valid-input 2/2 and boundary 10/10 checks both exited 0. Six invalid types rejected and 204→200 length normalization verified.

## Practical notes and tips

Tip: logging alone does not detect mismatched expectations. Use assert. Preserve submission IDs on retry and isolate form objects. Actual DB INSERT and concurrent submissions remain untested.
