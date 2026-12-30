# intl-formats

Functional wrappers around `Intl.DateTimeFormat`, `Intl.NumberFormat`, and `Intl.DurationFormat`.

## Install

```sh
npm install intl-formats
```

intl-formats runs on Node.js 24 or newer, Bun 1.4 or newer, and in modern browsers.
The package is published as ESM only.

The type definitions require TypeScript 6.0 or newer.

## Format values

```ts
import { createDateFormat, createNumberFormat } from "intl-formats"

// Create formatters using system default locale.
const formatLocalDate = createDateFormat({ dateStyle: "medium", timeStyle: "medium" })
const formatLocalNumber = createNumberFormat({ minimumFractionDigits: 2 })

// ...or with specific locale.
const formatDate = createDateFormat("en", { dateStyle: "medium", timeStyle: "medium" })
const formatNumber = createNumberFormat("en", { minimumFractionDigits: 2 })

// Format Date object, timestamp, or ISO string.
const strDate = formatDate(new Date()) // Apr 19, 2024, 3:50:42 PM

// Format number or bigint.
const strNumber = formatNumber(12345) // 12,345.00
```

You can also pass an `Intl.Locale` object or an array of locales.
For an array, `Intl` uses the first supported locale.

> 💡 **PRO TIP:** In browsers, you will usually want to use `navigator.languages` for the locale!

## Create formatter factory

```ts
import { createDateFormatFactory, createNumberFormatFactory } from "intl-formats"

// Format dates and numbers in German.
const createDateFormat = createDateFormatFactory("de")
const createNumberFormat = createNumberFormatFactory("de")

// Create formatters.
const formatDate = createDateFormat({ dateStyle: "medium" })
const formatNumber = createNumberFormat({ minimumFractionDigits: 2 })

// Format values.
const strDate = formatDate(new Date()) // 19.04.2024
const strNumber = formatNumber(12345) // 12.345,00
```

Pass default options to share them between the formatters:

```ts
// Format dates in UTC using system default locale.
const createUTCDateFormat = createDateFormatFactory({ timeZone: "UTC" })

// ...or with specific locale.
const createGermanUTCDateFormat = createDateFormatFactory("de", { timeZone: "UTC" })

// Create formatters.
const formatUTCDate = createUTCDateFormat({ dateStyle: "medium" })
const formatUTCTime = createUTCDateFormat({ timeStyle: "short" })
```

The options of a formatter override the default options.

## Format calendar dates

A date string in the form `YYYY-MM-DD` means midnight in UTC, so in time zones behind UTC, such as in New York, it is formatted as the previous day.
To keep the day, format it in UTC:

```ts
import { createDateFormat } from "intl-formats"

const formatCalendarDate = createDateFormat("en", { dateStyle: "medium", timeZone: "UTC" })

formatCalendarDate("2022-02-01") // Feb 1, 2022
```

## Format `Temporal` and other date objects

Pass a `Temporal.Instant` or a `Temporal.Plain*` object directly to a date formatter:

```ts
import { createDateFormat } from "intl-formats"

const formatDate = createDateFormat("en", { dateStyle: "medium" })

formatDate(Temporal.PlainDate.from("2022-02-01")) // Feb 1, 2022
```

`Temporal.ZonedDateTime` cannot be formatted.
Convert it with `toPlainDateTime()` to show its own date and time, or with `toInstant()` to show them in the time zone of the formatter.
For `Temporal.Duration`, use [`createDurationFormat`](#format-durations).

Objects from date libraries also work if their `valueOf()` returns a timestamp in milliseconds.

## Format durations

To format a duration, such as the length of a video, pass an object with a count for each unit:

```ts
import { createDurationFormat } from "intl-formats"

const formatDuration = createDurationFormat("en", { style: "short" })
const formatPlaybackTime = createDurationFormat("en", { style: "digital" })

formatDuration({ hours: 1, minutes: 30 }) // 1 hr, 30 min
formatPlaybackTime({ hours: 1, minutes: 30 }) // 1:30:00

formatDuration({ minutes: 90 }) // 90 min
formatDuration({ minutes: 0 }) // Empty string.
```

Pass whole numbers: for a fraction of a second, add `milliseconds`.
To show zero minutes as `0 min`, pass the option `minutesDisplay: "always"`.

To share a locale and options between duration formatters, use `createDurationFormatFactory`.

`Intl.DurationFormat` is available in Chrome 129, Firefox 136, Safari 16.4, and later versions.
For older browsers, load a polyfill, such as [`@formatjs/intl-durationformat`](https://formatjs.github.io/docs/polyfills/intl-durationformat/), before creating a formatter.

## Custom number types

To support formatting custom number types, such as `Decimal` coming from `decimal.js`, pass a generic type to either `createNumberFormat` or `createNumberFormatFactory`:

```ts
import { Decimal } from "decimal.js"
import { createNumberFormatFactory } from "intl-formats"
import type { Numberish } from "intl-formats"

const createNumberFormat = createNumberFormatFactory<Numberish | Decimal>("de")
const formatNumber = createNumberFormat({ minimumFractionDigits: 2 })

formatNumber(new Decimal("123.456")) // Type checked.
```

The respective objects should have proper `toString()` implementation for this to actually work in runtime.
