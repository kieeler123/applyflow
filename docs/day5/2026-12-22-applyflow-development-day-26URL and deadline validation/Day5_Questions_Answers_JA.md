# ApplyFlow Day 05 — URLと応募締切日時の検証 — 問題・解答・解説

> 実際の誤りを復習する任意資料。追加試験や採点は不要。

## D5-01. 閏年の条件は？

```ts
year % 400 === 0 || (year % 4 === 0 && year % 100 !== 0)
```

## D5-02. 正規表現に渡す値は？

```ts
pattern.exec(normalized)
```

## D5-03. 秒が省略された場合は？

```ts
Number(match[6] ?? "0")
```

## D5-04. 時刻の範囲外条件は？

```ts
hours < 0 || hours > 23
```

## D5-05. 14時間オフセットの制限は？

```ts
offsetHours === 14 && offsetMinutes !== 0
```

## D5-06. UTC年の範囲外条件は？

```ts
utcYear < 1 || utcYear > 9999
```

## D5-07. Invalid Date の検査方法は？

```ts
Number.isNaN(date.getTime())
```

## D5-08. 検証関数の戻り値を比較するには？

```ts
assert.deepEqual(validateDeadlineAt(value), expected)
```

## T-67

閏年の `% 0` はNaNなので `year % 400 === 0` 等に修正。year/monthの混同と式の結果未使用で月日数9件中8件不一致、修正後9/9。typeofとnullの比較、`|| undefined`、trimの未呼び出しを修正。`pattern.exec(typeof normalized)` は "string" を検査するため実値に変更し、保存ファイルでの再発も修正。時分秒の境界、秒のNaN、重複コードとreturnを修正。オフセットとUTC年のAND/ORを修正。T-63の配列、T-64の空白、T-65の関数呼び出しとtest範囲を修正。T-67は正常日時の戻り値とエラー期待値が不一致。実ソース未確認のため原因は推定。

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
