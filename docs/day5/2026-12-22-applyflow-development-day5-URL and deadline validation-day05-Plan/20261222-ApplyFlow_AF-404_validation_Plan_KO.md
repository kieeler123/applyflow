# ApplyFlow Day 05 — URL 및 마감일시 검증 — 작업계획서

> 기록일: 2026-12-22 (12월 21~22일 작업). 상태: 부분 완료. Windows PowerShell, H:\applyflow, main, Next.js 16.4.6, TypeScript, Supabase.

- [x] AF-404-03-03 / T-41–60
- [x] AF-404-03-04 / validateDeadlineAt / manual checks
- [x] T-61–66
- [ ] T-67 / regression
- [ ] T-68–100 (optional scope review)
- [ ] status / memo / submission_id / integrated validation
- [ ] INSERT / concurrency / write RLS / build / commit

## 다음 작업 (새로운 필수 학습 과제 아님)

피로와 일본어 병행 부담으로 여기서 종료하기로 했다. 100개 테스트는 제안 목표이지 필수 아님. 다음 시작은 T-67 수정 및 회귀 검사. 이후 필요한 날짜 검증 테스트만 추가하고 상태·메모·submission_id 및 통합 검증으로 진행. DB INSERT, 동시 제출, RLS 실제 쓰기 검증 미완료. Supabase 할당량 경고 미해결. 하루 한 분야 2~3시간 목표, 피곤하면 축소/휴식. ApplyFlow는 구현 중심, 이론과 코딩테스트는 필요한 경우만; 디자인 학습은 별도 날짜에 진행. 지속성이 우선이다.

```ts
test("T-67: 일반 문자열 거부", () => {
  for (const value of ["invalid", "abc"]) {
    assert.deepEqual(validateDeadlineAt(value), {
      success: false,
      error: "올바른 마감일시 형식을 입력해 주세요.",
    });
  }
});
```

```powershell
npx tsx --test tests/*.test.ts
Write-Host "Exit Code: $LASTEXITCODE"
npx tsc --noEmit
Write-Host "Exit Code: $LASTEXITCODE"
npm run lint
Write-Host "Exit Code: $LASTEXITCODE"
git diff --check
git status --short
```

검증 완료 조건: 전체 67/67, 정적 검사 종료 코드 0. 이후 필요한 테스트만 추가.