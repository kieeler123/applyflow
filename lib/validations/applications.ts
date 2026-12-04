/**
 * ApplyFlow
 * AF-402-04: 지원 관리 유효성 검증 함수
 */

import type { ApplicationStatus } from "@/types/application";

import {
  APPLICATION_STATUSES,
  DEFAULT_APPLICATION_STATUS,
  ACTIVE_APPLICATION_STATUSES,
  CLOSED_APPLICATION_STATUSES,
} from "@/lib/constants/applications";

/**
 * 지원 상태값이 유효한지 확인한다.
 */
export function isApplicationStatus(
  value: unknown,
): value is ApplicationStatus {
  return (
    typeof value === "string" &&
    APPLICATION_STATUSES.some((status) => status === value)
  );
}

/**
 * 지원 상태값을 검증한다.
 * 유효하지 않은 값은 오류로 처리한다.
 */
export function validateApplicationStatus(value: unknown): ApplicationStatus {
  if (!isApplicationStatus(value)) {
    throw new Error("올바른 지원 상태를 선택해 주세요.");
  }

  return value;
}

/**
 * 지원 상태값이 없으면 기본값을 반환한다.
 * 잘못된 상태값은 오류로 처리한다.
 */
export function normalizeApplicationStatus(value: unknown): ApplicationStatus {
  if (value === null || value === undefined || value === "") {
    return DEFAULT_APPLICATION_STATUS;
  }

  return validateApplicationStatus(value);
}

/**
 * 진행 중인 지원 상태인지 확인한다.
 */
export function isActiveApplicationStatus(value: unknown): boolean {
  return (
    isApplicationStatus(value) &&
    ACTIVE_APPLICATION_STATUSES.some((status) => status === value)
  );
}

/**
 * 종료된 지원 상태인지 확인한다.
 */
export function isClosedApplicationStatus(value: unknown): boolean {
  return (
    isApplicationStatus(value) &&
    CLOSED_APPLICATION_STATUSES.some((status) => status === value)
  );
}
