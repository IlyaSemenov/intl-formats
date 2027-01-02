// Loads the `Intl` types of the exported signatures for consumers whose `lib` lacks them; TypeScript emits the directive only with `preserve`.
/// <reference lib="es2020.intl" preserve="true" />

import type { FormatArgs } from "./format-args"
import { mergeFormatOptions, resolveFormatArgs } from "./format-args"
import { createIntlFormatGetter } from "./intl-format"

// One type instead of a type parameter: see contributing/decisions/types/object-values.md.

/**
 * A number, a bigint, a number string, or an object whose `valueOf()` returns one of them, such as `Decimal` from decimal.js.
 *
 * It also accepts a `Date`, which is formatted as its timestamp, and `Temporal` objects, whose formatting throws an error.
 */
export type Numberish = number | bigint | string | { valueOf(): number | bigint | string }

/**
 * Function that formats a number.
 */
export type NumberFormatFn = (value: Numberish) => string

/**
 * Create a number formatter with an optional locale and format options.
 *
 * To follow a locale that changes, pass a function that returns the current one: it is called every time a number is formatted.
 */
export function createNumberFormat(...args: FormatArgs<Intl.NumberFormatOptions>): NumberFormatFn {
  const [locales, options] = resolveFormatArgs(args)
  const getIntlFormat = createIntlFormatGetter(
    locales,
    currentLocales => new Intl.NumberFormat(currentLocales, options),
  )

  return function format(value) {
    // Cast to `number`, because the types of `Intl` do not accept arbitrary strings and objects, which it formats too.
    return getIntlFormat().format(value as number)
  }
}

/**
 * Create a number formatter factory with an optional locale and default options.
 *
 * To follow a locale that changes, pass a function that returns the current one: it is called every time a number is formatted.
 */
export function createNumberFormatFactory(
  ...args: FormatArgs<Intl.NumberFormatOptions>
): (options?: Intl.NumberFormatOptions) => NumberFormatFn {
  const [locales, factoryOptions] = resolveFormatArgs(args)

  /**
   * Create `formatNumber` function for the given format options.
   */
  return function _createNumberFormat(options) {
    return createNumberFormat(locales, mergeFormatOptions(factoryOptions, options))
  }
}
