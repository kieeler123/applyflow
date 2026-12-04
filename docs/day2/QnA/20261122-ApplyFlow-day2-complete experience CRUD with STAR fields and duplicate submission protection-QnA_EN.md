# Day 2 — Experience CRUD and security — Questions, answers and explanations

> 2026-11-22

New practice exercises based on development records. Example code is not a complete reconstruction and has not been execution-tested. Five points per question (requirements 3, edge cases 2). Use a separate practice branch/database; consult local Next.js version documentation.

## D2-01. STAR input model (Basic)

**Question:** Define an input type for title, organization, role, dates, Situation, Task, Action, Result and Reflection.

**Grading criteria:** Distinguish required title from optional fields.

**Sample answer:**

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

**Explanation:** This is a form input type, not a complete database row type.

## D2-02. Title and date validation (Intermediate)

**Question:** Validate a title of 1–200 characters, real ISO dates and start date ≤ end date.

**Grading criteria:** Reject 2026-02-30 and allow blank optional dates.

**Sample answer:**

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

**Explanation:** String comparison is appropriate only for validated YYYY-MM-DD values.

## D2-03. Owner-only detail retrieval (Intermediate)

**Question:** Query by both authenticated user and experience ID; return 404 for a missing row.

**Grading criteria:** Distinguish query errors from missing rows.

**Sample answer:**

    const {data: {user}, error: authError} = await supabase.auth.getUser();
    if (authError || !user) redirect("/login");
    const {data, error} = await supabase.from("experiences")
      .select("*").eq("id", experienceId).eq("user_id", user.id).maybeSingle();
    if (error) throw error;
    if (!data) notFound();

**Explanation:** Select only necessary columns in the actual page and apply RLS as well.

## D2-04. RLS policies (Intermediate)

**Question:** Write SELECT/INSERT/UPDATE/DELETE policies allowing authenticated users to access only their own experiences.

**Grading criteria:** UPDATE requires both USING and WITH CHECK.

**Sample answer:**

    -- Example for a separate practice database
    alter table public.experiences enable row level security;
    create policy practice_select on public.experiences for select to authenticated
    using ((select auth.uid()) = user_id);
    create policy practice_insert on public.experiences for insert to authenticated
    with check ((select auth.uid()) = user_id);
    create policy practice_update on public.experiences for update to authenticated
    using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
    create policy practice_delete on public.experiences for delete to authenticated
    using ((select auth.uid()) = user_id);

**Explanation:** Do not duplicate existing policies. Review all policies because permissive policies may combine with OR.

## D2-05. Duplicate submission prevention (Advanced)

**Question:** Design a database constraint and flow so two requests with the same submission ID create only one row.

**Grading criteria:** Reuse the UUID for the same logical request and retrieve the owner's existing row on conflict.

**Sample answer:**

    -- Practice design: check existing duplicates and NULLs first
    create unique index practice_experience_submission
    on public.experiences (user_id, submission_id);

**Explanation:** Combine button disabling, stable UUID and UNIQUE. On 23505, retrieve by owner and submission ID; do not hide other constraint errors. Restoration of the fixed test UUID was unverified at the time.

## D2-06. Deletion and verification (Intermediate)

**Question:** Write owner-scoped deletion and verify the deleted row.

**Grading criteria:** Do not treat zero affected rows as success.

**Sample answer:**

    const {data: {user}, error: authError} = await supabase.auth.getUser();
    if (authError || !user) redirect("/login");
    const {data, error} = await supabase.from("experiences").delete()
      .eq("id", experienceId).eq("user_id", user.id).select("id").maybeSingle();
    if (error) throw error;
    if (!data) notFound();
    revalidatePath("/app/experiences");
    redirect("/app/experiences");

**Explanation:** Test cancel, confirm and post-deletion 404. Direct cross-account UPDATE/DELETE tests were unverified at the time.

Source: previous Korean study materials and supplied development records.
