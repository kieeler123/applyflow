/**
 * ApplyFlow
 * AF-402-05: 지원 관리 공통 상수 및 검증 함수 테스트
 */

import { test } from "node:test";
import assert from "node:assert/strict";

import {
  APPLICATION_STATUSES,
  DEFAULT_APPLICATION_STATUS,
  APPLICATION_STATUS_LABELS,
  APPLICATION_STATUS_STYLES,
  APPLICATION_STATUS_DESCRIPTIONS,
  APPLICATION_STATUS_OPTIONS,
  ACTIVE_APPLICATION_STATUSES,
  CLOSED_APPLICATION_STATUSES,
} from "@/lib/constants/applications";

import {
  isApplicationStatus,
  validateApplicationStatus,
  normalizeApplicationStatus,
  isActiveApplicationStatus,
  isClosedApplicationStatus,
} from "@/lib/validations/applications";

const expectedStatuses = [
  "interested",
  "preparing",
  "applied",
  "interview",
  "accepted",
  "rejected",
  "withdrawn",
] as const;

// ========================================
// 1. 공통 상수 테스트
// ========================================

test("T-01: 지원 상태 7종 확인", () => {
  assert.deepEqual(APPLICATION_STATUSES, expectedStatuses);
});

test("T-02: 기본 지원 상태 확인", () => {
  assert.equal(DEFAULT_APPLICATION_STATUS, "interested");
});

test("T-03: 상태별 한글 명칭 확인", () => {
  assert.equal(APPLICATION_STATUS_LABELS.applied, "지원 완료");

  for (const status of expectedStatuses) {
    assert.ok(APPLICATION_STATUS_LABELS[status]);
  }
});

test("T-04: 상태별 스타일 확인", () => {
  for (const status of expectedStatuses) {
    assert.ok(APPLICATION_STATUS_STYLES[status]);
  }
});

test("T-05: 상태별 설명 확인", () => {
  for (const status of expectedStatuses) {
    assert.ok(APPLICATION_STATUS_DESCRIPTIONS[status]);
  }
});

test("T-06: 상태 선택 옵션 확인", () => {
  assert.equal(APPLICATION_STATUS_OPTIONS.length, 7);

  assert.deepEqual(
    APPLICATION_STATUS_OPTIONS,
    expectedStatuses.map((status) => ({
      value: status,
      label: APPLICATION_STATUS_LABELS[status],
    })),
  );
});

// ========================================
// 2. isApplicationStatus 테스트
// ========================================

test("T-07: 정상 지원 상태 7종 허용", () => {
  for (const status of expectedStatuses) {
    assert.equal(isApplicationStatus(status), true);
  }
});

test("T-08: 존재하지 않는 상태 거부", () => {
  assert.equal(isApplicationStatus("finished"), false);
});

test("T-09: 대문자 상태값 거부", () => {
  assert.equal(isApplicationStatus("APPLIED"), false);
});

test("T-10: 숫자 입력 거부", () => {
  assert.equal(isApplicationStatus(123), false);
});

test("T-11: null 및 undefined 거부", () => {
  assert.equal(isApplicationStatus(null), false);

  assert.equal(isApplicationStatus(undefined), false);
});

test("T-12: 빈 문자열 및 공백 거부", () => {
  assert.equal(isApplicationStatus(""), false);

  assert.equal(isApplicationStatus(" "), false);
});

test("T-13: 객체 및 배열 입력 거부", () => {
  assert.equal(isApplicationStatus({ status: "applied" }), false);

  assert.equal(isApplicationStatus(["applied"]), false);
});

// ========================================
// 3. validateApplicationStatus 테스트
// ========================================

test("T-14: 정상 상태값 반환", () => {
  for (const status of expectedStatuses) {
    assert.equal(validateApplicationStatus(status), status);
  }
});

test("T-15: 잘못된 상태값 오류 처리", () => {
  assert.throws(
    () => validateApplicationStatus("finished"),
    /올바른 지원 상태를 선택해 주세요/,
  );
});

test("T-16: 빈 상태값 오류 처리", () => {
  assert.throws(
    () => validateApplicationStatus(""),
    /올바른 지원 상태를 선택해 주세요/,
  );
});

// ========================================
// 4. normalizeApplicationStatus 테스트
// ========================================

test("T-17: 정상 상태값 유지", () => {
  for (const status of expectedStatuses) {
    assert.equal(normalizeApplicationStatus(status), status);
  }
});

test("T-18: 빈 문자열 기본값 처리", () => {
  assert.equal(normalizeApplicationStatus(""), "interested");
});

test("T-19: null 기본값 처리", () => {
  assert.equal(normalizeApplicationStatus(null), "interested");
});

test("T-20: undefined 기본값 처리", () => {
  assert.equal(normalizeApplicationStatus(undefined), "interested");
});

test("T-21: 잘못된 상태값 기본값 처리 금지", () => {
  assert.throws(
    () => normalizeApplicationStatus("finished"),
    /올바른 지원 상태를 선택해 주세요/,
  );
});

// ========================================
// 5. 진행 중 및 종료 상태 테스트
// ========================================

test("T-22: 진행 중인 상태 4종 확인", () => {
  assert.deepEqual(ACTIVE_APPLICATION_STATUSES, [
    "interested",
    "preparing",
    "applied",
    "interview",
  ]);

  for (const status of ACTIVE_APPLICATION_STATUSES) {
    assert.equal(isActiveApplicationStatus(status), true);

    assert.equal(isClosedApplicationStatus(status), false);
  }
});

test("T-23: 종료된 상태 3종 확인", () => {
  assert.deepEqual(CLOSED_APPLICATION_STATUSES, [
    "accepted",
    "rejected",
    "withdrawn",
  ]);

  for (const status of CLOSED_APPLICATION_STATUSES) {
    assert.equal(isClosedApplicationStatus(status), true);

    assert.equal(isActiveApplicationStatus(status), false);
  }
});

test("T-24: 잘못된 상태 분류 거부", () => {
  const invalidValues = [
    "finished",
    "APPLIED",
    "",
    null,
    undefined,
    123,
    {},
    [],
  ];

  for (const value of invalidValues) {
    assert.equal(isActiveApplicationStatus(value), false);

    assert.equal(isClosedApplicationStatus(value), false);
  }
});

test("T-25: 진행 및 종료 상태 중복·누락 검증", () => {
  const combined = [
    ...ACTIVE_APPLICATION_STATUSES,
    ...CLOSED_APPLICATION_STATUSES,
  ];

  assert.equal(combined.length, 7);
  assert.equal(new Set(combined).size, 7);

  assert.deepEqual([...combined].sort(), [...expectedStatuses].sort());
});
