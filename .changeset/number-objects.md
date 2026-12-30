---
"intl-formats": major
---

Number formatters accept objects whose `valueOf()` returns a number, a bigint, or a number string, such as `Decimal` from `decimal.js`.
Remove the type argument from `createNumberFormat` and `createNumberFormatFactory`.
If your object only implements `toString()`, pass `String(value)`.
