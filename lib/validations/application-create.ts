/**
 * AF-404-03: 신규 지원 등록 유효성 검증
 *
 * 외부 입력값의 자료형과 유효성을 검사하고,
 * 데이터베이스에 저장할 수 있는 형태로 정규화한다.
 */

import { APPLICATION_FIELD_LIMITS } from "@/lib/constants/applications";

/**
 * AF-404-03-02: 개별 입력 필드 검증 결과
 *
 * 성공 시 정규화된 값을 반환하고,
 * 실패 시 오류 메시지를 반환한다.
 */
type FieldValidationResult<T> =
  | {
      success: true;
      value: T;
    }
  | {
      success: false;
      error: string;
    };

/**
 * 필수 문자열 입력 필드
 */
type RequiredTextField = "company_name" | "position";

/**
 * 필수 문자열 입력 필드의 한글 명칭
 */
const REQUIRED_TEXT_FIELD_LABELS: Record<RequiredTextField, string> = {
  company_name: "회사명",
  position: "지원 직무",
};

/**
 * AF-404-03-02: 필수 문자열 검증
 *
 * 문자열 자료형, 필수 입력 여부 및 최대 길이를 검사한다.
 * 검증 성공 시 앞뒤 공백이 제거된 문자열을 반환한다.
 *
 * @param value - 검증 전 외부 입력값
 * @param field - 검증 대상 필드
 * @returns 개별 필드 검증 결과
 */
export function validateRequiredText(
  value: unknown,
  field: RequiredTextField,
): FieldValidationResult<string> {
  const label = REQUIRED_TEXT_FIELD_LABELS[field];
  const maxLength = APPLICATION_FIELD_LIMITS[field];

  // 1. 문자열 자료형 검사
  if (typeof value !== "string") {
    return {
      success: false,
      error: `${label}은(는) 문자열이어야 합니다.`,
    };
  }

  // 2. 앞뒤 공백 제거
  const normalized = value.trim();

  // 3. 필수 입력값 검사
  if (normalized.length === 0) {
    return {
      success: false,
      error: `${label}을(를) 입력해 주세요.`,
    };
  }

  // 4. 최대 길이 검사
  if (normalized.length > maxLength) {
    return {
      success: false,
      error: `${label}은(는) ${maxLength}자 이하로 입력해 주세요.`,
    };
  }

  // 5. 정규화된 문자열 반환
  return {
    success: true,
    value: normalized,
  };
}

/**
 * AF-404-03-03: 채용 공고 URL 검증
 *
 * 선택 입력값이 비어 있으면 null을 반환한다.
 * HTTP 및 HTTPS 절대 URL만 허용하며,
 * 잘못된 자료형과 위험하거나 모호한 URL 형식을 거부한다.
 *
 * @param value - 검증 전 외부 입력값
 * @returns 채용 공고 URL 검증 결과
 */
export function validatePostingUrl(
  value: unknown,
): FieldValidationResult<string | null> {
  const maxLength = APPLICATION_FIELD_LIMITS.posting_url;

  // 1. 선택 입력값 검사
  if (value === null || value === undefined) {
    return {
      success: true,
      value: null,
    };
  }

  // 2. 문자열 자료형 검사
  if (typeof value !== "string") {
    return {
      success: false,
      error: "채용 공고 URL은 문자열이어야 합니다.",
    };
  }

  // 3. 앞뒤 공백 제거
  const normalized = value.trim();

  if (normalized.length === 0) {
    return {
      success: true,
      value: null,
    };
  }

  // 4. 최대 길이 검사
  if (normalized.length > maxLength) {
    return {
      success: false,
      error: `채용 공고 URL은 ${maxLength}자 이하로 입력해 주세요.`,
    };
  }

  // 5. 내부 공백 및 제어 문자 검사
  if (/[\s\u0000-\u001f\u007f]/u.test(normalized)) {
    return {
      success: false,
      error: "채용 공고 URL에 공백이나 제어 문자를 포함할 수 없습니다.",
    };
  }

  // 6. 모호한 역슬래시 URL 거부
  if (normalized.includes("\\")) {
    return {
      success: false,
      error: "올바른 채용 공고 URL을 입력해 주세요.",
    };
  }

  // 7. HTTP 또는 HTTPS 절대 URL 형식 검사
  if (!/^https?:\/\/[^/?#]+/i.test(normalized)) {
    return {
      success: false,
      error: "http:// 또는 https://로 시작하는 URL을 입력해 주세요.",
    };
  }

  // 8. URL 파싱 및 상세 검증
  try {
    const url = new URL(normalized);

    if (url.protocol !== "http:" && url.protocol !== "https:") {
      return {
        success: false,
        error: "HTTP 또는 HTTPS URL만 입력할 수 있습니다.",
      };
    }

    if (!url.hostname) {
      return {
        success: false,
        error: "올바른 채용 공고 URL을 입력해 주세요.",
      };
    }

    const authority = normalized
      .replace(/^https?:\/\//i, "")
      .split(/[/?#]/, 1)[0];

    if (url.username || url.password || authority.includes("@")) {
      return {
        success: false,
        error: "인증정보가 포함된 URL은 사용할 수 없습니다.",
      };
    }

    // 9. 정규화된 원본 URL 반환
    return {
      success: true,
      value: normalized,
    };
  } catch {
    return {
      success: false,
      error: "올바른 채용 공고 URL을 입력해 주세요.",
    };
  }
}
