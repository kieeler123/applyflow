# Day 1 — 認証とビルド環境 — 問題・解答・解説

> 2026-11-17

開発記録に基づく新規練習問題。例示コードは実際のソース全体の復元ではなく、実行未検証。各5点（要件3点、例外・検証2点）。別の練習ブランチ・DBを使用し、Next.jsのローカルバージョン文書を確認する。

## D1-01. 環境変数とルーティング (初級)

**問題:** Supabaseの公開環境変数2つを記述し、実際のApp Routerルートを確認する方法を説明せよ。

**採点基準:** 実際の秘密鍵を使わず、app/とsrc/app/の混在を確認する。

**模範解答:**

    NEXT_PUBLIC_SUPABASE_URL=https://YOUR_PROJECT.supabase.co
    NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=YOUR_PUBLISHABLE_KEY

**解説:** 公開キーはRLSの代替ではない。実際のルート位置を先に確認する。

## D1-02. 保護レイアウト (中級)

**問題:** getUserの結果を分割代入し、エラーまたは未認証の場合に/loginへ遷移するサーバーレイアウトを書け。

**採点基準:** userを正しく宣言し、認証成功時にchildrenを返す。

**模範解答:**

    import { redirect } from "next/navigation";
    import { createClient } from "@/lib/supabase/server";
    export default async function AppLayout({children}: {children: React.ReactNode}) {
      const supabase = await createClient();
      const {data: {user}, error} = await supabase.auth.getUser();
      if (error || !user) redirect("/login");
      return <>{children}</>;
    }

**解説:** サーバー認証とDBのRLSは別々の防御層である。

## D1-03. パスワード再設定 (中級)

**問題:** 再設定メールの送信と新しいパスワードの保存コードを書き、期限切れリンクの処理を説明せよ。

**採点基準:** コールバックパス、エラー処理、期限切れ時の再発行を含める。

**模範解答:**

    const {error: mailError} = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: `${window.location.origin}/auth/callback?next=/auth/reset-password`,
    });
    if (mailError) throw mailError;
    // 有効な復旧セッションを確認した再設定画面で実行
    const {error: updateError} = await supabase.auth.updateUser({password});
    if (updateError) throw updateError;

**解説:** 2つの呼び出しは別画面で実行する。callbackのnextは許可された内部パスに制限し、復旧セッションを確認する。

## D1-04. SSR Cookie更新 (中級)

**問題:** 空のsetAllループを修正せよ。

**採点基準:** name、value、optionsをCookieストアへ渡す。

**模範解答:**

    setAll(cookiesToSet) {
      try {
        cookiesToSet.forEach(({name, value, options}) => {
          cookieStore.set(name, value, options);
        });
      } catch {
        // Server Componentの書き込み制限：Proxyの更新も確認
      }
    }

**解説:** このコードだけではセッション更新の成功を保証できない。

## D1-05. Tailwind v4設定 (初級)

**問題:** PostCSS設定を書き、tw-animate-cssの不足と設定不足を区別せよ。

**採点基準:** @tailwindcss/postcssプラグインを設定する。

**模範解答:**

    const config = {plugins: {"@tailwindcss/postcss": {}}};
    export default config;

**解説:** パッケージの導入と設定ファイルの存在を個別に確認する。

## D1-06. ビルドエラー診断 (中級)

**問題:** Date.nowの事前レンダリングエラーとcacheComponents/partialPrefetchingの競合を診断する手順を書け。

**採点基準:** 認証を外したままデプロイせず、ビルドで確認する。

**模範解答:**

    Get-ChildItem app,lib,components -Recurse -File -Include *.ts,*.tsx |
      Select-String -Pattern 'Date\.now\(|new Date\(|Math\.random\('
    npx tsc --noEmit
    npm run build

**解説:** cacheComponents:falseの最小構成は当時の診断案であり、原因確定ではない。partialPrefetching:trueとの競合があった。

出典：既存の韓国語学習資料および提供された開発記録。
