# Day 2 — 경험 CRUD 및 보안 — 문제·정답·해설

> 기준일: 2026-11-22 · 원본 개발 문서 기반 신규 학습 문제. 예제 코드는 실제 저장소 전체를 복원한 것이 아니며 실행 검증하지 않았다.

## 학습 방법

문제당 5점, 총 30점. 요구사항 3점, 예외·검증 2점. 별도 연습 브랜치/DB에서 작업한다. Next.js 코드 작성 전 설치 버전의 로컬 문서를 확인한다.

## D2-01. STAR 입력 모델 (기초)

**문제:** 제목, 기관, 역할, 날짜, Situation/Task/Action/Result/Reflection을 표현하는 입력 타입을 작성하라.

**채점 기준:** 선택값과 필수 제목을 구분한다.

**모범 답안 (학습용):**

``` ts
type ExperienceInput = {
  title: string;
  organization?: string;
  role?: string;
  start_date?: string;
  end_date?: string;
  situation?: string;
  task?: string;
  action?: string;
  result?: string;
  reflection?: string;
};
```

**해설 및 팁:** 폼 입력 타입 예시이며 DB 행 타입 전체가 아니다.

## D2-02. 제목 및 날짜 검증 (중급)

**문제:** 제목 1~200자, 실제 ISO 날짜, 시작일≤종료일을 검증하라.

**채점 기준:** 2026-02-30은 거부하고 빈 선택 날짜는 허용한다.

**모범 답안 (학습용):**

``` ts
function validDate(s: string) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(s)) return false;
  const d = new Date(s + "T00:00:00Z");
  return Number.isFinite(d.getTime()) && d.toISOString().slice(0,10) === s;
}
function validate(title: string, start: string, end: string) {
  const n = title.trim().length;
  return n >= 1 && n <= 200 &&
    (!start || validDate(start)) && (!end || validDate(end)) &&
    (!start || !end || start <= end);
}
```

**해설 및 팁:** 문자열 정렬은 검증된 YYYY-MM-DD에만 사용한다.

## D2-03. 소유자 상세 조회 (중급)

**문제:** 로그인 사용자와 경험 ID를 모두 조건으로 조회하고 없는 행은 404 처리하라.

**채점 기준:** 조회 오류와 없는 행을 구분한다.

**모범 답안 (학습용):**

``` ts
const {data: {user}, error: authError} = await supabase.auth.getUser();
if (authError || !user) redirect("/login");
const {data, error} = await supabase.from("experiences")
  .select("*").eq("id", experienceId).eq("user_id", user.id).maybeSingle();
if (error) throw error;
if (!data) notFound();
```

**해설 및 팁:** 실제 페이지에서는 필요한 열만 선택하고 RLS도 적용한다.

## D2-04. RLS 정책 (중급)

**문제:** 인증 사용자의 본인 경험에만 SELECT/INSERT/UPDATE/DELETE를 허용하는 정책을 작성하라.

**채점 기준:** UPDATE에는 USING과 WITH CHECK가 모두 필요하다.

**모범 답안 (학습용):**

``` sql
-- 별도 연습 DB에서 실행하는 예시
alter table public.experiences enable row level security;
create policy practice_select on public.experiences for select to authenticated
using ((select auth.uid()) = user_id);
create policy practice_insert on public.experiences for insert to authenticated
with check ((select auth.uid()) = user_id);
create policy practice_update on public.experiences for update to authenticated
using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
create policy practice_delete on public.experiences for delete to authenticated
using ((select auth.uid()) = user_id);
```

**해설 및 팁:** 기존 정책과 중복 적용하지 않는다. permissive 정책은 OR로 결합될 수 있으므로 전체 정책을 검토한다.

## D2-05. 중복 저장 방지 (고급)

**문제:** 같은 제출 ID의 두 요청이 하나의 행만 생성하도록 DB 제약과 처리 흐름을 설계하라.

**채점 기준:** 같은 논리 요청은 같은 UUID를 유지하고 충돌 시 본인 기존 행을 조회한다.

**모범 답안 (학습용):**

``` sql
-- 연습용 설계: 기존 중복 및 NULL 확인 후 적용
create unique index practice_experience_submission
on public.experiences (user_id, submission_id);
```

**해설 및 팁:** 버튼 비활성화, 안정적인 UUID, UNIQUE를 결합한다. 23505 발생 시 해당 사용자와 제출 ID로 기존 행을 조회하고 다른 제약 오류는 숨기지 않는다. 고정 테스트 UUID 복구는 당시 미확인이다.

## D2-06. 삭제 및 검증 (중급)

**문제:** 소유자 조건을 적용한 삭제와 실제 삭제 행 확인을 작성하라.

**채점 기준:** 0행이면 성공으로 처리하지 않는다.

**모범 답안 (학습용):**

``` ts
const {data: {user}, error: authError} = await supabase.auth.getUser();
if (authError || !user) redirect("/login");
const {data, error} = await supabase.from("experiences").delete()
  .eq("id", experienceId).eq("user_id", user.id).select("id").maybeSingle();
if (error) throw error;
if (!data) notFound();
revalidatePath("/app/experiences");
redirect("/app/experiences");
```

**해설 및 팁:** 취소·확인·삭제 후 404를 테스트한다. 타 계정 직접 UPDATE/DELETE 테스트는 당시 미검증이었다.

## 출처 (첨부 ZIP 내부)

- `day2/Journal/20261122-ApplyFlow_경험 관리 CRUD 및 중복 저장 방지 기능 구현_Journal_KO.md`
- `day2/Plan/20261122-ApplyFlow_경험 관리 CRUD 및 중복 저장 방지 기능 구현_Plan_KO.md`
