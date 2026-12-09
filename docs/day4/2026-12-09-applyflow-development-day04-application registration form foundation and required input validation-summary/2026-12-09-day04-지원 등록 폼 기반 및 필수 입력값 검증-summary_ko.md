# Day 04 --- 총정리

> ApplyFlow · 2026-12-09 · 지원 등록 폼 기반 및 필수 입력값 검증

## 학습 목표

신규 지원 등록의 신뢰 경계를 설계하고 초기 폼 상태, 검증 결과 타입, 회사명·지원 직무 검증을 구현한다. AF-404-01, 02, 03-01, 03-02 완료. 전체 등록 기능은 미완료.

## 핵심 개념

unknown은 외부 입력을 신뢰하지 않는 타입이다. typeof로 좁힌 뒤 trim을 적용한다. 판별 유니온은 success에 따라 값 또는 오류 접근을 제한하며 제네릭은 반환 구조를 재사용한다. 초기 상태는 호출마다 독립 객체를 생성한다.

## 구현 흐름

DB 기준선 확인 → 입력 제한 상수 → 폼 타입과 오류 타입 → 초기 상태 팩토리 → 검증 결과 유니온 → 필수 문자열 검증 → 자동 단언. 제한은 회사명/직무 200, URL 2048, 메모 5000 UTF-16 코드 단위다. URL과 메모 제한은 아직 실제 검증 함수에 연결되지 않았다.

## 주요 코드

아래는 실제 구현을 간결하게 재구성한 코드 발췌이며 원본 파일 전체가 아니다. 초기 상태 팩토리의 타입 및 상수 import는 생략했다.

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

## 오류 및 해결

T-40에서 제출 ID 유지 단언이 누락되어 추가했다. 터미널에서 회사명 201자 결과와 정상 입력 종료 코드가 누락되어 자동 단언 12개로 재검증했다. 출력 누락 원인은 미확인이다. 신규 파일의 no-index 비교 종료 코드 1은 차이가 존재할 때 발생할 수 있으며 공백 오류 메시지는 없었다.

## 검증 결과

실제 결과: DB 인덱스 및 상태 제약 확인, 기존 25개 테스트에 폼 테스트 15개 추가. 최종 회귀 40/40, 609.5682ms, TypeScript/ESLint/Git diff --check 종료 코드 0. 추가 정상 입력 2/2 및 경계값 10/10, 각각 종료 코드 0. 자료형 6종 거부 및 204→200자 정규화 확인.

## 실무 주의 및 팁

팁: 로그만 출력하면 기대값 불일치에도 종료 코드가 0일 수 있다. assert로 비교한다. 제출 ID는 재시도에서 유지하고 폼별 객체를 분리한다. 실제 DB INSERT와 동시 제출 검증은 아직 수행하지 않았다.
