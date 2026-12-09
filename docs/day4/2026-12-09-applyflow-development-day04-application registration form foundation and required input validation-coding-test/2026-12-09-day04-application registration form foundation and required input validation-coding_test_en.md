# Day 04 --- Coding Challenge

> ApplyFlow · 2026-12-09 · application registration form foundation and required input validation

## Challenge

Define the trust boundary for application registration and implement initial form state, validation result types, and required company/position validation. AF-404-01, 02, 03-01 and 03-02 are complete; registration as a whole is not.

## Requirements

Implement required text validation for company and position only. Check unknown input, trim it, and accept lengths 1--200. Reuse shared limits and a discriminated union.

## Starter code

``` typescript
// TODO: import APPLICATION_FIELD_LIMITS
type RequiredTextField = "company_name" | "position";
// TODO: define FieldValidationResult<T>
// TODO: implement validateRequiredText(value, field)
```

## Step-by-step hints

Narrow with typeof, trim, then check emptiness and maximum length. Separate success values from errors.

```{=html}
<details>
```
```{=html}
<summary>
```
Model solution and explanation
```{=html}
</summary>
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

Narrow with typeof, trim, then check emptiness and maximum length. Separate success values from errors.

```{=html}
</details>
```
## Test criteria

Expected: valid inputs 2/2 and boundaries 10/10. The following review code has not been newly executed.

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
