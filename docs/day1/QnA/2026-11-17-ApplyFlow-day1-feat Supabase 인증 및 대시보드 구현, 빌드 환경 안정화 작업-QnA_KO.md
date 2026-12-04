# Day 1 — 인증 및 빌드 환경 — 문제·정답·해설

> 기준일: 2026-11-17 · 원본 개발 문서 기반 신규 학습 문제. 예제 코드는 실제 저장소 전체를 복원한 것이 아니며 실행 검증하지 않았다.

## 학습 방법

문제당 5점, 총 30점. 요구사항 3점, 예외·검증 2점. 별도 연습 브랜치/DB에서 작업한다. Next.js 코드 작성 전 설치 버전의 로컬 문서를 확인한다.

## D1-01. 환경 변수와 라우팅 (기초)

**문제:** 공개 Supabase 환경 변수 두 개를 작성하고 실제 App Router 루트를 확인하는 방법을 설명하라.

**채점 기준:** 실제 비밀 키 없이 예시를 작성하고 app/와 src/app/ 혼재를 점검한다.

**모범 답안 (학습용):**

``` env
NEXT_PUBLIC_SUPABASE_URL=https://YOUR_PROJECT.supabase.co
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=YOUR_PUBLISHABLE_KEY
```

**해설 및 팁:** 공개 키는 RLS를 대체하지 않는다. 실제 라우트 위치를 먼저 확인한다.

## D1-02. 보호 레이아웃 (중급)

**문제:** getUser 결과를 구조 분해하고 오류 또는 미인증이면 /login으로 이동하는 서버 레이아웃을 작성하라.

**채점 기준:** user 미선언 오류가 없어야 하며 인증 성공 시 children을 반환한다.

**모범 답안 (학습용):**

``` tsx
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
export default async function AppLayout({children}: {children: React.ReactNode}) {
  const supabase = await createClient();
  const {data: {user}, error} = await supabase.auth.getUser();
  if (error || !user) redirect("/login");
  return <>{children}</>;
}
```

**해설 및 팁:** 서버 인증 확인과 DB RLS는 별개 방어 계층이다.

## D1-03. 비밀번호 재설정 (중급)

**문제:** 재설정 이메일 요청과 새 비밀번호 저장 코드를 작성하라. 만료 링크 처리도 설명하라.

**채점 기준:** 콜백 경로와 오류 처리, 만료 시 새 링크 발급을 포함한다.

**모범 답안 (학습용):**

``` tsx
const {error: mailError} = await supabase.auth.resetPasswordForEmail(email, {
  redirectTo: `${window.location.origin}/auth/callback?next=/auth/reset-password`,
});
if (mailError) throw mailError;
// 아래 코드는 유효한 복구 세션을 확인한 재설정 화면에서 실행
const {error: updateError} = await supabase.auth.updateUser({password});
if (updateError) throw updateError;
```

**해설 및 팁:** 두 호출은 서로 다른 화면에서 실행하는 예시다. 콜백 next는 허용된 내부 경로로 제한하고 복구 세션을 검증한다.

## D1-04. SSR 쿠키 갱신 (중급)

**문제:** 비어 있는 setAll 반복문을 수정하라.

**채점 기준:** name, value, options를 쿠키 저장소에 전달한다.

**모범 답안 (학습용):**

``` ts
setAll(cookiesToSet) {
  try {
    cookiesToSet.forEach(({name, value, options}) => {
      cookieStore.set(name, value, options);
    });
  } catch {
    // Server Component 쓰기 제한: Proxy의 갱신 처리도 검증
  }
}
```

**해설 및 팁:** 이 조각만으로 세션 갱신 성공을 보장하지 않는다.

## D1-05. Tailwind v4 설정 (기초)

**문제:** PostCSS 설정 파일을 작성하고 tw-animate-css 누락과 설정 누락을 구분하라.

**채점 기준:** @tailwindcss/postcss 플러그인을 설정한다.

**모범 답안 (학습용):**

``` js
const config = {plugins: {"@tailwindcss/postcss": {}}};
export default config;
```

**해설 및 팁:** 패키지 설치 여부와 설정 파일 존재 여부를 각각 확인한다.

## D1-06. 빌드 오류 진단 (중급)

**문제:** Date.now 사전 렌더링 오류와 cacheComponents/partialPrefetching 충돌의 진단 절차를 작성하라.

**채점 기준:** 인증을 제거한 상태로 배포하지 않고 빌드로 확인한다.

**모범 답안 (학습용):**

``` powershell
Get-ChildItem app,lib,components -Recurse -File -Include *.ts,*.tsx |
  Select-String -Pattern 'Date\.now\(|new Date\(|Math\.random\('
npx tsc --noEmit
npm run build
```

**해설 및 팁:** 기록 당시 cacheComponents:false 최소 설정은 진단 제안이었다. partialPrefetching:true와 충돌했으며 원인 확정은 아니었다.

## 출처 (첨부 ZIP 내부)

- `day1/Journal/2026-11-17-ApplyFlow_Development_day1_feat Supabase 인증 및 대시보드 구현, 빌드 환경 안정화 작업_Journal_KO.md`
- `day1/Plan/2026-11-17-ApplyFlow_Development_day1_feat Supabase 인증 및 대시보드 구현, 빌드 환경 안정화 작업_Plan_KO.md`
