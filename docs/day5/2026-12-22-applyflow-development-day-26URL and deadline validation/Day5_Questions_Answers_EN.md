# ApplyFlow Day 05 — URL and deadline validation — Questions, Answers and Explanations

> Optional review of actual mistakes; no additional exam or grading required.

## D5-01. What is the leap-year rule?

```ts
year % 400 === 0 || (year % 4 === 0 && year % 100 !== 0)
```

## D5-02. What should the regex receive?

```ts
pattern.exec(normalized)
```

## D5-03. How to default omitted seconds?

```ts
Number(match[6] ?? "0")
```

## D5-04. How to reject out-of-range hours?

```ts
hours < 0 || hours > 23
```

## D5-05. How to enforce the 14-hour offset boundary?

```ts
offsetHours === 14 && offsetMinutes !== 0
```

## D5-06. How to reject out-of-range UTC years?

```ts
utcYear < 1 || utcYear > 9999
```

## D5-07. How to detect Invalid Date?

```ts
Number.isNaN(date.getTime())
```

## D5-08. How to compare the validator result?

```ts
assert.deepEqual(validateDeadlineAt(value), expected)
```

## T-67

Fixed leap-year `% 0` (NaN) to divisibility checks. Month helper confused year/month and discarded expression results; 8 of 9 outputs wrong, corrected to 9/9. Fixed typeof/null comparisons, `|| undefined`, and uncalled trim. `pattern.exec(typeof normalized)` tested "string" rather than the input; fixed and rechecked saved source after recurrence. Corrected inclusive time rejection, missing seconds NaN, duplicate blocks and returns. Fixed AND/OR in offset and UTC year bounds. Corrected T-63 array vs string, T-64 missing spaces, T-65 missing function call and test scope. T-67 returned a valid timestamp while expecting an error; exact source not inspected, so cause remains provisional.

```ts
test("T-67: 일반 문자열 거부", () => {
  for (const value of ["invalid", "abc"]) {
    assert.deepEqual(validateDeadlineAt(value), {
      success: false,
      error: "올바른 마감일시 형식을 입력해 주세요.",
    });
  }
});
```
