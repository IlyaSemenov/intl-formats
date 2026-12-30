# Object values

`Intl.DateTimeFormat` formats `Temporal` objects and objects that it converts to a timestamp, such as those of dayjs.
`Intl.NumberFormat` formats objects that it converts to a number, such as those of decimal.js.
The formatters must accept them without naming their types: the package has no dependencies, and consumers with an older `lib` do not have the `Temporal` types.

## One type with `valueOf()`

`Dateish` includes `{ valueOf(): number }`, and `Numberish` includes `{ valueOf(): number | bigint | string }`.

```ts
createDateFormat("en")(Temporal.PlainDate.from("2022-02-01"))
createNumberFormat("en")(new Decimal("123.456"))
```

- Consumers pass objects without any type arguments.
- The functions have no type parameter, so `ReturnType` gives the type of the formatter that they return.
- `Dateish` accepts `Temporal.ZonedDateTime` and `Temporal.Duration`, for which `Intl.DateTimeFormat` throws an error.
- `Numberish` accepts a `Date`, which `Intl.NumberFormat` formats as its timestamp, and all `Temporal` objects, for which it throws an error.
- The types reject an object that has only `toString()`, although `Intl.NumberFormat` formats it if the string is a number.
- A function that consumers type as `DateFormatFn` or `NumberFormatFn` themselves must accept every value of `Dateish` or `Numberish`, respectively.

## Type parameter

The default type is `Date | number | string` for dates and `number | bigint | string` for numbers, and a type parameter replaces it.

```ts
createNumberFormat<number | Decimal>("en")(new Decimal("123.456"))
```

- Consumers choose which objects a formatter accepts, including those with only `toString()`.
- To accept more objects explicitly, consumers have to name their types.
- `ReturnType` gives a formatter of `unknown`, and TypeScript infers the parameter from the expected type, so a formatter of booleans compiles.
  Avoiding both takes `NoInfer` in the returned type and a second overload without the parameter, which must be the last one.
