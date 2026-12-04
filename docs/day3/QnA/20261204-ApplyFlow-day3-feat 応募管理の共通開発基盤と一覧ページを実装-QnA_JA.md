# Day 3 — 応募管理と統合検証 — 問題・解答・解説

> 2026-12-04

開発記録に基づく新規練習問題。例示コードは実際のソース全体の復元ではなく、実行未検証。各5点（要件3点、例外・検証2点）。別の練習ブランチ・DBを使用し、Next.jsのローカルバージョン文書を確認する。

## D3-01. 応募ステータス型 (初級)

**問題:** 7種類のステータスをリテラルユニオンで定義し、進行中と終了に分類せよ。

**採点基準:** 進行中4種類、終了3種類、重複なし。

**模範解答:**

    export const STATUSES = ["interested","preparing","applied","interview",
      "accepted","rejected","withdrawn"] as const;
    export type ApplicationStatus = typeof STATUSES[number];
    export const ACTIVE = ["interested","preparing","applied","interview"] as const;
    export const CLOSED = ["accepted","rejected","withdrawn"] as const;

**解説:** 実際のプロジェクト構成に定数名を合わせる。

## D3-02. 実行時ステータス検証 (中級)

**問題:** unknown値を検証し、空の値だけをinterestedに正規化せよ。

**採点基準:** APPLIED、空白、数値、オブジェクトを拒否する。

**模範解答:**

    function isApplicationStatus(v: unknown): v is ApplicationStatus {
      return typeof v === "string" && STATUSES.some(s => s === v);
    }
    function validateApplicationStatus(v: unknown): ApplicationStatus {
      if (!isApplicationStatus(v)) throw new Error("올바른 지원 상태를 선택해 주세요.");
      return v;
    }
    function normalizeApplicationStatus(v: unknown): ApplicationStatus {
      return v === null || v === undefined || v === ""
        ? "interested" : validateApplicationStatus(v);
    }

**解説:** 前問のSTATUSESと型を使用する。更新時に省略された状態を既定値で上書きしない。

## D3-03. 一覧集計 (初級)

**問題:** 応募行から全件・進行中・終了件数を算出せよ。

**採点基準:** 7状態が各1件なら7/4/3を返す。

**模範解答:**

    function summarize(rows: {status: ApplicationStatus}[]) {
      return {
        total: rows.length,
        active: rows.filter(r => ACTIVE.some(s => s === r.status)).length,
        closed: rows.filter(r => CLOSED.some(s => s === r.status)).length
      };
    }

**解説:** 前問のACTIVE/CLOSEDを使用する。appliedも進行中である。

## D3-04. ユーザー別一覧取得 (中級)

**問題:** 認証後、本人の応募情報を新規登録順に取得せよ。

**採点基準:** 他人のデータを除外し、エラーと空一覧を区別する。

**模範解答:**

    const {data: {user}, error: authError} = await supabase.auth.getUser();
    if (authError || !user) redirect("/login");
    const {data, error} = await supabase.from("applications")
      .select("id,company_name,position,status,deadline_at,created_at")
      .eq("user_id", user.id).order("created_at", {ascending:false});
    if (error) throw error;
    const rows = data ?? [];

**解説:** 空一覧は正常。deadline_atがnullなら未設定と表示する。

## D3-05. 重複とデータ整合性 (中級)

**問題:** ユーザー別の全件数と一意なsubmission_id数を比較する読み取り専用SQLを書け。

**採点基準:** テストユーザーで7/7/0を期待する。

**模範解答:**

    select user_id, count(*) as total_count,
     count(distinct submission_id) as unique_submission_count,
     count(*) - count(distinct submission_id) as duplicate_count
    from public.applications
    group by user_id;

**解説:** 記録上のsubmission_id NOT NULLを前提とする。管理者取得はRLSや実際のUI重複防止の検証ではない。

## D3-06. 単体テスト (中級)

**問題:** 有効値、大文字拒否、空値の既定処理、不正値例外のNodeテストを書け。

**採点基準:** 独立したテストを4件以上書く。

**模範解答:**

    import {test} from "node:test";
    import assert from "node:assert/strict";
    import {isApplicationStatus, normalizeApplicationStatus,
      validateApplicationStatus} from "../lib/validations/applications";
    test("valid", () => assert.equal(isApplicationStatus("applied"), true));
    test("uppercase", () => assert.equal(isApplicationStatus("APPLIED"), false));
    test("default", () => assert.equal(normalizeApplicationStatus(""), "interested"));
    test("invalid", () => assert.throws(() => validateApplicationStatus("finished")));

**解説:** 実際の25テストの一部を再構成した学習例である。

## D3-07. 最終検証とGit (中級)

**問題:** 型、Lint、テスト、ビルド、Git確認のコマンドを書き、PASSの範囲を説明せよ。

**採点基準:** 終了コード0、25/25、未追跡ファイルの個別確認。

**模範解答:**

    npx tsc --noEmit
    npx eslint . --max-warnings 0
    npx tsx --test tests/applications.test.ts
    npm run build
    git status --short
    git diff --check
    git diff --cached --check
    git ls-files --others --exclude-standard

**解説:** 記録上のビルド23.62秒、テスト25/25。各終了コードを直後に確認する。ビルド成功はデプロイ成功ではなく、diff checkは未追跡ファイルを対象としない。

出典：既存の韓国語学習資料および提供された開発記録。
