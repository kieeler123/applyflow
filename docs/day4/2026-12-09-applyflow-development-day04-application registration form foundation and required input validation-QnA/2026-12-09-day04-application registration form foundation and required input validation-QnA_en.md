# Day 04 --- Questions & Answers

> ApplyFlow · 2026-12-09 · application registration form foundation and required input validation

## 1. Why use unknown?

```{=html}
<details>
```
```{=html}
<summary>
```
Model solution and explanation
```{=html}
</summary>
```
To check the actual type of external input rather than coerce it into a string.

```{=html}
</details>
```
## 2. When should trim run?

```{=html}
<details>
```
```{=html}
<summary>
```
Model solution and explanation
```{=html}
</summary>
```
After typeof narrowing and before required-value and length checks.

```{=html}
</details>
```
## 3. What is a discriminated union?

```{=html}
<details>
```
```{=html}
<summary>
```
Model solution and explanation
```{=html}
</summary>
```
A type that distinguishes success data from failure errors using success.

```{=html}
</details>
```
## 4. What do generics provide?

```{=html}
<details>
```
```{=html}
<summary>
```
Model solution and explanation
```{=html}
</summary>
```
FieldValidationResult`<T>`{=html} reuses the result shape with different success value types.

```{=html}
</details>
```
## 5. Why create fresh form state?

```{=html}
<details>
```
```{=html}
<summary>
```
Model solution and explanation
```{=html}
</summary>
```
To prevent mutations of values or errors from affecting another form.

```{=html}
</details>
```
## 6. Who supplies the submission ID?

```{=html}
<details>
```
```{=html}
<summary>
```
Model solution and explanation
```{=html}
</summary>
```
The caller; the factory neither generates nor validates it.

```{=html}
</details>
```
## 7. What happens at lengths 200 and 201?

```{=html}
<details>
```
```{=html}
<summary>
```
Model solution and explanation
```{=html}
</summary>
```
After normalization, 200 is accepted and 201 is rejected.

```{=html}
</details>
```
## 8. Why was length 204 accepted?

```{=html}
<details>
```
```{=html}
<summary>
```
Model solution and explanation
```{=html}
</summary>
```
Trimming four surrounding spaces reduced it to 200.

```{=html}
</details>
```
## 9. What was added to T-40?

```{=html}
<details>
```
```{=html}
<summary>
```
Model solution and explanation
```{=html}
</summary>
```
An assertion that stateB.values.submission_id equals SUBMISSION_ID_B.

```{=html}
</details>
```
## 10. How does assert differ from logging?

```{=html}
<details>
```
```{=html}
<summary>
```
Model solution and explanation
```{=html}
</summary>
```
It throws when the actual result differs from the expectation.

```{=html}
</details>
```
## 11. Do 40 tests guarantee DB insertion?

```{=html}
<details>
```
```{=html}
<summary>
```
Model solution and explanation
```{=html}
</summary>
```
No. They cover status and form foundations; actual INSERT remains untested.

```{=html}
</details>
```
## 12. Is URL validation complete?

```{=html}
<details>
```
```{=html}
<summary>
```
Model solution and explanation
```{=html}
</summary>
```
No. AF-404-03-03 implementation instructions were provided only.

```{=html}
</details>
```
