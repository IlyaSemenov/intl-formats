// Loads the `Intl` types of the exported signatures for consumers whose `lib` lacks them; TypeScript emits the directive only with `preserve`.
/// <reference lib="es2020.intl" preserve="true" />

import type { FormatArgs } from "./format-args"
import { resolveFormatArgs } from "./format-args"

export type Numberish = number | bigint | string

/**
 * Create `format` function for the given locale and format options.
 */
export function createNumberFormat<T = Numberish>(
  locales?: Intl.LocalesArgument,
  options?: Intl.NumberFormatOptions,
): (value: T) => string
/**
 * Create `format` function for the given format options.
 */
export function createNumberFormat<T = Numberish>(
  options?: Intl.NumberFormatOptions,
): (value: T) => string

export function createNumberFormat<T = Numberish>(
  ...args: FormatArgs<Intl.NumberFormatOptions>
): (value: T) => string {
  const [locales, options] = resolveFormatArgs(args)
  const intlFormat = new Intl.NumberFormat(locales, options)

  /**
   * Format number.
   */
  return function format(value: T): string {
    // Cast to number because typescript/lib.es5.d.ts wrongly tells that string is not supported.
    return intlFormat.format(value as number)
  }
}

// Keep the overload with locales last so that `Parameters` includes the locales argument.

/**
 * Create a number formatter factory with the given default options.
 */
export function createNumberFormatFactory<T = Numberish>(
  factoryOptions?: Intl.NumberFormatOptions,
): (options?: Intl.NumberFormatOptions) => (value: T) => string
/**
 * Create a number formatter factory with the given locale and optional default options.
 */
export function createNumberFormatFactory<T = Numberish>(
  locales?: Intl.LocalesArgument,
  factoryOptions?: Intl.NumberFormatOptions,
): (options?: Intl.NumberFormatOptions) => (value: T) => string

export function createNumberFormatFactory<T = Numberish>(
  ...args: FormatArgs<Intl.NumberFormatOptions>
): (options?: Intl.NumberFormatOptions) => (value: T) => string {
  const [locales, factoryOptions] = resolveFormatArgs(args)

  /**
   * Create `formatNumber` function for the given format options.
   */
  return function _createNumberFormat(options) {
    return createNumberFormat<T>(
      locales,
      factoryOptions ? { ...factoryOptions, ...options } : options,
    )
  }
}
