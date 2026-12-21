# ApplyFlow Day 05 — URLと応募締切日時の検証 — 作業計画書

> 記録日：2026-12-22（12月21〜22日の作業）。一部完了。Windows PowerShell、H:\applyflow、main、Next.js 16.4.6、TypeScript、Supabase。

- [x] AF-404-03-03 / T-41–60
- [x] AF-404-03-04 / validateDeadlineAt / manual checks
- [x] T-61–66
- [ ] T-67 / regression
- [ ] T-68–100 (optional scope review)
- [ ] status / memo / submission_id / integrated validation
- [ ] INSERT / concurrency / write RLS / build / commit

## 次回作業（新規必須課題ではない）

疲労と日本語学習の負担からここで終了。100テストは提案目標で必須ではない。次回はT-67修正と回帰確認から再開。必要な日時テストのみ追加し、ステータス・メモ・submission_id・統合検証へ。DB INSERT、同時送信、書き込みRLSは未検証。Supabase割当量警告未解決。1日1分野2〜3時間を目標に、疲労時は短縮・休息。ApplyFlowは実装中心、理論とコーディング問題は必要時のみ。デザイン学習は別日にし、継続性を優先する。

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

完了条件：全体67/67、静的検査終了コード0。その後は必要なテストのみ追加。