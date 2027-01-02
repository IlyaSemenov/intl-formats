# Durations

`src/duration.ts` wraps `Intl.DurationFormat` and follows the [shared contract](../architecture.md#shared-contract).

## Values

- An object with units goes to `Intl.DurationFormat` as is, and `Intl.DurationFormat` rejects an object without units, fractions, and nonzero values of different signs.
- A `Temporal.Duration` has the same properties, so it needs no type of its own.
- The types reject an ISO string, such as `"PT1H30M"`: runtimes without `Temporal`, such as Node.js 24, throw an error for it.

## Older browsers

- `Intl.DurationFormat` must not be accessed before a formatter is created, so that the package loads in browsers without it, and a polyfill can be loaded after the package.

## Differences between runtimes

- In the German `long` style, Node.js joins two units with ", ", and Bun with " und ".
