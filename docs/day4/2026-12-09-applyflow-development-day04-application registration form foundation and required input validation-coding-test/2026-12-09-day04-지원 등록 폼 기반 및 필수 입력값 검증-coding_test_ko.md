# Day 04 --- 코딩 테스트

> ApplyFlow · 2026-12-09 · 지원 등록 폼 기반 및 필수 입력값 검증

## 과제

신규 지원 등록의 신뢰 경계를 설계하고 초기 폼 상태, 검증 결과 타입, 회사명·지원 직무 검증을 구현한다. AF-404-01, 02, 03-01, 03-02 완료. 전체 등록 기능은 미완료.

## 요구사항

회사명과 직무만 허용하는 필수 문자열 검증 함수를 구현한다. unknown 입력을 검사하고 trim 후 1\~200자만 허용한다. 공통 상수와 판별 유니온을 사용한다.

## 시작 코드

``` typescript
// TODO: import APPLICATION_FIELD_LIMITS
type RequiredTextField = "company_name" | "position";
// TODO: define FieldValidationResult<T>
// TODO: implement validateRequiredText(value, field)
```

## 단계별 힌트

먼저 typeof로 좁히고, trim 후 빈값과 최대 길이를 검사한다. 성공 값과 오류 메시지를 분리한다.

```{=html}
<details>
```
```{=html}
<summary>
```
모범 코드와 해설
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

먼저 typeof로 좁히고, trim 후 빈값과 최대 길이를 검사한다. 성공 값과 오류 메시지를 분리한다.

```{=html}
</details>
```
## 테스트 기준

예상 결과: 정상 입력 2/2, 경계값 10/10. 아래 코드는 복습용이며 새로 실행한 결과가 아니다.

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
