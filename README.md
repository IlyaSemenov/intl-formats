# intl-formats

Functional wrappers around `Intl.DateTimeFormat`, `Intl.NumberFormat`, and `Intl.DurationFormat` for formatting dates, numbers, and durations.

Choose a locale and a format once, and call the resulting function wherever you need it:

```ts
import { createDateFormat, createDurationFormat, createNumberFormat } from "intl-formats"

const formatDate = createDateFormat("en", { dateStyle: "medium" })
const formatPrice = createNumberFormat("en", { style: "currency", currency: "USD" })
const formatDuration = createDurationFormat("en", { style: "short" })

formatDate("2026-02-01T12:00:00") // Feb 1, 2026
formatPrice(1234.5) // $1,234.50
formatDuration({ hours: 1, minutes: 30 }) // 1 hr, 30 min
```

Why use it instead of calling `Intl` directly:

- **Shared settings.** [Create multiple formatters with the same locale and default options](#share-settings-between-formatters), such as the time zone.
- **More input types.** Pass ISO date strings without parsing them, and objects from libraries such as Day.js or `decimal.js` without TypeScript errors.

The formatting options are the same as in `Intl`.
The package is less than 1 kB of gzipped JavaScript, with no dependencies.

## Install

```sh
npm install intl-formats
```

intl-formats runs on Node.js 24 or newer, Bun 1.4 or newer, and in modern browsers.
The package is published as ESM only, and its type definitions require TypeScript 6.0 or newer.

## Choose a locale

Pass a locale as the first argument, or omit it to use the default locale of the browser or the server:

```ts
const formatGermanDate = createDateFormat("de", { dateStyle: "medium" })
const formatLocalDate = createDateFormat({ dateStyle: "medium" })
```

If your application has a language setting, pass the selected language.
To follow the language preferences of the browser instead, pass `navigator.languages`: the default locale can differ from them.

From an array of locales, `Intl` uses the first supported one.
You can also pass an `Intl.Locale` object.

### Follow the current language

If the language can change while your application runs, pass a function that returns the current locale.
For example, with `getLocale` from [wortlaut](https://ilyasemenov.github.io/wortlaut/), a type-safe i18n library:

```ts
import { createDateFormatFactory } from "intl-formats"
import { getLocale } from "wortlaut"

const createDateFormat = createDateFormatFactory(getLocale, { timeZone: "UTC" })
const formatDate = createDateFormat({ dateStyle: "medium" })

formatDate("2026-02-01") // Feb 1, 2026
// After the user switches to German:
formatDate("2026-02-01") // 01.02.2026
```

The function is called every time a value is formatted, so the same formatters also work on a server that [handles each request in its language](https://ilyasemenov.github.io/wortlaut/locale#use-a-different-language-for-each-request).
To update text that is already on the page, format the values again after the language changes.

You can pass `getLocale` in place of a locale to any function of the package, such as `createNumberFormat`.

## Share settings between formatters

To keep the formats of an application consistent, create them in one module with factories that hold the locale and the default options:

```ts
// formats.ts
import { createDateFormatFactory, createNumberFormatFactory } from "intl-formats"

const createDateFormat = createDateFormatFactory("de", { timeZone: "Europe/Berlin" })
const createNumberFormat = createNumberFormatFactory("de")

export const formatDate = createDateFormat({ dateStyle: "medium" })
export const formatTime = createDateFormat({ timeStyle: "short" })
export const formatPrice = createNumberFormat({ style: "currency", currency: "EUR" })
```

Then import the formatters where you need them:

```ts
import { formatPrice, formatTime } from "./formats"

formatTime("2026-02-01T12:00:00Z") // 13:00
formatPrice(1234.5) // 1.234,50 €
```

The options of a formatter override the default options.

Both arguments of a factory are optional, so you can also share only the options, such as `createDateFormatFactory({ timeZone: "UTC" })`.
For durations, use `createDurationFormatFactory`.

## Format dates

Pass a `Date`, a timestamp in milliseconds, or an ISO string:

```ts
const formatDate = createDateFormat("en", { dateStyle: "long", timeZone: "UTC" })

formatDate(new Date(0)) // January 1, 1970
formatDate(0) // January 1, 1970
formatDate("2026-02-01T12:00:00Z") // February 1, 2026
```

Without the `timeZone` option, dates are formatted in the time zone of the browser or the server.
See the [`Intl.DateTimeFormat` options](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/DateTimeFormat/DateTimeFormat#options) for all available formats.

### Calendar dates

To format a date stored as a `YYYY-MM-DD` string, such as a birthday, set the time zone to UTC:

```ts
const formatBirthday = createDateFormat("en", { dateStyle: "medium", timeZone: "UTC" })

formatBirthday("2026-02-01") // Feb 1, 2026
```

Such a string means midnight in UTC, so in time zones behind UTC, such as in New York, it would be formatted as the previous day.

### `Temporal` and date libraries

Pass a `Temporal.Instant` or a `Temporal.Plain*` object directly:

```ts
const formatDate = createDateFormat("en", { dateStyle: "medium" })

formatDate(Temporal.PlainDate.from("2026-02-01")) // Feb 1, 2026
```

`Temporal.ZonedDateTime` cannot be formatted.
Convert it with `toPlainDateTime()` to show its own date and time, or with `toInstant()` to show them in the time zone of the formatter.

Objects from Day.js, Luxon, Moment.js, and other libraries work if their `valueOf()` returns a timestamp in milliseconds.
They are formatted in the time zone of the formatter, not in their own.

## Format numbers

Pass a number, a bigint, or a number string:

```ts
const formatNumber = createNumberFormat("en", { minimumFractionDigits: 2 })
const formatCompact = createNumberFormat("en", { notation: "compact" })
const formatPercent = createNumberFormat("en", { style: "percent" })

formatNumber(12345) // 12,345.00
formatCompact(1234567) // 1.2M
formatPercent(0.25) // 25%
```

See the [`Intl.NumberFormat` options](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/NumberFormat/NumberFormat#options) for currencies, units, rounding, and other formats.

### `Decimal` and other number objects

Pass a `Decimal` directly to avoid losing digits by converting it to a JavaScript number first:

```ts
import { Decimal } from "decimal.js"

formatNumber(new Decimal("12345678901234567890.12")) // 12,345,678,901,234,567,890.12
```

Objects from `big.js`, `bignumber.js`, and other libraries work if their `valueOf()` returns a number, a bigint, or a number string.

## Format durations

To format a duration, such as the length of a video, pass an object with a count for each unit:

```ts
const formatDuration = createDurationFormat("en", { style: "short" })
const formatPlaybackTime = createDurationFormat("en", { style: "digital" })

formatDuration({ hours: 1, minutes: 30 }) // 1 hr, 30 min
formatPlaybackTime({ hours: 1, minutes: 30 }) // 1:30:00

formatDuration({ minutes: 90 }) // 90 min
formatDuration({ minutes: 0 }) // Empty string.
```

Pass whole numbers: for a fraction of a second, add `milliseconds`.
To show zero minutes as `0 min`, pass the option `minutesDisplay: "always"`.
See the [`Intl.DurationFormat` options](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/DurationFormat/DurationFormat#options) for all available formats.

You can also pass a `Temporal.Duration`.

### Older browsers

`Intl.DurationFormat` is available in Chrome 129, Firefox 136, Safari 16.4, and later versions.
For older browsers, load a polyfill, such as [`@formatjs/intl-durationformat`](https://formatjs.github.io/docs/polyfills/intl-durationformat/), before creating a formatter.
