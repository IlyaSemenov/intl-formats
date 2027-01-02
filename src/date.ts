// Loads the `Intl` types of the exported signatures for consumers whose `lib` lacks them; TypeScript emits the directive only with `preserve`.
/// <reference lib="es2020.intl" preserve="true" />

import type { FormatArgs } from "./format-args"
import { mergeFormatOptions, resolveFormatArgs } from "./format-args"
import { createIntlFormatGetter } from "./intl-format"

// One type instead of a type parameter: see contributing/decisions/types/object-values.md.

/**
 * A `Date`, a timestamp in milliseconds, an ISO string, or an object whose `valueOf()` returns a timestamp in milliseconds.
 *
 * It also accepts `Temporal` objects, but formatting a `Temporal.ZonedDateTime` or a `Temporal.Duration` throws an error.
 */
export type Dateish = Date | number | string | { valueOf(): number }

/**
 * Function that formats a date.
 */
export type DateFormatFn = (date: Dateish) => string

/**
 * Create a date formatter with an optional locale and format options.
 *
 * To follow a locale that changes, pass a function that returns the current one: it is called every time a date is formatted.
 */
export function createDateFormat(...args: FormatArgs<Intl.DateTimeFormatOptions>): DateFormatFn {
  const [locales, options] = resolveFormatArgs(args)
  const getIntlFormat = createIntlFormatGetter(
    locales,
    currentLocales => new Intl.DateTimeFormat(currentLocales, options),
  )

  return function format(date) {
    // Cast to `Date`, because the types of `Intl` do not accept arbitrary objects with a numeric `valueOf()`, which it formats too.
    return getIntlFormat().format(typeof date === "string" ? new Date(date) : (date as Date))
  }
}

/**
 * Create a date formatter factory with an optional locale and default options.
 *
 * To follow a locale that changes, pass a function that returns the current one: it is called every time a date is formatted.
 */
export function createDateFormatFactory(
  ...args: FormatArgs<Intl.DateTimeFormatOptions>
): (options?: Intl.DateTimeFormatOptions) => DateFormatFn {
  const [locales, factoryOptions] = resolveFormatArgs(args)

  /**
   * Create `formatDate` function for the given format options.
   */
  return function _createDateFormat(options) {
    return createDateFormat(locales, mergeFormatOptions(factoryOptions, options))
  }
}
