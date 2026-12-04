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
