// Loads the `Intl` types of the exported signatures for consumers whose `lib` lacks them; TypeScript emits the directive only with `preserve`.
/// <reference lib="es2020.intl" preserve="true" />

import type { FormatArgs } from "./format-args"
import { resolveFormatArgs } from "./format-args"

export type DateFormatFn = (date: Date | number | string) => string

/**
 * Create `formatDate` function for the given locale and format options.
 */
export function createDateFormat(
  locales?: Intl.LocalesArgument,
  options?: Intl.DateTimeFormatOptions,
): DateFormatFn
/**
 * Create `formatDate` function for the given format options.
 */
export function createDateFormat(options?: Intl.DateTimeFormatOptions): DateFormatFn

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

// Keep the overload with locales last so that `Parameters` includes the locales argument.

/**
 * Create a date formatter factory with the given default options.
 */
export function createDateFormatFactory(
  factoryOptions?: Intl.DateTimeFormatOptions,
): (options?: Intl.DateTimeFormatOptions) => DateFormatFn
/**
 * Create a date formatter factory with the given locale and optional default options.
 */
export function createDateFormatFactory(
  locales?: Intl.LocalesArgument,
  factoryOptions?: Intl.DateTimeFormatOptions,
): (options?: Intl.DateTimeFormatOptions) => DateFormatFn

export function createDateFormatFactory(
  ...args: FormatArgs<Intl.DateTimeFormatOptions>
): (options?: Intl.DateTimeFormatOptions) => DateFormatFn {
  const [locales, factoryOptions] = resolveFormatArgs(args)

  /**
   * Create `formatDate` function for the given format options.
   */
  return function _createDateFormat(options) {
    return createDateFormat(locales, factoryOptions ? { ...factoryOptions, ...options } : options)
  }
}
