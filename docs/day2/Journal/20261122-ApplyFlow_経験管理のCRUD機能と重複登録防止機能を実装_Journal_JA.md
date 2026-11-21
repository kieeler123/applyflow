# ApplyFlow 開発日誌 — 経験管理CRUD

> 記録基準日: 2026-11-22 · 開発環境: Windows PowerShell、`H:\applyflow` · 技術: Next.js 16 App Router、TypeScript、Supabase、Tailwind CSS v4
>
> **Evidence policy:** 共有されたコード・画面・SQL結果とユーザーのテスト報告を根拠とする。実施日が不明な作業に日付を推定して付けない。

## 0. Executive Summary

経験保管庫の作成・一覧・詳細・更新・削除、STAR項目、日付検証、提出IDによる重複登録防止、アカウント間の閲覧制限を実装・確認した。ユーザー報告ではCRUD統合テストがすべて成功した。

### Current Status

- [x] 経験の作成・一覧・詳細・更新・削除：ユーザーテスト成功
- [x] STAR項目と活動期間：入力・表示テスト成功
- [x] 同じ`submission_id`で再送信：既存詳細へ遷移しDBは1行
- [x] BアカウントからAの経験詳細URL：404
- [x] 削除後の詳細URL：404
- [ ] 他アカウントによるUPDATE/DELETEの直接的な拒否テスト
- [ ] `npx tsc --noEmit`・`npm run build`の最終成功確認
- [ ] 本番デプロイ・セッション更新の回帰テスト

---

## 1. Project Overview

ApplyFlow: Experience Vault → application writing → application/deadline tracking → dashboard.

**Key files:** `app/app/experiences/actions.ts`, `app/app/experiences/new/page.tsx`, `app/app/experiences/[id]/page.tsx`, `app/app/experiences/[id]/edit/page.tsx`, `app/app/experiences/delete-button.tsx`.

---

## 2. Entry 01 — 01 — データモデルとRLS

### Work Performed

`public.experiences`に所有者情報とSTAR項目を設け、重複防止用`submission_id`を追加。SELECT/INSERT/UPDATE/DELETEに`auth.uid() = user_id`のポリシーを確認した。`relrowsecurity = true`、`relforcerowsecurity = false`を確認。後者は通常の所有者例外設定。

### Outcome / Evidence

BアカウントでAの詳細URLにアクセスすると404。SQL Editorの管理者権限だけではRLSの動作確認にならない点に注意した。

---

## 3. Entry 02 — 02 — 作成と閲覧

### Work Performed

`/app/experiences`、`/app/experiences/new`、`/app/experiences/[id]`を実装。タイトル、組織、役割、開始・終了日、Situation/Task/Action/Result/Reflectionを扱う。

### Outcome / Evidence

新規登録、一覧・詳細表示、再読み込み後の保持をユーザーが確認した。

---

## 4. Entry 03 — 03 — 更新

### Work Performed

`/app/experiences/[id]/edit`と`updateExperience` Server Actionを実装。ログインユーザーを確認し、`.eq("id", experienceId).eq("user_id", user.id)`で対象を限定。タイトル1～200文字、実在する日付、開始日≤終了日を検証。

### Outcome / Evidence

既存値の読み込み、更新、更新後の表示が成功したとの報告を受けた。

---

## 5. Entry 04 — 04 — 重複登録防止

### Work Performed

保存ボタンの連打で重複行ができた問題に対処。UUIDの`submission_id`を使い、重複送信時は既存の経験へ移動するようにした。検証では`11111111-1111-4111-8111-111111111111`に固定。

### Outcome / Evidence

2回目の保存で最初の経験詳細へ移動し、SQL結果は1行。検証後に`randomUUID()`へ戻すよう案内したが、復元済みの画面は別途確認していない。

---

## 6. Entry 05 — 05 — 削除とCRUD総合確認

### Work Performed

`deleteExperience` Server Actionに認証、ID・所有者条件、削除行の確認、キャッシュ再検証、一覧へのリダイレクトを追加。確認ダイアログ、キャンセル、処理中のボタン無効化を案内した。

### Outcome / Evidence

削除確認・キャンセル・実削除を含むCRUDテスト成功の報告を受けた。削除後のSQLは対象タイトル0行、旧詳細URLは404。削除後の0行だけで過去の作成・更新時点を独立して証明するものではない。

---

## 7. Retrospective / Lessons Learned

- RLSは実際にログインした2アカウントで検証する。
- 二重送信はUI側の無効化とDB側の冪等性を組み合わせる。
- 更新・削除のServer Actionで認証と所有者条件を確認する。
- SQL結果・ブラウザ表示・ユーザー報告を区別して記録する。

## 8. Next Steps

- [ ] 固定UUIDを`randomUUID()`へ戻したか最終確認
- [ ] 他アカウントによるUPDATE/DELETEの拒否を直接検証
- [ ] 削除ダイアログのEscape・フォーカス制御を改善
- [ ] 検索・タグ・フィルター・ページネーション
- [ ] `npx tsc --noEmit`、`npm run build`、認証回帰テスト
- [ ] 応募企業・求人管理の`applications`設計と実装
- [ ] Gitの変更確認・コミット・Vercel検証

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
