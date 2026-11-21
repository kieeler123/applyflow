# ApplyFlow 개발 일지 — 경험 관리 CRUD

> 기록 기준일: 2026-11-22 · 개발 환경: Windows PowerShell, `H:\applyflow` · 기술: Next.js 16 App Router, TypeScript, Supabase, Tailwind CSS v4
>
> **Evidence policy:** 확인된 코드·화면·SQL 결과와 사용자가 보고한 테스트를 근거로 기록한다. 정확한 실행 날짜가 불명확한 작업에는 임의의 날짜를 부여하지 않는다.

## 0. Executive Summary

경험 보관함의 등록·목록·상세·수정·삭제 흐름을 구현하고 STAR 입력, 날짜 검증, 제출 ID 기반 중복 저장 방지, 계정별 조회 제한을 점검했다. 사용자 보고에 따르면 CRUD 통합 테스트를 모두 통과했다.

### Current Status

- [x] 경험 등록·목록·상세·수정·삭제: 사용자 테스트 통과
- [x] STAR 및 활동 기간 입력·표시: 사용자 테스트 통과
- [x] 동일 `submission_id` 재제출: 기존 경험으로 이동하고 DB 1행 유지
- [x] B 계정에서 A 계정 경험 상세 URL 접근: 404 확인
- [x] 삭제된 경험 상세 URL: 404 확인
- [ ] 타 계정 UPDATE/DELETE 직접 공격 테스트
- [ ] `npx tsc --noEmit` 및 `npm run build` 최종 통과 확인
- [ ] 운영 배포 및 세션 갱신 회귀 테스트

---

## 1. Project Overview

ApplyFlow: Experience Vault → application writing → application/deadline tracking → dashboard.

**Key files:** `app/app/experiences/actions.ts`, `app/app/experiences/new/page.tsx`, `app/app/experiences/[id]/page.tsx`, `app/app/experiences/[id]/edit/page.tsx`, `app/app/experiences/delete-button.tsx`.

---

## 2. Entry 01 — 01 — 데이터 모델과 RLS

### Work Performed

`public.experiences`에 사용자 소유 데이터와 STAR 필드를 구성했다. `submission_id`는 중복 요청 방지용으로 추가되었다. SELECT/INSERT/UPDATE/DELETE에 `auth.uid() = user_id` 정책을 확인했다. `relrowsecurity = true`, `relforcerowsecurity = false`였으며, 후자는 일반적인 테이블 소유자 예외 설정이다.

### Outcome / Evidence

B 계정의 실제 로그인 세션으로 A 계정 경험 상세 URL을 열었을 때 404가 표시됐다. SQL Editor의 관리자 권한 조회만으로 RLS를 검증하지 않도록 주의했다.

---

## 3. Entry 02 — 02 — 경험 등록 및 조회

### Work Performed

`/app/experiences`, `/app/experiences/new`, `/app/experiences/[id]`를 통해 목록·등록·상세를 구현했다. 제목, 기관, 역할, 시작/종료일, Situation/Task/Action/Result/Reflection을 다룬다.

### Outcome / Evidence

새 경험 저장, 목록 표시, 상세 표시 및 새로고침 후 유지 여부를 사용자가 확인했다.

---

## 4. Entry 03 — 03 — 경험 수정

### Work Performed

`/app/experiences/[id]/edit` 및 `updateExperience` Server Action을 구현했다. 서버에서 로그인 사용자를 확인하고 `.eq("id", experienceId).eq("user_id", user.id)`로 업데이트 대상을 제한했다. 제목 1~200자, ISO 날짜 실재 여부, 시작일≤종료일을 검증했다.

### Outcome / Evidence

사용자가 기존 값 불러오기, 수정 저장 및 표시 테스트가 통과했다고 보고했다.

---

## 5. Entry 04 — 04 — 중복 저장 방지

### Work Performed

기존 저장 버튼 연타로 중복 경험이 생성된 문제를 개선했다. 등록 요청에 UUID `submission_id`를 부여하고 중복 제출 시 기존 경험을 찾아 이동하도록 처리했다. 테스트를 위해 `11111111-1111-4111-8111-111111111111`로 고정했다.

### Outcome / Evidence

동일 제출 ID로 두 번째 저장 후 첫 번째 경험 상세로 이동했고 SQL 조회 결과는 1행이었다. 테스트 후 `randomUUID()` 복구를 안내했으며, 복구 완료 화면 자체는 별도로 확인하지 않았다.

---

## 6. Entry 05 — 05 — 경험 삭제와 최종 CRUD 점검

### Work Performed

`deleteExperience` Server Action에 사용자 확인, ID·소유자 조건, 실제 삭제 행 확인, 캐시 재검증, 목록 리다이렉트를 적용했다. 삭제 버튼·확인창·취소·진행 중 비활성화 UI를 추가하도록 안내했다.

### Outcome / Evidence

사용자는 삭제 확인·취소·실제 삭제 등 CRUD 테스트 통과를 보고했다. 삭제 후 SQL의 `CRUD 최종 테스트` 관련 제목 조회가 0행이었고 삭제된 상세 URL은 404였다. 이는 최종 삭제 상태의 증거이며, 삭제 후 0행만으로 과거 등록/수정 시점까지 독립 입증하지는 않는다.

---

## 7. Retrospective / Lessons Learned

- 실제 로그인된 두 계정으로 RLS를 검증한다.
- 폼의 중복 제출 방지는 버튼 비활성화와 DB 수준 멱등성을 함께 고려한다.
- 수정·삭제 Server Action은 인증과 소유자 조건을 모두 확인한다.
- SQL 결과·브라우저 결과·사용자 보고를 구분하여 기록한다.

## 8. Next Steps

- [ ] 고정 테스트 UUID가 `randomUUID()`로 복구되었는지 최종 확인
- [ ] 다른 계정의 UPDATE/DELETE 요청을 직접 거부하는지 테스트
- [ ] 삭제 확인창의 Escape·포커스 트랩·초기 포커스 개선
- [ ] 경험 검색·태그·필터 및 긴 목록 페이지네이션
- [ ] `npx tsc --noEmit`, `npm run build`, 인증 세션 회귀 테스트
- [ ] 지원 기업·공고 관리 `applications` 설계·구현
- [ ] Git 상태 검토 및 커밋, Vercel 배포 검증

## 9. Verification Commands

```powershell
cd H:\applyflow
npx tsc --noEmit
npm run build
git status
```

## 10. Reusable Journal Template

```md
## YYYY-MM-DD — Task
### Goal
### Work Completed
### Issues / Troubleshooting
### Evidence and Outcome
### Remaining Verification
### Lessons Learned
### Next Steps
```
