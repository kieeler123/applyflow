# Day 04 --- コーディングテスト

> ApplyFlow · 2026-12-09 · 応募登録フォームの基盤と必須入力値の検証

## 課題

応募登録の信頼境界を設計し、初期フォーム状態、検証結果型、会社名・応募職種の検証を実装する。AF-404-01、02、03-01、03-02は完了。登録機能全体は未完了。

## 要件

会社名と応募職種の必須文字列検証を実装する。unknownを検査し、trim後1〜200文字のみ許可する。共通定数と判別可能なユニオン型を使う。

## 開始コード

``` typescript
// TODO: import APPLICATION_FIELD_LIMITS
type RequiredTextField = "company_name" | "position";
// TODO: define FieldValidationResult<T>
// TODO: implement validateRequiredText(value, field)
```

## 段階別ヒント

typeofで型を絞り、trim後に空文字と最大長を検査する。成功値とエラーを分離する。

```{=html}
<details>
```
```{=html}
<summary>
```
模範コードと解説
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

typeofで型を絞り、trim後に空文字と最大長を検査する。成功値とエラーを分離する。

```{=html}
</details>
```
## テスト基準

期待結果：正常入力2/2、境界値10/10。以下は復習用コードであり、新規実行結果ではない。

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
