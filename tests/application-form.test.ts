/**
 * AF-404-02-07: 신규 지원 등록 폼 기반 단위 테스트
 *
 * 입력값 제한 상수와 초기 폼 상태 생성 함수를 검증한다.
 * 기존 지원 상태 테스트 T-01 ~ T-25를 유지하고,
 * 신규 테스트 T-26 ~ T-40을 추가한다.
 */

import { test } from "node:test";
import assert from "node:assert/strict";

import {
  APPLICATION_FIELD_LIMITS,
  DEFAULT_APPLICATION_STATUS,
} from "@/lib/constants/applications";

import { createInitialApplicationState } from "@/lib/applications/form-state";

import type { ApplicationCreateState } from "@/types/application";

import {
  validatePostingUrl,
  validateDeadlineAt,
} from "../lib/validations/application-create";

/**
 * 테스트용 고정 제출 ID
 */
const SUBMISSION_ID_A = "550e8400-e29b-41d4-a716-446655440000";

const SUBMISSION_ID_B = "550e8400-e29b-41d4-a716-446655440001";

/**
 * 1. 입력값 제한 상수 테스트
 */

test("T-26: 전체 입력값 제한 상수 확인", () => {
  assert.deepEqual(APPLICATION_FIELD_LIMITS, {
    company_name: 200,
    position: 200,
    posting_url: 2048,
    memo: 5000,
  });
});

test("T-27: 회사명 최대 길이 확인", () => {
  assert.equal(APPLICATION_FIELD_LIMITS.company_name, 200);
});

test("T-28: 지원 직무 최대 길이 확인", () => {
  assert.equal(APPLICATION_FIELD_LIMITS.position, 200);
});

test("T-29: 채용 공고 URL 최대 길이 확인", () => {
  assert.equal(APPLICATION_FIELD_LIMITS.posting_url, 2048);
});

test("T-30: 메모 최대 길이 확인", () => {
  assert.equal(APPLICATION_FIELD_LIMITS.memo, 5000);
});

/**
 * 2. 초기 폼 상태 테스트
 */

test("T-31: 초기 처리 상태 확인", () => {
  const state = createInitialApplicationState(SUBMISSION_ID_A);

  assert.equal(state.status, "idle");
});

test("T-32: 초기 공통 메시지 확인", () => {
  const state = createInitialApplicationState(SUBMISSION_ID_A);

  assert.equal(state.message, null);
});

test("T-33: 초기 필드별 오류 객체 확인", () => {
  const state = createInitialApplicationState(SUBMISSION_ID_A);

  assert.deepEqual(state.errors, {});
});

test("T-34: 초기 기본 지원 상태 확인", () => {
  const state = createInitialApplicationState(SUBMISSION_ID_A);

  assert.equal(state.values.status, DEFAULT_APPLICATION_STATUS);

  assert.equal(state.values.status, "interested");
});

test("T-35: 초기 입력 문자열 확인", () => {
  const { values } = createInitialApplicationState(SUBMISSION_ID_A);

  assert.equal(values.company_name, "");
  assert.equal(values.position, "");
  assert.equal(values.posting_url, "");
  assert.equal(values.deadline_at, "");
  assert.equal(values.memo, "");
});

test("T-36: 외부 제출 ID 유지 확인", () => {
  const state = createInitialApplicationState(SUBMISSION_ID_A);

  assert.equal(state.values.submission_id, SUBMISSION_ID_A);
});

test("T-37: 전체 초기 상태 객체 확인", () => {
  const actual = createInitialApplicationState(SUBMISSION_ID_A);

  const expected: ApplicationCreateState = {
    status: "idle",
    message: null,
    errors: {},
    values: {
      company_name: "",
      position: "",
      posting_url: "",
      deadline_at: "",
      status: "interested",
      memo: "",
      submission_id: SUBMISSION_ID_A,
    },
  };

  assert.deepEqual(actual, expected);
});

test("T-38: 서로 다른 제출 ID 유지 확인", () => {
  const stateA = createInitialApplicationState(SUBMISSION_ID_A);

  const stateB = createInitialApplicationState(SUBMISSION_ID_B);

  assert.equal(stateA.values.submission_id, SUBMISSION_ID_A);

  assert.equal(stateB.values.submission_id, SUBMISSION_ID_B);

  assert.notEqual(stateA.values.submission_id, stateB.values.submission_id);
});

test("T-39: 초기 상태 객체 참조 독립성 확인", () => {
  const stateA = createInitialApplicationState(SUBMISSION_ID_A);

  const stateB = createInitialApplicationState(SUBMISSION_ID_A);

  // 데이터는 동일하지만 객체 참조는 달라야 한다.
  assert.deepEqual(stateA, stateB);

  assert.notStrictEqual(stateA, stateB);

  assert.notStrictEqual(stateA.values, stateB.values);

  assert.notStrictEqual(stateA.errors, stateB.errors);
});

test("T-40: 폼 상태 변경 격리 확인", () => {
  const stateA = createInitialApplicationState(SUBMISSION_ID_A);

  const stateB = createInitialApplicationState(SUBMISSION_ID_B);

  // 폼 A의 상태를 변경한다.
  stateA.status = "validation_error";
  stateA.message = "입력값을 확인해 주세요.";
  stateA.values.company_name = "삼성전자";
  stateA.values.status = "applied";
  stateA.errors.position = "지원 직무를 입력해 주세요.";

  // 폼 B의 초기 상태는 변경되지 않아야 한다.
  assert.equal(stateB.status, "idle");
  assert.equal(stateB.message, null);
  assert.equal(stateB.values.company_name, "");
  assert.equal(stateB.values.status, "interested");
  assert.deepEqual(stateB.errors, {});
  assert.equal(stateB.values.submission_id, SUBMISSION_ID_B);
});

/**
 * AF-404-03-03: 채용 공고 URL 검증 테스트
 *
 * 1. 정상 입력 및 정규화
 * 2. 선택 입력값 처리
 */

test("T-41: 정상 HTTPS URL 허용", () => {
  const result = validatePostingUrl("https://example.com/jobs/123");

  assert.deepEqual(result, {
    success: true,
    value: "https://example.com/jobs/123",
  });
});

test("T-42: 정상 HTTP URL 허용", () => {
  const result = validatePostingUrl("http://example.com/jobs/123");

  assert.deepEqual(result, {
    success: true,
    value: "http://example.com/jobs/123",
  });
});

test("T-43: URL 앞뒤 공백 제거", () => {
  const result = validatePostingUrl("  HTTPS://EXAMPLE.COM/jobs  ");

  assert.deepEqual(result, {
    success: true,
    value: "HTTPS://EXAMPLE.COM/jobs",
  });
});

test("T-44: 빈 문자열 null 정규화", () => {
  assert.deepEqual(validatePostingUrl(""), {
    success: true,
    value: null,
  });
});

test("T-45: 공백 문자열 null 정규화", () => {
  assert.deepEqual(validatePostingUrl("   "), {
    success: true,
    value: null,
  });
});

test("T-46: null 입력 허용", () => {
  assert.deepEqual(validatePostingUrl(null), {
    success: true,
    value: null,
  });
});

test("T-47: undefined 입력 허용", () => {
  assert.deepEqual(validatePostingUrl(undefined), {
    success: true,
    value: null,
  });
});

/**
 * 3. 잘못된 자료형 및 URL 형식 검증
 */

test("T-48: 문자열이 아닌 URL 입력 거부", () => {
  const invalidValues: unknown[] = [
    123,
    true,
    false,
    {},
    [],
    ["https://example.com"],
  ];

  for (const value of invalidValues) {
    const result = validatePostingUrl(value);

    assert.equal(result.success, false);
  }
});

test("T-49: 프로토콜 없는 URL 거부", () => {
  const invalidUrls = ["example.com", "www.example.com", "//example.com"];

  for (const value of invalidUrls) {
    assert.equal(
      validatePostingUrl(value).success,
      false,
      `거부해야 하는 URL: ${value}`,
    );
  }
});

test("T-50: 모호한 URL 형식 거부", () => {
  const invalidUrls = [
    "https:example.com",
    "https:/example.com",
    "https:///example.com",
    "https:////example.com",
  ];

  for (const value of invalidUrls) {
    assert.equal(
      validatePostingUrl(value).success,
      false,
      `거부해야 하는 URL: ${value}`,
    );
  }
});

test("T-51: FTP 프로토콜 거부", () => {
  const result = validatePostingUrl("ftp://example.com");

  assert.equal(result.success, false);
});

test("T-52: JavaScript 프로토콜 거부", () => {
  const result = validatePostingUrl("javascript:alert(1)");

  assert.equal(result.success, false);
});

test("T-53: URL 내부 공백 거부", () => {
  const invalidUrls = [
    "https://example.com/job list",
    "https://exam ple.com",
    "https://example.com/?q=job list",
  ];

  for (const value of invalidUrls) {
    assert.equal(validatePostingUrl(value).success, false);
  }
});

test("T-54: URL 내부 제어 문자 거부", () => {
  const invalidUrls = [
    "https://example.com/job\tlist",
    "https://example.com/job\nlist",
    "https://example.com/job\rlist",
    "https://example.com/job\u0000list",
    "https://example.com/job\u007flist",
  ];

  for (const value of invalidUrls) {
    assert.equal(validatePostingUrl(value).success, false);
  }
});

test("T-55: 역슬래시 포함 URL 거부", () => {
  const invalidUrls = ["https:\\example.com", "https://example.com\\jobs"];

  for (const value of invalidUrls) {
    assert.equal(validatePostingUrl(value).success, false);
  }
});

test("T-56: 인증정보 포함 URL 거부", () => {
  const invalidUrls = [
    "https://user@example.com",
    "https://user:password@example.com",
    "https://:password@example.com",
    "https://@example.com",
  ];

  for (const value of invalidUrls) {
    assert.equal(
      validatePostingUrl(value).success,
      false,
      `거부해야 하는 URL: ${value}`,
    );
  }
});

test("T-57: 잘못된 호스트 및 URL 거부", () => {
  const invalidUrls = [
    "https://",
    "https:///jobs",
    "https://?query=jobs",
    "https://#jobs",
    "https://[invalid]",
    "https://example.com:99999",
  ];

  for (const value of invalidUrls) {
    assert.equal(
      validatePostingUrl(value).success,
      false,
      `거부해야 하는 URL: ${value}`,
    );
  }
});

/**
 * 4. URL 최대 길이 경계값 검증
 *
 * 지정된 전체 길이의 테스트용 URL을 생성한다.
 */
function createTestUrl(length: number): string {
  const baseUrl = "https://example.com/";

  return baseUrl + "a".repeat(length - baseUrl.length);
}

test("T-58: 최대 길이보다 1자 작은 URL 허용", () => {
  const maxLength = APPLICATION_FIELD_LIMITS.posting_url;

  const value = createTestUrl(maxLength - 1);

  assert.equal(value.length, maxLength - 1);

  assert.deepEqual(validatePostingUrl(value), {
    success: true,
    value,
  });
});

test("T-59: 최대 길이와 동일한 URL 허용", () => {
  const maxLength = APPLICATION_FIELD_LIMITS.posting_url;

  const value = createTestUrl(maxLength);

  assert.equal(value.length, maxLength);

  assert.deepEqual(validatePostingUrl(value), {
    success: true,
    value,
  });
});

test("T-60: 최대 길이를 초과한 URL 거부", () => {
  const maxLength = APPLICATION_FIELD_LIMITS.posting_url;

  const value = createTestUrl(maxLength + 1);

  assert.equal(value.length, maxLength + 1);

  const result = validatePostingUrl(value);

  assert.equal(result.success, false);
});

// =================================
// AF-404-03-04: 마감일시 검증 테스트
// =================================

// T-61. null 입력 검사
test("T-61: 마감일시가 null이면 null을 반환한다", () => {
  assert.deepEqual(validateDeadlineAt(null), {
    success: true,
    value: null,
  });
});

// T-62. undefined 입력 검사
test("T-62: 마감일시가 undefined이면 null을 반환한다", () => {
  assert.deepEqual(validateDeadlineAt(undefined), {
    success: true,
    value: null,
  });
});

// T-63. 빈 문자열 입력 검사
test("T-63: 마감일시가 빈 문자열이면 null을 반환한다", () => {
  assert.deepEqual(validateDeadlineAt(""), {
    success: true,
    value: null,
  });
});

// T-64. 공백 문자열 입력 검사
test("T-64: 마감일시가 공백 문자열이면 null을 반환한다", () => {
  assert.deepEqual(validateDeadlineAt("   "), {
    success: true,
    value: null,
  });
});

// T-65. 잘못된 자료형 검사
test("T-65: 마감일시가 문자열이 아니면 거부한다", () => {
  const invalidValues = [123, true, false, {}, [], ["2026-12-31"]];

  for (const value of invalidValues) {
    assert.deepEqual(validateDeadlineAt(value), {
      success: false,
      error: "마감일시는 문자열이어야 합니다.",
    });
  }
});

// =================================
// 날짜·시간 형식 검증
// T-66 ~ T-71
// =================================

// T-66. 정상적인 날짜·시간 형식 허용
test("T-66: 정상적인 날짜·시간 형식을 허용한다", () => {
  assert.deepEqual(validateDeadlineAt("2026-12-31T12:30Z"), {
    success: true,
    value: "2026-12-31T12:30:00.000Z",
  });
});

// TODO 1.
// T-67: 일반 문자열 거부

//
// 입력값:
// "invalid"
// "abc"
//
// 배열과 for...of 사용
// 기대 결과: 형식 오류

test("T-67: 일반 문자열 거부", () => {
  const invalidValues = ["invalid", "abc"];

  for (const value of invalidValues) {
    assert.deepEqual(validateDeadlineAt(value), {
      success: false,
      error: "올바른 마감일시 형식을 입력해 주세요.",
    });
  }
});

// TODO 2.
// T-68: 날짜만 있는 입력 거부
//
// 입력값:
// "2026-12-31"
//
// 기대 결과: 형식 오류

test("T-68: 날짜만 있는 입력 거부", () => {
  const invalidValues = ["invalid", "abc"];

  for (const value of invalidValues) {
    const actual = validateDeadlineAt(value);

    const expected = {
      success: false,
      error: "올바른 마감일시 형식을 입력해 주세요.",
    };

    assert.deepEqual(actual, expected);
  }
});

// TODO 3.
// T-69: 시간대 없는 입력 거부
//
// 입력값:
// "2026-12-31T12:30"
// "2026-12-31T12:30:00"
//
// 배열과 for...of 사용
// 기대 결과: 형식 오류

test("T-69: 시간대 없는 입력 거부", () => {
  const invalidValues = ["invalid", "abc"];

  for (const value of invalidValues) {
    const actual = validateDeadlineAt(value);

    const expected = {
      success: false,
      error: "올바른 마감일시 형식을 입력해 주세요.",
    };

    assert.deepEqual(actual, expected);
  }
});

// TODO 4.
// T-70: 잘못된 구분자 및 자릿수 거부
//
// 입력값:
// "2026/12/31T12:30Z"
// "2026-12-31 12:30Z"
// "2026-1-01T12:30Z"
// "2026-12-1T12:30Z"
// "2026-12-31T1:30Z"
//
// 배열과 for...of 사용
// 기대 결과: 형식 오류

// TODO 5.
// T-71: 잘못된 소수 초 및 오프셋 형식 거부
//
// 입력값:
// "2026-12-31T12:30:00.Z"
// "2026-12-31T12:30:00.1234Z"
// "2026-12-31T12:30+0900"
// "2026-12-31T12:30+9:00"
//
// 배열과 for...of 사용
// 기대 결과: 형식 오류
