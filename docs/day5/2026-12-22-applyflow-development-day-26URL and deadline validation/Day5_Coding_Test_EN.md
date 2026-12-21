# ApplyFlow Day 05 — URL and deadline validation — Coding Review

> Optional review of actual mistakes; no additional exam or grading required.

## D5-01. What is the leap-year rule?

```ts
// TODO (optional)
```

<details><summary>Review answer example</summary>

```ts
year % 400 === 0 || (year % 4 === 0 && year % 100 !== 0)
```

</details>

## D5-02. What should the regex receive?

```ts
// TODO (optional)
```

<details><summary>Review answer example</summary>

```ts
pattern.exec(normalized)
```

</details>

## D5-03. How to default omitted seconds?

```ts
// TODO (optional)
```

<details><summary>Review answer example</summary>

```ts
Number(match[6] ?? "0")
```

</details>

## D5-04. How to reject out-of-range hours?

```ts
// TODO (optional)
```

<details><summary>Review answer example</summary>

```ts
hours < 0 || hours > 23
```

</details>

## D5-05. How to enforce the 14-hour offset boundary?

```ts
// TODO (optional)
```

<details><summary>Review answer example</summary>

```ts
offsetHours === 14 && offsetMinutes !== 0
```

</details>

## D5-06. How to reject out-of-range UTC years?

```ts
// TODO (optional)
```

<details><summary>Review answer example</summary>

```ts
utcYear < 1 || utcYear > 9999
```

</details>

## D5-07. How to detect Invalid Date?

```ts
// TODO (optional)
```

<details><summary>Review answer example</summary>

```ts
Number.isNaN(date.getTime())
```

</details>

## D5-08. How to compare the validator result?

```ts
// TODO (optional)
```

<details><summary>Review answer example</summary>

```ts
assert.deepEqual(validateDeadlineAt(value), expected)
```

</details>

## T-67

Next work (not a new mandatory exercise)

<details><summary>Review answer example</summary>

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

</details>
