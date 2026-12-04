# Day 2 — 経験CRUDとセキュリティ — 問題・解答・解説

> 2026-11-22

開発記録に基づく新規練習問題。例示コードは実際のソース全体の復元ではなく、実行未検証。各5点（要件3点、例外・検証2点）。別の練習ブランチ・DBを使用し、Next.jsのローカルバージョン文書を確認する。

## D2-01. STAR入力モデル (初級)

**問題:** タイトル、所属、役割、日付、Situation、Task、Action、Result、Reflectionの入力型を定義せよ。

**採点基準:** 必須タイトルと任意項目を区別する。

**模範解答:**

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

**解説:** フォーム入力型の例であり、DB行全体の型ではない。

## D2-02. タイトルと日付の検証 (中級)

**問題:** タイトル1〜200文字、実在するISO日付、開始日≤終了日を検証せよ。

**採点基準:** 2026-02-30を拒否し、任意の日付の空欄を許可する。

**模範解答:**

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

**解説:** 文字列比較は検証済みのYYYY-MM-DDにのみ使用する。

## D2-03. 所有者限定の詳細取得 (中級)

**問題:** 認証ユーザーと経験IDの両方を条件に取得し、行がなければ404を返せ。

**採点基準:** 取得エラーと行なしを区別する。

**模範解答:**

    const {data: {user}, error: authError} = await supabase.auth.getUser();
    if (authError || !user) redirect("/login");
    const {data, error} = await supabase.from("experiences")
      .select("*").eq("id", experienceId).eq("user_id", user.id).maybeSingle();
    if (error) throw error;
    if (!data) notFound();

**解説:** 実際のページでは必要な列だけを取得し、RLSも適用する。

## D2-04. RLSポリシー (中級)

**問題:** 認証ユーザーが自身の経験のみSELECT/INSERT/UPDATE/DELETEできるポリシーを書け。

**採点基準:** UPDATEにはUSINGとWITH CHECKの両方が必要。

**模範解答:**

    -- 別の練習用DBで実行する例
    alter table public.experiences enable row level security;
    create policy practice_select on public.experiences for select to authenticated
    using ((select auth.uid()) = user_id);
    create policy practice_insert on public.experiences for insert to authenticated
    with check ((select auth.uid()) = user_id);
    create policy practice_update on public.experiences for update to authenticated
    using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
    create policy practice_delete on public.experiences for delete to authenticated
    using ((select auth.uid()) = user_id);

**解説:** 既存ポリシーと重複させない。permissiveポリシーはORで結合され得るため全体を確認する。

## D2-05. 重複保存防止 (上級)

**問題:** 同じ送信IDの2リクエストが1行だけを作るDB制約と処理を設計せよ。

**採点基準:** 同一論理リクエストでUUIDを維持し、競合時に本人の既存行を取得する。

**模範解答:**

    -- 練習用設計：既存の重複とNULLを先に確認
    create unique index practice_experience_submission
    on public.experiences (user_id, submission_id);

**解説:** ボタン無効化、安定したUUID、UNIQUEを組み合わせる。23505時は所有者と送信IDで取得し、他の制約エラーを隠さない。固定テストUUIDの復元は当時未確認。

## D2-06. 削除と検証 (中級)

**問題:** 所有者条件付き削除と削除行の確認を書け。

**採点基準:** 0行を成功として扱わない。

**模範解答:**

    const {data: {user}, error: authError} = await supabase.auth.getUser();
    if (authError || !user) redirect("/login");
    const {data, error} = await supabase.from("experiences").delete()
      .eq("id", experienceId).eq("user_id", user.id).select("id").maybeSingle();
    if (error) throw error;
    if (!data) notFound();
    revalidatePath("/app/experiences");
    redirect("/app/experiences");

**解説:** キャンセル、確認、削除後404をテストする。他アカウントの直接UPDATE/DELETEは当時未検証。

出典：既存の韓国語学習資料および提供された開発記録。
