# ApplyFlow 상세 개발 작업계획 — 경험 보관함 진행 현황

> 기록 기준일: 2026-11-22 · 개발 환경: Windows PowerShell, `H:\applyflow` · 기술: Next.js 16 App Router, TypeScript, Supabase, Tailwind CSS v4
>
> **Evidence policy:** 확인된 코드·화면·SQL 결과와 사용자가 보고한 테스트를 근거로 기록한다. 정확한 실행 날짜가 불명확한 작업에는 임의의 날짜를 부여하지 않는다.

## 0. How to Use This Plan

기존 계획의 Phase 1(데이터 모델·보안)과 Phase 2(경험 보관함)를 최신 검증 결과로 갱신한 작업계획이다. `[x]`는 확인된 완료, `[ ]`는 미완료 또는 미검증이다.

**Priorities:** P0 = MVP required; P1 = quality improvement; P2 = later enhancement.

**Build order:** Foundation → database/RLS → Experience Vault → applications → deadlines → dashboard → testing → deployment.

---

## 1. Current Progress

- [x] 경험 등록·목록·상세·수정·삭제: 사용자 테스트 통과
- [x] STAR 및 활동 기간 입력·표시: 사용자 테스트 통과
- [x] 동일 `submission_id` 재제출: 기존 경험으로 이동하고 DB 1행 유지
- [x] B 계정에서 A 계정 경험 상세 URL 접근: 404 확인
- [x] 삭제된 경험 상세 URL: 404 확인
- [ ] 타 계정 UPDATE/DELETE 직접 공격 테스트
- [ ] `npx tsc --noEmit` 및 `npm run build` 최종 통과 확인
- [ ] 운영 배포 및 세션 갱신 회귀 테스트

---

## 2. Phase 0 — 개발 환경 및 인증 안정화

- [x] 로그인 및 비밀번호 변경 후 로그인 흐름 테스트
- [x] Tailwind v4/PostCSS 설정 문제 해결 보고
- [ ] Next.js `Date.now()` 프리렌더 오류 재발 여부 및 프로덕션 빌드 확인
- [ ] Supabase SSR 쿠키·`proxy.ts` 갱신·콜백 `next` 검증

---

## 3. Phase 1 — 데이터 모델 및 보안

- [x] `experiences` 테이블과 STAR 필드
- [x] `experiences` RLS 활성화 및 CRUD 정책 확인
- [x] 다른 계정의 상세 조회 404 테스트
- [x] `submission_id` 기반 중복 저장 방지 테스트
- [ ] 다른 계정 수정·삭제 직접 차단 테스트
- [ ] 외래 키·인덱스·마이그레이션 정리

---

## 4. Phase 2 — 경험 보관함

- [x] 경험 목록·등록·상세 페이지
- [x] 경험 수정 페이지 및 Server Action
- [x] 경험 삭제 확인창과 Server Action: 사용자 테스트 통과
- [x] 제목·기관·역할·기간·STAR 입력
- [x] 제목 및 날짜 유효성 검사
- [x] CRUD 통합 테스트: 사용자 보고 통과
- [ ] 검색·태그·필터·페이지네이션
- [ ] 삭제 확인창 키보드 접근성 개선
- [ ] 모바일 화면·오류 상태·자동화 테스트

---

## 5. Phase 3 — 지원서 및 자기소개서

- [ ] `applications` 테이블과 사용자별 RLS
- [ ] 기업명·직무·공고 URL·마감일·지원 상태 CRUD
- [ ] 문항·답변 CRUD와 경험 연결
- [ ] 입력 검증·상태별 정렬 및 필터

---

## 6. Phase 4–5 — 일정 및 대시보드

- [ ] 마감일 D-day·임박 공고 표시
- [ ] 지원 상태별 집계
- [ ] 대시보드 실데이터 연동

---

## 7. Phase 6–7 — 품질·배포

- [ ] 타입 검사 및 프로덕션 빌드 통과
- [ ] 인증·RLS·CRUD 회귀 테스트 자동화
- [ ] GitHub 커밋 확인
- [ ] Vercel 운영 배포 및 실제 사용자 흐름 검증

---

## 8. Definition of Done / Completion Boundary

경험 보관함 기본 CRUD는 사용자 테스트 기준 완료. 다만 기존 원안의 검색·태그·전체 보안·배포까지 포함하는 Phase 2 전체 완료로 표시하지 않는다.

## 9. Next 10 Action Items

1. [ ] 테스트용 고정 UUID 복구 여부 확인
2. [ ] 현재 코드의 `submission_id` 유일 제약과 중복 오류 처리 재점검
3. [ ] 다른 계정 UPDATE/DELETE 거부 테스트
4. [ ] 삭제 대화상자 접근성 개선
5. [ ] `npx tsc --noEmit` 실행
6. [ ] `npm run build` 실행
7. [ ] 경험 검색·태그 범위 결정
8. [ ] `applications` 테이블 및 RLS 설계
9. [ ] 지원 기업 관리 페이지 CRUD 구현
10. [ ] 커밋·배포·운영 인증 흐름 검증

## 10. Work Ticket Template

```md
### AF-XXX — Task title
- Priority: P0 / P1 / P2
- Dependencies:
- Files:
- Goal:

#### Tasks
- [ ] Implement
- [ ] Validate
- [ ] Verify authentication and RLS
- [ ] Test happy and failure paths

#### Definition of Done
- [ ] Functional tests pass
- [ ] TypeScript/build pass
- [ ] Commit reviewed
```

## 11. Commands

```powershell
cd H:\applyflow
npx tsc --noEmit
npm run build
git status
```
