# Numbers

`src/number.ts` wraps `Intl.NumberFormat` and follows the [shared contract](../architecture.md#shared-contract).

## Values

- Every value goes to `Intl.NumberFormat` as is.
- Do not convert a string to a number first: it would lose the digits that a number cannot hold.
- `Intl.NumberFormat` converts an object itself: with `Symbol.toPrimitive` if the object has it, otherwise with `valueOf()` if it returns a primitive value, and otherwise with `toString()`.
  The result must be a number, a bigint, or a number string.

## Types

- `Numberish` requires `valueOf()` to return a number, a bigint, or a string.
  It must not accept objects by `toString()`, which every object has.
- `Numberish` describes all the values, [rather than being the default of a type parameter](../decisions/types/object-values.md) that replaces it.
