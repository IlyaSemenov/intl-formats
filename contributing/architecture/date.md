# Dates

`src/date.ts` wraps `Intl.DateTimeFormat` and follows the [shared contract](../architecture.md#shared-contract).

## Values

- A `Date` or a timestamp goes to `Intl.DateTimeFormat` as is.
- A string goes through `new Date()`, because `Intl.DateTimeFormat` does not accept strings.

## Differences between runtimes

- Node.js joins an English date and time with ", ", and Bun with " at ".
