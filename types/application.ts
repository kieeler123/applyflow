/**
 * ApplyFlow
 * AF-402-02: 지원 관리 타입 정의
 *
 * Database: public.applications
 */

/**
 * 지원 상태
 * DB의 applications_status_check 제약 조건과 일치해야 한다.
 */
export type ApplicationStatus =
  | "interested"
  | "preparing"
  | "applied"
  | "interview"
  | "accepted"
  | "rejected"
  | "withdrawn";

/**
 * 지원 관리 데이터베이스 조회 타입
 */
export interface Application {
  id: string;
  user_id: string;
  company_name: string;
  position: string;
  posting_url: string | null;
  deadline_at: string | null;
  status: ApplicationStatus;
  memo: string | null;
  created_at: string;
  updated_at: string;
  submission_id: string;
}

/**
 * 신규 지원 등록 타입
 */
export interface ApplicationInsert {
  company_name: string;
  position: string;
  posting_url?: string | null;
  deadline_at?: string | null;
  status?: ApplicationStatus;
  memo?: string | null;
  submission_id: string;
}

/**
 * 기존 지원 수정 타입
 */
export interface ApplicationUpdate {
  company_name?: string;
  position?: string;
  posting_url?: string | null;
  deadline_at?: string | null;
  status?: ApplicationStatus;
  memo?: string | null;
}

/**
 * 지원 등록 및 수정 폼 입력 타입
 */
export interface ApplicationFormValues {
  company_name: string;
  position: string;
  posting_url: string;
  deadline_at: string;
  status: ApplicationStatus;
  memo: string;
}

/**
 * AF-404-02-03: 신규 지원 등록 폼 데이터 타입
 *
 * 기존 등록 및 수정 공통 폼 타입을 확장하고,
 * 중복 제출 방지를 위한 제출 ID를 포함한다.
 */
export interface ApplicationCreateFormValues extends ApplicationFormValues {
  submission_id: string;
}

/**
 * AF-404-02-03: 신규 지원 등록 검증 전 입력 타입
 *
 * 외부에서 전달된 입력값은 신뢰하지 않으며,
 * 서버 유효성 검증을 거친 후 저장 데이터로 변환한다.
 */
export interface ApplicationCreateRawInput {
  company_name: unknown;
  position: unknown;
  posting_url: unknown;
  deadline_at: unknown;
  status: unknown;
  memo: unknown;
  submission_id: unknown;
}

/**
 * AF-404-02-04: 신규 지원 등록 입력 필드 이름
 *
 * 검증 전 입력 타입의 속성 이름을 재사용하여
 * 오류 메시지의 대상 필드를 제한한다.
 */
export type ApplicationCreateField = keyof ApplicationCreateRawInput;

/**
 * AF-404-02-04: 신규 지원 등록 필드별 오류 타입
 *
 * 유효성 검증에 실패한 필드에만
 * 오류 메시지를 저장한다.
 */
export type ApplicationFormErrors = Partial<
  Record<ApplicationCreateField, string>
>;

/**
 * AF-404-02-05: 신규 지원 등록 폼 입력값 복원 타입
 *
 * 검증 실패 후 사용자가 입력한 문자열을 유지한다.
 * 지원 상태는 검증 전 문자열을 허용한다.
 */
export type ApplicationCreateFormInput = Omit<
  ApplicationCreateFormValues,
  "status"
> & {
  status: string;
};

/**
 * AF-404-02-05: 신규 지원 등록 처리 상태
 *
 * 최초 화면, 입력값 검증 실패,
 * 서버 처리 실패 상태를 구분한다.
 */
export type ApplicationCreateStateStatus =
  | "idle"
  | "validation_error"
  | "server_error";

/**
 * AF-404-02-05: 신규 지원 등록 Server Action 반환 상태
 *
 * 처리 상태, 공통 메시지, 필드별 오류,
 * 입력값 복원 데이터를 관리한다.
 */
export interface ApplicationCreateState {
  status: ApplicationCreateStateStatus;
  message: string | null;
  errors: ApplicationFormErrors;
  values: ApplicationCreateFormInput;
}

/**
 * AF-404-03-01: 신규 지원 등록 유효성 검증 결과
 *
 * 검증 성공 시 데이터베이스 등록용 데이터를 반환하고,
 * 검증 실패 시 필드별 오류 정보를 반환한다.
 */
export type ApplicationCreateValidationResult =
  | {
      success: true;
      data: ApplicationInsert;
    }
  | {
      success: false;
      errors: ApplicationFormErrors;
    };
