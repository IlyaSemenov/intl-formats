# Dates

`src/date.ts` wraps `Intl.DateTimeFormat` and follows the [shared contract](../architecture.md#shared-contract).

## Values

- A string goes through `new Date()`, because `Intl.DateTimeFormat` does not parse ISO date strings.
- Any other value goes to `Intl.DateTimeFormat` as is.
- `Intl.DateTimeFormat` formats `Temporal.Instant` and the `Temporal.Plain*` types itself, if their calendar and the options of the formatter fit them, and throws an error for other `Temporal` objects.
- `Intl.DateTimeFormat` converts any other object to a number, which must be a timestamp in milliseconds.

## Types

- `Dateish` must not name the `Temporal` types: that would require consumers to use a newer TypeScript `lib`.
  They match `{ valueOf(): number }`, because TypeScript declares their `valueOf()` as returning `never`.
- `Dateish` describes all the values, [rather than being the default of a type parameter](../decisions/types/date-values.md) that replaces it, as in the number formatters.

## Differences between runtimes

- Node.js joins an English date and time with ", ", and Bun with " at ".
