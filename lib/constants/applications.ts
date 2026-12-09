/**
 * ApplyFlow
 * AF-402-03: 지원 관리 공통 상수 정의
 */

import type { ApplicationStatus } from "@/types/application";

/**
 * 지원 상태 목록 및 표시 순서
 */
export const APPLICATION_STATUSES = [
  "interested",
  "preparing",
  "applied",
  "interview",
  "accepted",
  "rejected",
  "withdrawn",
] as const satisfies readonly ApplicationStatus[];

/**
 * 신규 지원 등록 기본 상태
 */
export const DEFAULT_APPLICATION_STATUS: ApplicationStatus = "interested";

/**
 * 지원 상태 한글 명칭
 */
export const APPLICATION_STATUS_LABELS: Record<ApplicationStatus, string> = {
  interested: "관심",
  preparing: "지원 준비 중",
  applied: "지원 완료",
  interview: "면접 진행 중",
  accepted: "합격",
  rejected: "불합격",
  withdrawn: "지원 철회",
};

/**
 * 지원 상태별 Tailwind CSS 스타일
 */
export const APPLICATION_STATUS_STYLES: Record<ApplicationStatus, string> = {
  interested: "bg-slate-100 text-slate-700",
  preparing: "bg-amber-100 text-amber-800",
  applied: "bg-blue-100 text-blue-700",
  interview: "bg-purple-100 text-purple-700",
  accepted: "bg-green-100 text-green-800",
  rejected: "bg-red-100 text-red-800",
  withdrawn: "bg-gray-100 text-gray-600",
};

/**
 * 지원 상태별 설명
 */
export const APPLICATION_STATUS_DESCRIPTIONS: Record<
  ApplicationStatus,
  string
> = {
  interested: "관심 있는 채용 공고",
  preparing: "이력서 및 자기소개서 작성 중",
  applied: "기업에 지원서 제출 완료",
  interview: "면접 준비 및 진행 중",
  accepted: "채용 전형 합격",
  rejected: "채용 전형 불합격",
  withdrawn: "지원 취소 또는 중단",
};

/**
 * 지원 상태 선택 옵션
 */
export const APPLICATION_STATUS_OPTIONS = APPLICATION_STATUSES.map(
  (status) => ({
    value: status,
    label: APPLICATION_STATUS_LABELS[status],
  }),
);

/**
 * 진행 중인 지원 상태
 */
export const ACTIVE_APPLICATION_STATUSES = [
  "interested",
  "preparing",
  "applied",
  "interview",
] as const satisfies readonly ApplicationStatus[];

/**
 * 종료된 지원 상태
 */
export const CLOSED_APPLICATION_STATUSES = [
  "accepted",
  "rejected",
  "withdrawn",
] as const satisfies readonly ApplicationStatus[];

/**
 * AF-404-02-02: 지원 등록 및 수정 입력값 최대 길이
 *
 * 등록 폼, 서버 검증 함수, 단위 테스트에서
 * 동일한 입력값 제한 기준을 사용한다.
 */
export const APPLICATION_FIELD_LIMITS = {
  company_name: 200,
  position: 200,
  posting_url: 2048,
  memo: 5000,
} as const;
