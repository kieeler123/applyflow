# ApplyFlow 開発日誌 --- AF-402 / AF-403

## 1. 基本情報

-   記録日：2026-12-04
-   環境：Windows、VS Code、PowerShell
-   技術：Next.js 16.4.6、TypeScript、Supabase、Tailwind CSS v4
-   ブランチ：main
-   状況：COMPLETED

## 2. AF-402 --- 共通開発基盤

-   `types/application.ts`：ApplicationStatus、Application、ApplicationInsert、ApplicationUpdate、ApplicationFormValues。
-   `lib/constants/applications.ts`：7種類のステータス、既定値 interested、韓国語表示名、説明、スタイル、選択肢、進行中4種類と終了3種類。
-   `lib/validations/applications.ts`：isApplicationStatus、validateApplicationStatus、normalizeApplicationStatus、isActiveApplicationStatus、isClosedApplicationStatus。
-   `tests/applications.test.ts`：tsx による単体テスト25件。

## 3. AF-403 --- 応募管理一覧

`app/app/applications/page.tsx`（`/app/applications`）：認証、Supabaseからのユーザー別取得、全件・進行中件数、ステータスバッジ、企業名・職種・締切日・登録日、締切日未設定、新規登録順、空一覧、ダッシュボードへのリンク、登録機能の準備中表示。

  企業                  職種                       ステータス
  --------------------- -------------------------- ------------
  Samsung Electronics   フロントエンドエンジニア   気になる
  NAVER                 バックエンドエンジニア     応募準備中
  Kakao                 サービス開発               応募済み
  LG CNS                クラウドエンジニア         面接進行中
  Hyundai Motor         ソフトウェアエンジニア     合格
  Coupang               Webエンジニア              不合格
  Toss                  フロントエンドエンジニア   応募辞退

## 4. データ整合性とセキュリティ

-   重複データ1件を削除。全7件、進行中4件、終了3件、締切未設定2件、一意なsubmission_id 7件、重複0件。
-   同一submission_idによる重複INSERT試行7件をすべて拒否。
-   RLSとapplications_select_ownを確認。Aの所有データ7件の取得、BによるAのデータへのアクセス拒否と空一覧を確認。
-   未ログイン時のアクセス拒否、ログインへのリダイレクト、anon SELECT拒否（42501）、再ログイン後の取得を確認。

## 5. 最終統合検証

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

  Test category        Total   Passed
  ------------------ ------- --------
  ステータスと定数         6        6
  妥当性検証               7        7
  検証とエラー処理         3        3
  正規化                   5        5
  進行中・終了分類         4        4

## 6. Git変更と問題対応

``` text
?? app/app/applications/page.tsx
?? lib/constants/applications.ts
?? lib/validations/applications.ts
?? tests/applications.test.ts
?? types/application.ts
 M package.json
 M package-lock.json
```

既存追跡ファイルに520行追加（519+1）。未追跡ファイルは統計対象外。両Diff Checkの終了コードは0。ステージングなし。`.env.local`、`.next/`、`node_modules/` の除外と検査対象環境変数ファイルの未追跡を確認。LF→CRLF警告はビルド失敗ではないため設定を維持。42501は意図したアクセス拒否であり権限を追加しなかった。

## 7. 残作業

新規ファイルとステージング差分、依存関係変更の確認、Git Commit/Push、本番サーバー起動、Vercelデプロイ、Supabase使用量上限、登録・更新・削除のRLS、UI連続クリック・同時リクエストの検証。テストデータ7件を保持する。

## 8. 完了判定

AF-402およびAF-403完了。統合検証6/6、単体テスト25/25。提案された応募管理タスク3/10（30%）。デプロイ完了を意味しない。

## 9. 次のタスク --- AF-404

登録ページ、必須項目・URL検証、締切日処理、認証に基づく保存、連続クリック防止、submission_idの再利用とUNIQUE制約の連携、登録統合テスト。

> 共有ログと開発記録に基づく。ローカルソース全体は直接確認していない。以前の日誌のルート数は実際のログに合わせ14件（静的6、動的8）に訂正した。
