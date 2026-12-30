# Date values

`Intl.DateTimeFormat` formats more objects than `Date`: `Temporal` objects, and objects of date libraries, which it converts to a timestamp.
The date formatters must accept them without naming the `Temporal` types, which consumers with an older `lib` do not have.

## One type with `valueOf()`

`Dateish` includes `{ valueOf(): number }`.

```ts
createDateFormat("en")(Temporal.PlainDate.from("2022-02-01"))
```

- Consumers pass date objects without any type arguments.
- The functions have no type parameter, so `ReturnType` gives the type of the formatter that they return.
- The types accept `Temporal.ZonedDateTime` and `Temporal.Duration`, for which `Intl.DateTimeFormat` throws an error.
- A function that consumers type as `DateFormatFn` themselves must accept all these objects.

## Type parameter

The default type is `Date | number | string`, and a type parameter replaces it.

```ts
type DateValue = Date | number | string | Temporal.PlainDate
createDateFormat<DateValue>("en")(Temporal.PlainDate.from("2022-02-01"))
```

- Consumers choose which objects a formatter accepts, and `DateFormatFn` keeps its default type.
- To accept more objects explicitly, consumers have to name their types.
- `ReturnType` gives a formatter of `unknown`, and TypeScript infers the parameter from the expected type, so a formatter of booleans compiles.
  Avoiding both takes `NoInfer` in the returned type and a second overload without the parameter, which must be the last one.
