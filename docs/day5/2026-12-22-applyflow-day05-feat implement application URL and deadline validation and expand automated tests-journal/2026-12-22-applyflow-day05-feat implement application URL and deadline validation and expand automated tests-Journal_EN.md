# ApplyFlow Day 05 — URL and deadline validation — Development Journal

> Recorded: 2026-12-22 (work on Dec 21–22). PARTIALLY COMPLETE. Windows PowerShell, H:\applyflow, main, Next.js 16.4.6, TypeScript, Supabase.
> Based on shared conversation and terminal output. Examples have not been rerun.

## 1. Baseline and scope

Baseline commit `332eb34` (main, origin/main), clean working tree. Continued Day 04 required company/position validation and form foundation. Initial tests 40/40. Scope: AF-404-03-03 URL and AF-404-03-04 deadline.

## 2. URL validation

Reviewed existing `validatePostingUrl` and added T-41–60. Nullish and blank values become null; trimmed strings up to 2048 characters must be absolute HTTP/HTTPS URLs. Reject internal whitespace, controls, backslashes, credentials and invalid hosts. Return the normalized original string. Tested 2047/2048/2049 lengths. Base `https://example.com/` has 20 characters, leaving 2028 at the limit. Unused helper warning resolved after adding T-58–60.

## 3. Deadline validation

Supabase `public.applications.deadline_at`: timestamptz, nullable YES, default NULL, precision 6. First SQL query timed out; retry succeeded, cause unknown. No local SQL files or supabase directory found. Existing formatDate retains Asia/Seoul display. App policy: explicit timezone, past dates allowed, years 1–9999, offsets ±14:00, fractional seconds 1–3 digits, UTC ISO output; these are not inherent DB limits. Added `isLeapYear`, `getDaysInMonth`, `validateDeadlineAt`. Flow: nullish → type → trim → regex → calendar → time → offset → Date validity and UTC year → ISO.

## 4. Debugging and corrections

Fixed leap-year `% 0` (NaN) to divisibility checks. Month helper confused year/month and discarded expression results; 8 of 9 outputs wrong, corrected to 9/9. Fixed typeof/null comparisons, `|| undefined`, and uncalled trim. `pattern.exec(typeof normalized)` tested "string" rather than the input; fixed and rechecked saved source after recurrence. Corrected inclusive time rejection, missing seconds NaN, duplicate blocks and returns. Fixed AND/OR in offset and UTC year bounds. Corrected T-63 array vs string, T-64 missing spaces, T-65 missing function call and test scope. T-67 returned a valid timestamp while expecting an error; exact source not inspected, so cause remains provisional.

## 5. Execution evidence

URL stage 60/60, form 35/35, TS/ESLint/diff check 0. Calendar 12/12, time/calendar regression 23/23, offsets/fractions 20/20, UTC 8/8 + year bounds 4/4 + optional 4/4. UTC eight-case exit code not displayed. After T-61–65: form 40/40 (517.299ms), total 65/65 (413.8164ms), TS/ESLint 0. Final T-66 passed, T-67 failed: form 41/42 (431.7834ms), total 66/67 (380.8396ms), both exit 1. T-68–71 not registered. No verified post-fix run, build or commit.

## 6. Open work and learning approach

Stopped due to fatigue and concurrent Japanese study. The 100-test target was a suggestion, not a requirement. Resume at T-67 and regression checks. Add only useful deadline coverage, then status, memo, submission_id and integrated validation. DB INSERT, concurrent submission and write RLS remain unverified. Supabase quota warning unresolved. Aim for one subject per day, 2–3 hours, reduced workload or rest when tired. ApplyFlow becomes implementation-first; theory and coding exercises only as needed. Design study on separate days. Prioritize continuity.

## Git / files

- `lib/validations/application-create.ts`
- `tests/application-form.test.ts`
- `app/app/applications/page.tsx` (read only)
- `types/application.ts` (read only)
