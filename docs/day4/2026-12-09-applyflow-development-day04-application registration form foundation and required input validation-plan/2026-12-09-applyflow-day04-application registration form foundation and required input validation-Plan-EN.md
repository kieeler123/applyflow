# ApplyFlow — Day 04 Learning Plan

> 2026-12-09 | Application Registration Form Foundation and Required Input Validation

## 1. Learning Overview

| Item            | Description                                              |
| --------------- | -------------------------------------------------------- |
| Project         | ApplyFlow                                                |
| Development Day | Day 04                                                   |
| Task ID         | AF-404                                                   |
| Main Topic      | Application registration form foundation                 |
| Technologies    | TypeScript, Next.js, Supabase, Node.js Test Runner       |
| Scope           | Input constraints, form state, required field validation |

## 2. Learning Objectives

- Establish the trust boundary for application registration.
- Understand the relationship between database fields and external input.
- Define the required registration form types.
- Implement a function that creates the initial form state.
- Validate required company name and position fields.
- Perform unit and regression testing.

## 3. Core Concepts

| Concept             | Description                                   |
| ------------------- | --------------------------------------------- |
| unknown             | A type for untrusted external input           |
| Type Narrowing      | Narrowing an input type using typeof          |
| Generic             | Reusing the validation result structure       |
| Discriminated Union | Distinguishing success and failure            |
| Early Return        | Returning immediately for invalid input       |
| trim()              | Removing leading and trailing whitespace      |
| Immutability        | Keeping separate form states independent      |
| UUID                | A unique identifier for submission requests   |
| Unit Test           | Verifying individual functions                |
| Regression Test     | Checking existing functionality after changes |

## 4. Key Questions

1. Why accept external input as unknown instead of string?
2. Why must type validation precede trim()?
3. How can success and failure be represented using types?
4. Why should a new initial state object be created each time?
5. Why should the submission ID be retained during retries?
6. Which boundary values should be tested for maximum length?
7. Does passing unit tests guarantee successful database insertion?

## 5. Development Tasks

| Task ID      | Description                                |
| ------------ | ------------------------------------------ |
| AF-404-01    | Review database schema and trust boundary  |
| AF-404-02    | Implement the registration form foundation |
| AF-404-03-01 | Design the individual validation structure |
| AF-404-03-02 | Implement required text validation         |

## 6. Target Files

- lib/constants/applications.ts
- types/application.ts
- lib/applications/form-state.ts
- lib/validations/application-create.ts
- tests/application-form.test.ts

## 7. Input Validation Rules

| Field         | Required |           Maximum Length |
| ------------- | -------- | -----------------------: |
| company_name  | Yes      |                      200 |
| position      | Yes      |                      200 |
| posting_url   | No       |                     2048 |
| deadline_at   | No       | Separate date validation |
| status        | Yes      |    Allowed status values |
| memo          | No       |                     5000 |
| submission_id | Yes      |                     UUID |

Prioritize validation of company_name and position.

URL, deadline, status, memo and UUID validation
will be implemented in later development stages.

## 8. Server Design

Process external input in the following order.

1. Validate the input type.
2. Normalize the string.
3. Check required input.
4. Validate maximum length.
5. Return the normalized value.
6. Return an error message on failure.

```typescript
type FieldValidationResult<T> =
  | {
      success: true;
      value: T;
    }
  | {
      success: false;
      error: string;
    };
```

## 9. Client Design

The initial registration form state includes:

- Processing status
- General message
- Field-level errors
- Input values
- Submission ID

Each form must have an independent state object.

When retrying the same submission,
retain the existing submission ID.

## 10. Coding Task

Implement a reusable function that validates
the company name and position fields.

```typescript
type RequiredTextField = "company_name" | "position";

function validateRequiredText(value: unknown, field: RequiredTextField) {
  // TODO: Validate the input type
  // TODO: Remove surrounding whitespace
  // TODO: Reject empty strings
  // TODO: Validate maximum length
  // TODO: Return the result
}
```

## 11. Testing Plan

- [ ] Verify field length constants.
- [ ] Verify the initial processing status.
- [ ] Verify the initial input values.
- [ ] Verify submission ID retention.
- [ ] Verify independent state object references.
- [ ] Accept valid required text.
- [ ] Reject empty strings.
- [ ] Reject non-string input.
- [ ] Accept 199 characters.
- [ ] Accept 200 characters.
- [ ] Reject 201 characters.
- [ ] Preserve existing status tests.

## 12. Verification Commands

```powershell
npx tsx --test tests/*.test.ts

npx tsc --noEmit

npm run lint

git diff --check
```

## 13. Completion Criteria

- Initial form state is generated correctly.
- Required field validation works correctly.
- Existing and newly added tests pass.
- TypeScript and ESLint report no errors.
- Actual verification results and unfinished tasks
  are recorded in the development journal.

## 14. Next Development Plan

Day 05 begins with posting URL and deadline validation.

Subsequent tasks include status, memo, submission ID
and integrated input validation.

## 15. Suggested Commit Message

feat: implement application form foundation and required input validation
