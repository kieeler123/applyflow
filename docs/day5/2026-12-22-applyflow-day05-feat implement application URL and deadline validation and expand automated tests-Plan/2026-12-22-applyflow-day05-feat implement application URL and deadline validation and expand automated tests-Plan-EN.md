# ApplyFlow — Day 05 Learning Plan

> 2026-12-22 | Posting URL and Deadline Validation

## 1. Learning Overview

| Item            | Description                                                     |
| --------------- | --------------------------------------------------------------- |
| Project         | ApplyFlow                                                       |
| Development Day | Day 05                                                          |
| Task ID         | AF-404-03                                                       |
| Previous Work   | Day 04 required input validation                                |
| Main Topic      | URL and deadline validation                                     |
| Technologies    | TypeScript, URL, Date, Regular Expressions, Node.js Test Runner |

## 2. Learning Objectives

- Understand posting URL validation requirements.
- Test valid and invalid URLs.
- Calculate leap years and days in each month.
- Extract date and time components using regular expressions.
- Verify that calendar dates actually exist.
- Validate timezone offsets.
- Normalize valid timestamps into UTC ISO strings.
- Write unit and regression tests.

## 3. Previous Development Progress

Day 04 covered the following tasks:

- Input length constants
- Application registration form types
- Initial form state generation
- Company name validation
- Position validation
- Preservation of existing status tests

Baseline regression result: 40 tests passed.

## 4. Core Learning Concepts

| Concept            | Description                              |
| ------------------ | ---------------------------------------- |
| URL                | URL structure and parsing                |
| Protocol           | HTTP, HTTPS and disallowed protocols     |
| Optional Value     | Normalization of optional input to null  |
| Regular Expression | Date and time syntax validation          |
| Capture Group      | Extracting specific regex matches        |
| Remainder Operator | Divisibility and leap-year calculations  |
| Leap Year          | Distinguishing leap and common years     |
| Number()           | Converting strings into numbers          |
| Nullish Coalescing | Default handling for null and undefined  |
| Logical OR         | Checking out-of-range conditions         |
| Logical AND        | Checking simultaneous conditions         |
| Date               | Date objects and automatic normalization |
| UTC                | Coordinated Universal Time               |
| Timezone Offset    | Difference from UTC                      |
| ISO String         | Consistent serialized timestamp format   |
| Boundary Test      | Verifying minimum and maximum values     |

## 5. Key Questions

1. Is successful URL parsing sufficient for validation?
2. Why allow only HTTP and HTTPS?
3. How should empty optional URLs be stored?
4. What are the boundary values for a maximum length of 2048?
5. Why can JavaScript Date normalize an invalid calendar date?
6. What is the correct leap-year calculation?
7. How does syntax validation differ from calendar validation?
8. How should omitted seconds receive a default value?
9. When should OR and AND be used?
10. Why check the year again after UTC conversion?

## 6. Development Tasks

| Task ID      | Description                               |
| ------------ | ----------------------------------------- |
| AF-404-03-03 | Posting URL validation and tests          |
| AF-404-03-04 | Deadline validation and UTC normalization |

### Subsequent Tasks

- Application status validation
- Memo validation
- Submission UUID validation
- Integrated input validation
- Connection to actual application registration

## 7. Target Files

- lib/validations/application-create.ts
- tests/application-form.test.ts
- lib/constants/applications.ts
- types/application.ts

The last two files are references for the existing
validation limits and type definitions.

## 8. Posting URL Validation Policy

| Input                              | Expected Result |
| ---------------------------------- | --------------- |
| https://example.com                | Accept          |
| http://example.com                 | Accept          |
| Empty string                       | null            |
| Whitespace-only string             | null            |
| null                               | null            |
| undefined                          | null            |
| Number or object                   | Reject          |
| javascript:                        | Reject          |
| ftp:                               | Reject          |
| URL containing credentials         | Reject          |
| URL containing internal whitespace | Reject          |
| URL containing backslashes         | Reject          |
| Ambiguous absolute URL             | Reject          |
| 2047 code units                    | Accept          |
| 2048 code units                    | Accept          |
| 2049 code units                    | Reject          |

## 9. Deadline Validation Policy

- Normalize empty optional inputs to null.
- Reject non-string input.
- Require an explicit timezone in accepted timestamps.
- Reject nonexistent calendar dates.
- Account for leap years.
- Validate hour, minute and second ranges.
- Allow timezone offsets up to ±14:00.
- Restrict years to 1–9999 before and after UTC conversion.
- Return a normalized UTC ISO string.

Past timestamps are not prohibited
by the current validation policy.

## 10. Server Design

Implement deadline validation in the following order.

- STEP 01: Handle null and undefined.
- STEP 02: Validate the input type.
- STEP 03: Trim whitespace and normalize empty strings.
- STEP 04: Validate the date/time format using regex.
- STEP 05: Validate year, month and day.
- STEP 06-A: Validate hours, minutes and seconds.
- STEP 06-B: Validate timezone offsets.
- STEP 07: Normalize to a UTC ISO string.

## 11. Key Implementation Examples

```typescript
function isLeapYear(year: number): boolean {
  if (year % 400 === 0) {
    return true;
  }

  if (year % 100 === 0) {
    return false;
  }

  return year % 4 === 0;
}
```

```typescript
function getDaysInMonth(year: number, month: number): number {
  if (!Number.isInteger(month) || month < 1 || month > 12) {
    return 0;
  }

  if (month === 2) {
    return isLeapYear(year) ? 29 : 28;
  }

  if ([4, 6, 9, 11].includes(month)) {
    return 30;
  }

  return 31;
}
```

```typescript
const seconds = Number(match[6] ?? "0");

if (hours < 0 || hours > 23) {
  return {
    success: false,
    error: "올바른 시간을 입력해 주세요.",
  };
}
```

## 12. Client Design

Prioritize server-side input validation
during this development stage.

When introducing a datetime-local input in the future,
convert its timezone-less value into a timestamp
with an explicit timezone before submitting it.

On validation failure, preserve the existing form state
and display field-level error messages.

## 13. Testing Plan

### URL Validation

- [ ] Valid HTTP and HTTPS URLs
- [ ] Empty and optional input
- [ ] Leading and trailing whitespace removal
- [ ] Invalid input types
- [ ] Unsupported protocols
- [ ] URLs containing credentials
- [ ] Invalid hosts
- [ ] Internal whitespace and control characters
- [ ] Maximum length boundaries

### Deadline Validation

- [ ] null and undefined
- [ ] Empty and whitespace-only strings
- [ ] Invalid input types
- [ ] Valid date/time syntax
- [ ] Invalid syntax
- [ ] Leap and common years
- [ ] Days per month
- [ ] Hour, minute and second boundaries
- [ ] Omitted seconds
- [ ] Fractional seconds
- [ ] Valid and invalid timezone offsets
- [ ] UTC date and year rollover
- [ ] UTC year boundaries

## 14. Verification Commands

```powershell
npx tsx --test tests/application-form.test.ts

npx tsx --test tests/*.test.ts

npx tsc --noEmit

npm run lint

git diff --check
```

## 15. Completion Criteria

- Valid, invalid and boundary URL tests pass.
- Nonexistent calendar dates are rejected.
- Valid timestamps are normalized into UTC ISO strings.
- Formal deadline validation tests pass.
- Existing regression tests continue to pass.
- Actual verification results and unfinished tasks are recorded.

## 16. Learning Management Principles

The primary goal of the development project
is to implement working features.

Theory and coding exercises are supplementary activities
for understanding problems encountered during development.

- Focus on one subject per day.
- Development, Japanese and design do not all need to be completed on the same day.
- Aim for two to three hours of focused work.
- Reduce the workload when energy is low.
- Continue unfinished tasks during the next session.
- Prioritize verification quality over the number of tests.

## 17. Next Development Plan

Complete the remaining formal deadline validation tests.

Then implement status, memo, submission ID
and integrated input validation.

## 18. Suggested Commit Message

feat: implement deadline validation and extend URL and deadline tests
