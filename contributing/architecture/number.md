# Numbers

`src/number.ts` wraps `Intl.NumberFormat` and follows the [shared contract](../architecture.md#shared-contract).

## Values

- Every value goes to `Intl.NumberFormat` as is.
- Do not convert a string to a number first: it would lose the digits that a number cannot hold.
- The cast to `number` only satisfies the types of TypeScript, which do not accept strings there.

## Custom number types

- The type parameter adds custom types, such as `Decimal`, for the type check only.
- `Intl.NumberFormat` converts such an object itself: with `valueOf()` if it returns a primitive value, and otherwise with `toString()`.
- The result of the conversion must be a number, a bigint, or a number string.
