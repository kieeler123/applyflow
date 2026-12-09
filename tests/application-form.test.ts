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
