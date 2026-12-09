# Day 2 — Experience CRUD and security — Coding test

> 2026-11-22

New practice exercises based on development records. Example code is not a complete reconstruction and has not been execution-tested. Five points per question (requirements 3, edge cases 2). Use a separate practice branch/database; consult local Next.js version documentation.

## D2-01. STAR input model (Basic)

**Question:** Define an input type for title, organization, role, dates, Situation, Task, Action, Result and Reflection.

**Grading criteria:** Distinguish required title from optional fields.

**Your answer:**

    TODO

- [ ] Completed
- [ ] Edge cases checked

## D2-02. Title and date validation (Intermediate)

**Question:** Validate a title of 1–200 characters, real ISO dates and start date ≤ end date.

**Grading criteria:** Reject 2026-02-30 and allow blank optional dates.

**Your answer:**

    TODO

- [ ] Completed
- [ ] Edge cases checked

## D2-03. Owner-only detail retrieval (Intermediate)

**Question:** Query by both authenticated user and experience ID; return 404 for a missing row.

**Grading criteria:** Distinguish query errors from missing rows.

**Your answer:**

    TODO

- [ ] Completed
- [ ] Edge cases checked

## D2-04. RLS policies (Intermediate)

**Question:** Write SELECT/INSERT/UPDATE/DELETE policies allowing authenticated users to access only their own experiences.

**Grading criteria:** UPDATE requires both USING and WITH CHECK.

**Your answer:**

    TODO

- [ ] Completed
- [ ] Edge cases checked

## D2-05. Duplicate submission prevention (Advanced)

**Question:** Design a database constraint and flow so two requests with the same submission ID create only one row.

**Grading criteria:** Reuse the UUID for the same logical request and retrieve the owner's existing row on conflict.

**Your answer:**

    TODO

- [ ] Completed
- [ ] Edge cases checked

## D2-06. Deletion and verification (Intermediate)

**Question:** Write owner-scoped deletion and verify the deleted row.

**Grading criteria:** Do not treat zero affected rows as success.

**Your answer:**

    TODO

- [ ] Completed
- [ ] Edge cases checked

Source: previous Korean study materials and supplied development records.
