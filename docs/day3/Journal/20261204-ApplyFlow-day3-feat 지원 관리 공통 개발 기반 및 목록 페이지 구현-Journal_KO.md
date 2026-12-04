# ApplyFlow 개발 일지 --- AF-402 / AF-403

## 1. 기본 정보

-   기록일: 2026-12-04
-   환경: Windows, VS Code, PowerShell
-   기술: Next.js 16.4.6, TypeScript, Supabase, Tailwind CSS v4
-   브랜치: main
-   상태: COMPLETED

## 2. AF-402 --- 공통 개발 기반

-   `types/application.ts`: ApplicationStatus, Application, ApplicationInsert, ApplicationUpdate, ApplicationFormValues 정의.
-   `lib/constants/applications.ts`: 상태 7종, 기본값 interested, 한글 명칭, 설명, 스타일, 선택 옵션, 진행 4종 및 종료 3종 분류.
-   `lib/validations/applications.ts`: isApplicationStatus, validateApplicationStatus, normalizeApplicationStatus, isActiveApplicationStatus, isClosedApplicationStatus.
-   `tests/applications.test.ts`: tsx 기반 단위 테스트 25개.

## 3. AF-403 --- 지원 관리 목록

`app/app/applications/page.tsx` (`/app/applications`): 인증, Supabase 사용자별 조회, 전체·진행 건수, 상태 배지, 기업명·직무·마감일·등록일, 마감일 미정, 최신순 정렬, 빈 목록, 대시보드 복귀 및 등록 준비 중 표시.

  기업         직무                상태
  ------------ ------------------- --------------
  삼성전자     프론트엔드 개발자   관심
  네이버       백엔드 개발자       지원 준비 중
  카카오       서비스 개발자       지원 완료
  LG CNS       클라우드 엔지니어   면접 진행 중
  현대자동차   소프트웨어 개발자   합격
  쿠팡         웹 개발자           불합격
  토스         프론트엔드 개발자   지원 철회

## 4. 데이터 무결성 및 보안

-   중복 테스트 데이터 1건 삭제. 전체 7건, 진행 4건, 종료 3건, 마감일 미정 2건, 고유 submission_id 7건, 중복 0건.
-   동일 submission_id 중복 삽입 시도 7건 모두 차단.
-   RLS 및 applications_select_own 확인. A 본인 데이터 7건 조회, B의 A 데이터 접근 차단 및 빈 목록 확인.
-   비로그인 접근 차단, 로그인 리다이렉트, anon SELECT 거부(42501), 재로그인 정상 조회.

## 5. 최종 통합 검증

  ID                Verification            Result
  ----------------- ----------------------- --------
  AF-403-09-09-01   TypeScript              PASS
  AF-403-09-09-02   ESLint                  PASS
  AF-403-09-09-03   Unit Tests              PASS
  AF-403-09-09-04   Production Build        PASS
  AF-403-09-09-05   Git file list review    PASS
  AF-403-09-09-06   Completion assessment   PASS

``` text
TypeScript Exit Code: 0
ESLint Exit Code: 0; errors: 0; warnings: 0
Tests: 25; pass: 25; fail: 0; cancelled: 0; skipped: 0; todo: 0
Duration: 503.7496ms; Exit Code: 0
Next.js 16.4.6 (Turbopack)
Build: 23.62s; compilation: 10.2s; TypeScript: 3.0s
Page data: 1.637s; static generation: 1.543s; optimization: 0.344s
Generation progress: 14/14
Routes: 14 (static 6, dynamic 8); Proxy separate
/app/applications: dynamic
Build Exit Code: 0
```

  Test category              Total   Passed
  ------------------------ ------- --------
  지원 상태 및 상수              6        6
  상태값 유효성 검사             7        7
  상태 검증 및 오류 처리         3        3
  상태값 정규화                  5        5
  진행 및 종료 상태 분류         4        4

## 6. Git 변경 및 문제 처리

``` text
?? app/app/applications/page.tsx
?? lib/constants/applications.ts
?? lib/validations/applications.ts
?? tests/applications.test.ts
?? types/application.ts
 M package.json
 M package-lock.json
```

기존 추적 파일 520줄 추가(519+1), 신규 파일은 통계 제외. 두 Diff Check 종료 코드 0. 스테이징 파일 없음. `.env.local`, `.next/`, `node_modules/` 제외 및 검사 대상 환경 변수 파일 미추적 확인. LF→CRLF 경고는 빌드 실패 원인이 아니므로 설정 유지. 42501은 의도된 접근 차단으로 권한 추가하지 않음.

## 7. 잔여 작업

신규 파일 내용 및 스테이징 diff, 의존성 변경 확인, Git Commit/Push, 프로덕션 서버 실행, Vercel 배포, Supabase 사용량 한도, 등록·수정·삭제 RLS 및 실제 UI 연속 클릭·동시 요청 검증. 테스트 데이터 7건 유지.

## 8. 완료 판정

AF-402 및 AF-403 완료. 통합 검증 6/6, 단위 테스트 25/25. 제안된 지원 관리 작업 3/10(30%). 배포 완료를 의미하지 않는다.

## 9. 다음 작업 --- AF-404

등록 페이지, 필수값 및 URL 검증, 마감일 처리, 인증 기반 저장, 버튼 중복 클릭 방지, submission_id 재사용 및 UNIQUE 제약 연동, 등록 통합 테스트.

> 공유된 로그와 개발 기록 기준으로 정리했으며 로컬 소스 전체는 직접 검토하지 않았다. 이전 일지의 경로 집계를 실제 로그에 맞춰 14개(정적 6, 동적 8)로 정정하였다.
