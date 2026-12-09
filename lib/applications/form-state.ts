/**
 * AF-404-02-06: 신규 지원 등록 초기 폼 상태
 *
 * 등록 폼의 기본 입력값과 처리 상태를 생성한다.
 * 각 등록 폼은 외부에서 전달받은 제출 ID를 사용한다.
 */

import type { ApplicationCreateState } from "@/types/application";

import { DEFAULT_APPLICATION_STATUS } from "@/lib/constants/applications";

/**
 * 신규 지원 등록 폼의 초기 상태를 생성한다.
 *
 * @param submissionId - 신규 등록 폼의 제출 ID
 * @returns 신규 지원 등록 폼의 초기 상태
 */
export function createInitialApplicationState(
  submissionId: string,
): ApplicationCreateState {
  return {
    status: "idle",
    message: null,
    errors: {},
    values: {
      company_name: "",
      position: "",
      posting_url: "",
      deadline_at: "",
      status: DEFAULT_APPLICATION_STATUS,
      memo: "",
      submission_id: submissionId,
    },
  };
}
