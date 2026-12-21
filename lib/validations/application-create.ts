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

/**
 * 윤년 여부를 확인한다.
 */
function isLeapYear(year: number): boolean {
  // 400의 배수이면 true
  if (year % 400 === 0) {
    return true;
  } else {
    // 100의 배수이면 false
    if (year % 100 === 0) {
      return false;
    } else {
      // 4의 배수이면 true
      if (year % 4 === 0) {
        return true;
      }
    }
  }

  // 나머지는 false
  return false;
}

/**
 * 리팩토링 버전 — Early Return
 * 윤년 여부를 확인한다.
 */
// function isLeapYear(year: number): boolean {
//   if (year % 400 === 0) {
//     return true;
//   }

//   if (year % 100 === 0) {
//     return false;
//   }

//   if (year % 4 === 0) {
//     return true;
//   }

//   return false;
// }

/**
 * 해당 연도와 월의 최대 일수를 반환한다.
 *
 * 잘못된 월은 0을 반환한다.
 */

// TODO 1:
// month가 정수가 아니거나
// 1~12 범위를 벗어나면 0 반환

// TODO 2:
// 2월이면 isLeapYear(year)를 호출
// 윤년이면 29, 평년이면 28 반환

// TODO 3:
// 4월, 6월, 9월, 11월이면 30 반환

// TODO 4:
// 나머지는 31 반환

/**
 * 해당 연도와 월의 최대 일수를 반환한다.
 *
 * 잘못된 월은 0을 반환한다.
 */
/**
 * 해당 연도와 월의 최대 일수를 반환한다.
 *
 * 잘못된 월은 0을 반환한다.
 */
function getDaysInMonth(year: number, month: number): number {
  // 1. 잘못된 월 검사
  if (!Number.isInteger(month) || month < 1 || month > 12) {
    return 0;
  }

  // 2. 2월 검사
  if (month === 2) {
    return isLeapYear(year) ? 29 : 28;
  }

  // 3. 30일인 월 검사
  if ([4, 6, 9, 11].includes(month)) {
    return 30;
  }

  // 4. 나머지 월 처리
  return 31;
}

/**
 * 마감일시를 검증하고 UTC ISO 문자열로 정규화한다.
 *
 * 선택 입력값이므로 빈 값은 null로 처리한다.
 */
/**
 * 마감일시를 검증하고 UTC ISO 문자열로 정규화한다.
 *
 * 선택 입력값이므로 빈 값은 null로 처리한다.
 */

export function validateDeadlineAt(
  value: unknown,
): FieldValidationResult<string | null> {
  // STEP 01. 선택 입력값 검사
  if (value === null || value === undefined) {
    return {
      success: true,
      value: null,
    };
  }

  // STEP 02. 문자열 자료형 검사
  if (typeof value !== "string") {
    return {
      success: false,
      error: "마감일시는 문자열이어야 합니다.",
    };
  }

  // STEP 03. 문자열 정규화
  const normalized = value.trim();

  if (normalized === "") {
    return {
      success: true,
      value: null,
    };
  }

  // STEP 04. 날짜·시간 형식 검사
  const match = pattern.exec(normalized);

  if (match === null) {
    return {
      success: false,
      error: "올바른 마감일시 형식을 입력해 주세요.",
    };
  }

  // 날짜 및 시간 요소 추출
  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  const hours = Number(match[4]);
  const minutes = Number(match[5]);
  const seconds = Number(match[6] ?? "0");

  // STEP 05. 연·월·일 범위 검증
  if (year < 1 || year > 9999) {
    return {
      success: false,
      error: "올바른 연도를 입력해 주세요.",
    };
  }

  if (month < 1 || month > 12) {
    return {
      success: false,
      error: "올바른 월을 입력해 주세요.",
    };
  }

  const maxDay = getDaysInMonth(year, month);

  if (day < 1 || day > maxDay) {
    return {
      success: false,
      error: "존재하지 않는 날짜입니다.",
    };
  }

  // STEP 06-A. 시·분·초 범위 검증
  if (hours < 0 || hours > 23) {
    return {
      success: false,
      error: "올바른 시간을 입력해 주세요.",
    };
  }

  if (minutes < 0 || minutes > 59) {
    return {
      success: false,
      error: "올바른 분을 입력해 주세요.",
    };
  }

  if (seconds < 0 || seconds > 59) {
    return {
      success: false,
      error: "올바른 초를 입력해 주세요.",
    };
  }

  // 기존 코드 — 수정하지 않음
  if (seconds < 0 || seconds > 59) {
    return {
      success: false,
      error: "올바른 초를 입력해 주세요.",
    };
  }

  // =================================
  // STEP 06-B. 시간대 오프셋 검증
  // 여기부터 직접 작성
  // =================================

  // STEP 06-B. 시간대 오프셋 검증

  const timezone = match[8];

  // Z는 UTC이므로 오프셋 검사 생략
  if (timezone !== "Z") {
    // 시간 및 분 추출
    const offsetHours = Number(timezone.slice(1, 3));
    const offsetMinutes = Number(timezone.slice(4, 6));

    // 오프셋 시간 범위 검사
    if (offsetHours < 0 || offsetHours > 14) {
      return {
        success: false,
        error: "올바른 시간대 오프셋을 입력해 주세요.",
      };
    }

    // 오프셋 분 범위 검사
    if (offsetMinutes < 0 || offsetMinutes > 59) {
      return {
        success: false,
        error: "올바른 시간대 오프셋을 입력해 주세요.",
      };
    }

    // 최대 오프셋 ±14:00 검사
    if (offsetHours === 14 && offsetMinutes !== 0) {
      return {
        success: false,
        error: "올바른 시간대 오프셋을 입력해 주세요.",
      };
    }
  }

  // STEP 07. UTC ISO 문자열 정규화

  // 1. Date 객체 생성
  const date = new Date(normalized);

  // 2. 유효하지 않은 Date 객체 검사
  if (Number.isNaN(date.getTime())) {
    return {
      success: false,
      error: "올바른 마감일시를 입력해 주세요.",
    };
  }

  // 3. UTC 기준 연도 추출
  const utcYear = date.getUTCFullYear();

  // 4. UTC 변환 후 연도 범위 검사
  if (utcYear < 1 || utcYear > 9999) {
    return {
      success: false,
      error: "UTC 변환 후 연도가 허용 범위를 벗어났습니다.",
    };
  }

  // 5. UTC ISO 문자열 변환
  const isoString = date.toISOString();

  // 6. 최종 검증 결과 반환
  return {
    success: true,
    value: isoString,
  };
}

// STEP 04. 날짜·시간 형식 검사

const pattern =
  /^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2})(?::(\d{2})(?:\.(\d{1,3}))?)?(Z|[+-]\d{2}:\d{2})$/;
