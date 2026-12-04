# Day 1 — Authentication and build environment — Questions, answers and explanations

> 2026-11-17

New practice exercises based on development records. Example code is not a complete reconstruction and has not been execution-tested. Five points per question (requirements 3, edge cases 2). Use a separate practice branch/database; consult local Next.js version documentation.

## D1-01. Environment variables and routing (Basic)

**Question:** Write the two public Supabase environment variables and explain how to identify the active App Router root.

**Grading criteria:** Use placeholders rather than real secrets; check coexistence of app/ and src/app/.

**Sample answer:**

    NEXT_PUBLIC_SUPABASE_URL=https://YOUR_PROJECT.supabase.co
    NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=YOUR_PUBLISHABLE_KEY

**Explanation:** Public keys do not replace RLS. Check the actual route location first.

## D1-02. Protected layout (Intermediate)

**Question:** Write a server layout that destructures getUser and redirects to /login on error or missing authentication.

**Grading criteria:** Declare user correctly and return children on successful authentication.

**Sample answer:**

    import { redirect } from "next/navigation";
    import { createClient } from "@/lib/supabase/server";
    export default async function AppLayout({children}: {children: React.ReactNode}) {
      const supabase = await createClient();
      const {data: {user}, error} = await supabase.auth.getUser();
      if (error || !user) redirect("/login");
      return <>{children}</>;
    }

**Explanation:** Server authentication and database RLS are separate defense layers.

## D1-03. Password reset (Intermediate)

**Question:** Write the reset email request and new password update code; explain expired links.

**Grading criteria:** Include callback path, error handling and issuing a new link on expiration.

**Sample answer:**

    const {error: mailError} = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: `${window.location.origin}/auth/callback?next=/auth/reset-password`,
    });
    if (mailError) throw mailError;
    // Run on the reset screen after verifying the recovery session
    const {error: updateError} = await supabase.auth.updateUser({password});
    if (updateError) throw updateError;

**Explanation:** The calls run on different screens. Restrict callback next to allowed internal paths and verify the recovery session.

## D1-04. SSR cookie refresh (Intermediate)

**Question:** Fix the empty setAll loop.

**Grading criteria:** Pass name, value and options to the cookie store.

**Sample answer:**

    setAll(cookiesToSet) {
      try {
        cookiesToSet.forEach(({name, value, options}) => {
          cookieStore.set(name, value, options);
        });
      } catch {
        // Server Component write restriction: also verify Proxy refresh
      }
    }

**Explanation:** This snippet alone does not guarantee successful session refresh.

## D1-05. Tailwind v4 configuration (Basic)

**Question:** Write the PostCSS configuration and distinguish missing tw-animate-css from missing configuration.

**Grading criteria:** Configure the @tailwindcss/postcss plugin.

**Sample answer:**

    const config = {plugins: {"@tailwindcss/postcss": {}}};
    export default config;

**Explanation:** Check package installation and configuration file existence separately.

## D1-06. Build error diagnosis (Intermediate)

**Question:** Describe how to diagnose Date.now prerender errors and cacheComponents/partialPrefetching conflicts.

**Grading criteria:** Do not deploy with authentication removed; verify by building.

**Sample answer:**

    Get-ChildItem app,lib,components -Recurse -File -Include *.ts,*.tsx |
      Select-String -Pattern 'Date\.now\(|new Date\(|Math\.random\('
    npx tsc --noEmit
    npm run build

**Explanation:** The minimal cacheComponents:false configuration was a diagnostic suggestion, not a confirmed root cause; partialPrefetching:true conflicted with it.

Source: previous Korean study materials and supplied development records.
