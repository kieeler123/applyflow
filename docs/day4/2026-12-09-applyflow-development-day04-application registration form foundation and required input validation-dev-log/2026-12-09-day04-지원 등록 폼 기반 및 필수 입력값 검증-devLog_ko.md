# Day 04 --- 개발일지

> ApplyFlow · 2026-12-09 · 지원 등록 폼 기반 및 필수 입력값 검증

## 오늘의 작업

신규 지원 등록의 신뢰 경계를 설계하고 초기 폼 상태, 검증 결과 타입, 회사명·지원 직무 검증을 구현한다. AF-404-01, 02, 03-01, 03-02 완료. 전체 등록 기능은 미완료.

변경 파일 5개, 누적 추가 403줄(직전 확인된 미추적 파일 줄 수 포함). 커밋 및 푸시 미확인.

  File                                        Added lines
  ----------------------------------------- -------------
  `lib/constants/applications.ts`                      13
  `types/application.ts`                               97
  `lib/applications/form-state.ts`                     35
  `lib/validations/application-create.ts`              88
  `tests/application-form.test.ts`                    170
  Total                                               403

## 관찰한 오류와 현상

T-40에서 제출 ID 유지 단언이 누락되어 추가했다. 터미널에서 회사명 201자 결과와 정상 입력 종료 코드가 누락되어 자동 단언 12개로 재검증했다. 출력 누락 원인은 미확인이다. 신규 파일의 no-index 비교 종료 코드 1은 차이가 존재할 때 발생할 수 있으며 공백 오류 메시지는 없었다.

## 원인 분석과 해결

먼저 typeof로 좁히고, trim 후 빈값과 최대 길이를 검사한다. 성공 값과 오류 메시지를 분리한다.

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

## 실제 검증 결과

실제 결과: DB 인덱스 및 상태 제약 확인, 기존 25개 테스트에 폼 테스트 15개 추가. 최종 회귀 40/40, 609.5682ms, TypeScript/ESLint/Git diff --check 종료 코드 0. 추가 정상 입력 2/2 및 경계값 10/10, 각각 종료 코드 0. 자료형 6종 거부 및 204→200자 정규화 확인.

## 회고 및 다음 과제

팁: 로그만 출력하면 기대값 불일치에도 종료 코드가 0일 수 있다. assert로 비교한다. 제출 ID는 재시도에서 유지하고 폼별 객체를 분리한다. 실제 DB INSERT와 동시 제출 검증은 아직 수행하지 않았다.

다음은 AF-404-03-03 URL 검증부터 시작한다. 이후 마감일시, 상태, 메모, UUID, 통합 검증, 신규 테스트를 진행한다. Supabase 사용량 경고는 미해결이다.

## Git / Conventional Commits

``` text
feat: 지원 등록 폼 기반 및 필수 입력값 검증 구현

입력 제한과 폼 상태 타입을 정의하고 초기 상태 생성 및 회사명·직무 검증을 추가한다. 폼 회귀 테스트와 경계값 검증을 수행한다.
```

``` text
docs: ApplyFlow Day 4 학습 자료 추가
```
