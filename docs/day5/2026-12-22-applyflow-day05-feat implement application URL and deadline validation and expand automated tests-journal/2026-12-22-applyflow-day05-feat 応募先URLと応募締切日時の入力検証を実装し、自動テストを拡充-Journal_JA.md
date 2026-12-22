# ApplyFlow Day 05 — URLと応募締切日時の検証 — 開発日誌

> 記録日：2026-12-22（12月21〜22日の作業）。一部完了。Windows PowerShell、H:\applyflow、main、Next.js 16.4.6、TypeScript、Supabase。
> 共有された会話と端末出力に基づく。例は再実行していない。

## 1. 既存基盤と作業範囲

開始時のコミットは `332eb34`（main, origin/main）、作業ツリーは clean。Day 04 の企業名・職種の必須検証とフォーム基盤を引き継いだ。開始時40/40。対象は AF-404-03-03 URL と AF-404-03-04 締切日時。

## 2. URL検証

既存の `validatePostingUrl` を確認し、T-41〜60を追加。null/undefined/空文字列は null、trim 後2048文字以内、HTTP/HTTPS の絶対URLのみ許可。内部空白、制御文字、バックスラッシュ、認証情報、不正ホストを拒否し、正規化した元文字列を返す。2047/2048/2049文字を検証。`https://example.com/` は20文字、追加可能な長さは2028文字。補助関数のみ追加した時の未使用警告は T-58〜60追加後に解消。

## 3. 締切日時検証

Supabase `public.applications.deadline_at` は timestamptz、NULL可、デフォルトNULL、精度6。最初のSQL照会は接続タイムアウト、再試行成功。原因は未確定。ローカルSQLファイルとsupabaseフォルダなし。既存の formatDate は Asia/Seoul 表示を維持。明示的タイムゾーン必須、過去日付許可、年1〜9999、オフセット±14:00、小数秒1〜3桁、UTC ISO出力というアプリ方針を採用（DB固有の制約ではない）。`isLeapYear`、`getDaysInMonth`、`validateDeadlineAt` を追加。nullish→型→trim→正規表現→暦→時刻→オフセット→DateとUTC年→ISO。

## 4. 不具合と修正

閏年の `% 0` はNaNなので `year % 400 === 0` 等に修正。year/monthの混同と式の結果未使用で月日数9件中8件不一致、修正後9/9。typeofとnullの比較、`|| undefined`、trimの未呼び出しを修正。`pattern.exec(typeof normalized)` は "string" を検査するため実値に変更し、保存ファイルでの再発も修正。時分秒の境界、秒のNaN、重複コードとreturnを修正。オフセットとUTC年のAND/ORを修正。T-63の配列、T-64の空白、T-65の関数呼び出しとtest範囲を修正。T-67は正常日時の戻り値とエラー期待値が不一致。実ソース未確認のため原因は推定。

## 5. 実行結果

URL段階60/60、フォーム35/35、TS/ESLint/diff check 0。暦12/12、時刻と暦の回帰23/23、オフセットと小数秒20/20、UTC8/8＋年境界4/4＋任意入力4/4。UTC8件の終了コードは未表示。T-61〜65追加後フォーム40/40 (517.299ms)、全体65/65 (413.8164ms)、TS/ESLint 0。最終T-66成功、T-67失敗：フォーム41/42 (431.7834ms)、全体66/67 (380.8396ms)、両方exit 1。T-68〜71未登録。修正後再実行、ビルド、コミット未確認。

## 6. 未完了事項と学習方針

疲労と日本語学習の負担からここで終了。100テストは提案目標で必須ではない。次回はT-67修正と回帰確認から再開。必要な日時テストのみ追加し、ステータス・メモ・submission_id・統合検証へ。DB INSERT、同時送信、書き込みRLSは未検証。Supabase割当量警告未解決。1日1分野2〜3時間を目標に、疲労時は短縮・休息。ApplyFlowは実装中心、理論とコーディング問題は必要時のみ。デザイン学習は別日にし、継続性を優先する。

## Git / files

- `lib/validations/application-create.ts`
- `tests/application-form.test.ts`
- `app/app/applications/page.tsx` (read only)
- `types/application.ts` (read only)
