// Loads the `Intl` types of the exported signatures for consumers whose `lib` lacks them; TypeScript emits the directive only with `preserve`.
/// <reference lib="es2020.intl" preserve="true" />

import type { FormatArgs } from "./format-args"
import { mergeFormatOptions, resolveFormatArgs } from "./format-args"

export type DateFormatFn = (date: Date | number | string) => string

/**
 * Create a date formatter with an optional locale and format options.
 */
export function createDateFormat(...args: FormatArgs<Intl.DateTimeFormatOptions>): DateFormatFn {
  const [locales, options] = resolveFormatArgs(args)
  const intlFormat = new Intl.DateTimeFormat(locales, options)

  /**
   * Format date/time.
   *
   * @argument date - Date, timestamp or ISO string.
   */
  return function format(date) {
    return intlFormat.format(typeof date === "string" ? new Date(date) : date)
  }
}

/**
 * Create a date formatter factory with an optional locale and default options.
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
