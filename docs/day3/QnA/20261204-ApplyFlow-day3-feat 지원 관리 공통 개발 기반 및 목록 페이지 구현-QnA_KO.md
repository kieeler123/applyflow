# Day 3 — 지원 관리 및 통합 검증 — 문제·정답·해설

> 기준일: 2026-12-04 · 원본 개발 문서 기반 신규 학습 문제. 예제 코드는 실제 저장소 전체를 복원한 것이 아니며 실행 검증하지 않았다.

## 학습 방법

문제당 5점, 총 35점. 요구사항 3점, 예외·검증 2점. 별도 연습 브랜치/DB에서 작업한다. Next.js 코드 작성 전 설치 버전의 로컬 문서를 확인한다.

## D3-01. 지원 상태 타입 (기초)

**문제:** 7개 상태를 리터럴 유니온으로 정의하고 진행/종료 그룹을 구성하라.

**채점 기준:** 진행 4개, 종료 3개이며 중복이 없어야 한다.

**모범 답안 (학습용):**

``` ts
export const STATUSES = ["interested","preparing","applied","interview",
  "accepted","rejected","withdrawn"] as const;
export type ApplicationStatus = typeof STATUSES[number];
export const ACTIVE = ["interested","preparing","applied","interview"] as const;
export const CLOSED = ["accepted","rejected","withdrawn"] as const;
```

**해설 및 팁:** 실제 프로젝트 상수 이름은 문서에 기록된 구조와 맞춰 적용한다.

## D3-02. 런타임 상태 검증 (중급)

**문제:** unknown 값을 검사하고 빈 값만 interested로 정규화하라.

**채점 기준:** APPLIED, 공백, 숫자, 객체는 거부한다.

**모범 답안 (학습용):**

``` ts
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
```

**해설 및 팁:** 앞 문제의 STATUSES와 타입을 사용한다. 수정 시 누락된 상태를 기본값으로 덮어쓰지 않는다.

## D3-03. 목록 집계 (기초)

**문제:** 지원 상태 배열에서 전체·진행·종료 건수를 계산하라.

**채점 기준:** 7개 상태가 한 번씩 있으면 7/4/3을 반환한다.

**모범 답안 (학습용):**

``` ts
function summarize(rows: {status: ApplicationStatus}[]) {
  return {
    total: rows.length,
    active: rows.filter(r => ACTIVE.some(s => s === r.status)).length,
    closed: rows.filter(r => CLOSED.some(s => s === r.status)).length
  };
}
```

**해설 및 팁:** 앞 문제의 ACTIVE/CLOSED를 사용한다. applied도 진행 상태다.

## D3-04. 사용자별 목록 조회 (중급)

**문제:** 인증 확인 후 본인 지원 정보를 최신 등록순으로 조회하라.

**채점 기준:** 타인 데이터 제외, 오류와 빈 목록 구분.

**모범 답안 (학습용):**

``` ts
const {data: {user}, error: authError} = await supabase.auth.getUser();
if (authError || !user) redirect("/login");
const {data, error} = await supabase.from("applications")
  .select("id,company_name,position,status,deadline_at,created_at")
  .eq("user_id", user.id).order("created_at", {ascending:false});
if (error) throw error;
const rows = data ?? [];
```

**해설 및 팁:** 빈 목록은 정상 상태다. deadline_at이 null이면 미정으로 표시한다.

## D3-05. 중복 및 데이터 무결성 (중급)

**문제:** 사용자별 전체 건수와 고유 submission_id 수를 비교하는 읽기 전용 SQL을 작성하라.

**채점 기준:** 테스트 사용자 기준 7/7/0을 기대한다.

**모범 답안 (학습용):**

``` sql
select user_id, count(*) as total_count,
 count(distinct submission_id) as unique_submission_count,
 count(*) - count(distinct submission_id) as duplicate_count
from public.applications
group by user_id;
```

**해설 및 팁:** submission_id NOT NULL이라는 기록된 스키마를 전제로 한다. 관리자 조회는 RLS 검증이 아니며 실제 UI 중복 테스트도 아니다.

## D3-06. 단위 테스트 (중급)

**문제:** 유효 상태, 대문자 거부, 빈 값 기본 처리, 잘못된 값 예외를 Node 테스트로 작성하라.

**채점 기준:** 최소 4개 독립 테스트를 작성한다.

**모범 답안 (학습용):**

``` ts
import {test} from "node:test";
import assert from "node:assert/strict";
import {isApplicationStatus, normalizeApplicationStatus,
  validateApplicationStatus} from "../lib/validations/applications";
test("valid", () => assert.equal(isApplicationStatus("applied"), true));
test("uppercase", () => assert.equal(isApplicationStatus("APPLIED"), false));
test("default", () => assert.equal(normalizeApplicationStatus(""), "interested"));
test("invalid", () => assert.throws(() => validateApplicationStatus("finished")));
```

**해설 및 팁:** 실제 25개 테스트 중 일부를 재구성한 학습 예시다.

## D3-07. 최종 검증과 Git (중급)

**문제:** 타입·린트·테스트·빌드·Git 변경 검토 명령을 작성하고 PASS 범위를 설명하라.

**채점 기준:** 종료 코드 0, 테스트 25/25, 미추적 파일 별도 검토.

**모범 답안 (학습용):**

``` powershell
npx tsc --noEmit
npx eslint . --max-warnings 0
npx tsx --test tests/applications.test.ts
npm run build
git status --short
git diff --check
git diff --cached --check
git ls-files --others --exclude-standard
```

**해설 및 팁:** 기록상 빌드 23.62초, 테스트 25/25. 명령마다 종료 코드를 즉시 확인한다. 빌드 성공은 배포 성공이 아니며 미추적 파일은 diff check 대상이 아니다.

## 출처 (첨부 ZIP 내부)

- `day3/Journal/AF-402_AF-403_Development_Journal_KO.md`
- `day3/Plan/20261204-ApplyFlow_AF-402_AF-403_application_management_list_Plan_KO.md`
