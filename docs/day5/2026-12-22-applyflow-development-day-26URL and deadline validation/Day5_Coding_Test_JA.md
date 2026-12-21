# ApplyFlow Day 05 — URLと応募締切日時の検証 — コーディング復習

> 実際の誤りを復習する任意資料。追加試験や採点は不要。

## D5-01. 閏年の条件は？

```ts
// TODO (optional)
```

<details><summary>復習用解答例</summary>

```ts
year % 400 === 0 || (year % 4 === 0 && year % 100 !== 0)
```

</details>

## D5-02. 正規表現に渡す値は？

```ts
// TODO (optional)
```

<details><summary>復習用解答例</summary>

```ts
pattern.exec(normalized)
```

</details>

## D5-03. 秒が省略された場合は？

```ts
// TODO (optional)
```

<details><summary>復習用解答例</summary>

```ts
Number(match[6] ?? "0")
```

</details>

## D5-04. 時刻の範囲外条件は？

```ts
// TODO (optional)
```

<details><summary>復習用解答例</summary>

```ts
hours < 0 || hours > 23
```

</details>

## D5-05. 14時間オフセットの制限は？

```ts
// TODO (optional)
```

<details><summary>復習用解答例</summary>

```ts
offsetHours === 14 && offsetMinutes !== 0
```

</details>

## D5-06. UTC年の範囲外条件は？

```ts
// TODO (optional)
```

<details><summary>復習用解答例</summary>

```ts
utcYear < 1 || utcYear > 9999
```

</details>

## D5-07. Invalid Date の検査方法は？

```ts
// TODO (optional)
```

<details><summary>復習用解答例</summary>

```ts
Number.isNaN(date.getTime())
```

</details>

## D5-08. 検証関数の戻り値を比較するには？

```ts
// TODO (optional)
```

<details><summary>復習用解答例</summary>

```ts
assert.deepEqual(validateDeadlineAt(value), expected)
```

</details>

## T-67

次回作業（新規必須課題ではない）

<details><summary>復習用解答例</summary>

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
