# ApplyFlow Day 05 — URL and deadline validation — Development Plan

> Recorded: 2026-12-22 (work on Dec 21–22). PARTIALLY COMPLETE. Windows PowerShell, H:\applyflow, main, Next.js 16.4.6, TypeScript, Supabase.

- [x] AF-404-03-03 / T-41–60
- [x] AF-404-03-04 / validateDeadlineAt / manual checks
- [x] T-61–66
- [ ] T-67 / regression
- [ ] T-68–100 (optional scope review)
- [ ] status / memo / submission_id / integrated validation
- [ ] INSERT / concurrency / write RLS / build / commit

## Next work (not a new mandatory exercise)

Stopped due to fatigue and concurrent Japanese study. The 100-test target was a suggestion, not a requirement. Resume at T-67 and regression checks. Add only useful deadline coverage, then status, memo, submission_id and integrated validation. DB INSERT, concurrent submission and write RLS remain unverified. Supabase quota warning unresolved. Aim for one subject per day, 2–3 hours, reduced workload or rest when tired. ApplyFlow becomes implementation-first; theory and coding exercises only as needed. Design study on separate days. Prioritize continuity.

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

Completion target: 67/67 and static checks exit 0. Add further tests only as needed.