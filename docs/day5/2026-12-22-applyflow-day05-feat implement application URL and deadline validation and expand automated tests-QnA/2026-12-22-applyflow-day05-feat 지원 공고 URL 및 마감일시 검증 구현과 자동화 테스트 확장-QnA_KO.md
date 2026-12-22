# ApplyFlow Day 05 — URL 및 마감일시 검증 — 문제·정답·해설

> 실제 학습 오류를 복습하는 선택 자료. 추가 시험이나 채점은 요구하지 않는다.

## D5-01. 윤년 조건은?

```ts
year % 400 === 0 || (year % 4 === 0 && year % 100 !== 0)
```

## D5-02. 정규식에 전달할 값은?

```ts
pattern.exec(normalized)
```

## D5-03. 초가 생략되면?

```ts
Number(match[6] ?? "0")
```

## D5-04. 허용 범위 밖의 시간은?

```ts
hours < 0 || hours > 23
```

## D5-05. 14시간 오프셋 제한은?

```ts
offsetHours === 14 && offsetMinutes !== 0
```

## D5-06. UTC 연도 범위 밖은?

```ts
utcYear < 1 || utcYear > 9999
```

## D5-07. Invalid Date 검사 방법은?

```ts
Number.isNaN(date.getTime())
```

## D5-08. 검증 함수 반환값 비교는?

```ts
assert.deepEqual(validateDeadlineAt(value), expected)
```

## T-67

윤년 `% 0`은 NaN이므로 `year % 400 === 0` 등으로 수정. 월 검사에서 year와 month 혼동, 독립 표현식 결과 미사용으로 9개 중 8개 오류 발생 후 수정(9/9). `typeof value === null`, `|| undefined`, `.trim` 참조를 실제 비교 및 호출로 수정. `pattern.exec(typeof normalized)`는 문자열 "string"을 검사하므로 `pattern.exec(normalized)`로 수정; 저장 파일에서 재발 확인 후 재수정. 시·분·초 경계의 <=/>= 오류와 초 기본값 NaN, 중복된 이전 코드 및 return 제거. 오프셋 범위 OR/AND 오류, UTC 연도 범위 AND 오류 수정. T-63 배열/문자열 혼동, T-64 공백 누락, T-65 함수 호출 및 test 범위 누락 수정. T-67은 정상 날짜 반환과 오류 기대값 불일치; 실제 테스트 소스 미확인으로 원인 추정만 가능.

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
