# ApplyFlow 詳細開発作業計画 — 経験保管庫の進捗

> 記録基準日: 2026-11-22 · 開発環境: Windows PowerShell、`H:\applyflow` · 技術: Next.js 16 App Router、TypeScript、Supabase、Tailwind CSS v4
>
> **Evidence policy:** 共有されたコード・画面・SQL結果とユーザーのテスト報告を根拠とする。実施日が不明な作業に日付を推定して付けない。

## 0. How to Use This Plan

既存計画のPhase 1（データモデル・セキュリティ）とPhase 2（経験保管庫）を今回の検証結果で更新した。`[x]`は確認済み、`[ ]`は未完了または未検証。

**Priorities:** P0 = MVP required; P1 = quality improvement; P2 = later enhancement.

**Build order:** Foundation → database/RLS → Experience Vault → applications → deadlines → dashboard → testing → deployment.

---

## 1. Current Progress

- [x] 経験の作成・一覧・詳細・更新・削除：ユーザーテスト成功
- [x] STAR項目と活動期間：入力・表示テスト成功
- [x] 同じ`submission_id`で再送信：既存詳細へ遷移しDBは1行
- [x] BアカウントからAの経験詳細URL：404
- [x] 削除後の詳細URL：404
- [ ] 他アカウントによるUPDATE/DELETEの直接的な拒否テスト
- [ ] `npx tsc --noEmit`・`npm run build`の最終成功確認
- [ ] 本番デプロイ・セッション更新の回帰テスト

---

## 2. Phase 0 — 環境と認証の安定化

- [x] ログイン・パスワード変更後のログインをテスト
- [x] Tailwind v4/PostCSS問題の解消報告
- [ ] Next.js `Date.now()`問題の再発・本番ビルド確認
- [ ] Supabase SSR Cookie・`proxy.ts`・コールバック`next`検証

---

## 3. Phase 1 — データモデルとセキュリティ

- [x] `experiences`テーブルとSTAR項目
- [x] RLS有効化とCRUDポリシーの確認
- [x] 別アカウントからの詳細閲覧404
- [x] `submission_id`重複送信防止テスト
- [ ] 別アカウントによる更新・削除の直接拒否テスト
- [ ] 外部キー・インデックス・マイグレーション整理

---

## 4. Phase 2 — 経験保管庫

- [x] 一覧・新規作成・詳細ページ
- [x] 編集ページとServer Action
- [x] 削除確認ダイアログとServer Action：ユーザー確認済み
- [x] タイトル・組織・役割・期間・STAR入力
- [x] タイトル・日付の検証
- [x] CRUD統合テスト：ユーザー報告で成功
- [ ] 検索・タグ・フィルター・ページネーション
- [ ] 削除ダイアログのキーボード対応
- [ ] モバイル・エラー状態・自動テスト

---

## 5. Phase 3 — 応募書類・自己PR

- [ ] `applications`テーブルとユーザー別RLS
- [ ] 企業・職種・求人URL・締切・選考状態のCRUD
- [ ] 設問・回答CRUDと経験との関連付け
- [ ] 入力検証・状態別ソートとフィルター

---

## 6. Phase 4–5 — 締切とダッシュボード

- [ ] D-day・締切間近の求人表示
- [ ] 応募状態別集計
- [ ] ダッシュボードへの実データ反映

---

## 7. Phase 6–7 — 品質とデプロイ

- [ ] 型検査と本番ビルド成功
- [ ] 認証・RLS・CRUD回帰テストの自動化
- [ ] GitHubコミット確認
- [ ] Vercel本番デプロイとユーザーフロー検証

---

## 8. Definition of Done / Completion Boundary

経験保管庫の基本CRUDはユーザーテスト基準で完了。ただし検索・タグ・全セキュリティ検証・デプロイを含むPhase 2全体を完了扱いにはしない。

## 9. Next 10 Action Items

1. [ ] 固定UUIDの復元確認
2. [ ] `submission_id`の一意制約と重複エラー処理の再確認
3. [ ] 別アカウントによる更新・削除の拒否テスト
4. [ ] 削除ダイアログのアクセシビリティ改善
5. [ ] `npx tsc --noEmit`の実行
6. [ ] `npm run build`の実行
7. [ ] 経験検索・タグの範囲決定
8. [ ] `applications`テーブルとRLSの設計
9. [ ] 応募企業管理CRUDの実装
10. [ ] コミット・デプロイ・本番認証の検証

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
