# ApplyFlow Day 05 — URL 및 마감일시 검증 — 코딩테스트 복습

> 실제 학습 오류를 복습하는 선택 자료. 추가 시험이나 채점은 요구하지 않는다.

## D5-01. 윤년 조건은?

```ts
// TODO (optional)
```

<details><summary>복습용 예제 답안</summary>

```ts
year % 400 === 0 || (year % 4 === 0 && year % 100 !== 0)
```

</details>

## D5-02. 정규식에 전달할 값은?

```ts
// TODO (optional)
```

<details><summary>복습용 예제 답안</summary>

```ts
pattern.exec(normalized)
```

</details>

## D5-03. 초가 생략되면?

```ts
// TODO (optional)
```

<details><summary>복습용 예제 답안</summary>

```ts
Number(match[6] ?? "0")
```

</details>

## D5-04. 허용 범위 밖의 시간은?

```ts
// TODO (optional)
```

<details><summary>복습용 예제 답안</summary>

```ts
hours < 0 || hours > 23
```

</details>

## D5-05. 14시간 오프셋 제한은?

```ts
// TODO (optional)
```

<details><summary>복습용 예제 답안</summary>

```ts
offsetHours === 14 && offsetMinutes !== 0
```

</details>

## D5-06. UTC 연도 범위 밖은?

```ts
// TODO (optional)
```

<details><summary>복습용 예제 답안</summary>

```ts
utcYear < 1 || utcYear > 9999
```

</details>

## D5-07. Invalid Date 검사 방법은?

```ts
// TODO (optional)
```

<details><summary>복습용 예제 답안</summary>

```ts
Number.isNaN(date.getTime())
```

</details>

## D5-08. 검증 함수 반환값 비교는?

```ts
// TODO (optional)
```

<details><summary>복습용 예제 답안</summary>

```ts
assert.deepEqual(validateDeadlineAt(value), expected)
```

</details>

## T-67

다음 작업 (새로운 필수 학습 과제 아님)

<details><summary>복습용 예제 답안</summary>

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
