// Loads the `Intl` types of the exported signatures for consumers whose `lib` lacks them; TypeScript emits the directives only with `preserve`.
/// <reference lib="es2020.intl" preserve="true" />
/// <reference lib="es2025.intl" preserve="true" />

import type { FormatArgs } from "./format-args"
import { mergeFormatOptions, resolveFormatArgs } from "./format-args"
import { createIntlFormatGetter } from "./intl-format"

/**
 * Function that formats a duration, given as an object with the number of each unit, such as `{ hours: 1, minutes: 30 }`.
 *
 * The object must have at least one unit.
 * All values must be integers, and all nonzero values must have the same sign.
 */
export type DurationFormatFn = (
  duration: Partial<Record<Intl.DurationFormatUnit, number>>,
) => string

/**
 * Create a duration formatter with an optional locale and format options.
 *
 * To follow a locale that changes, pass a function that returns the current one: it is called every time a duration is formatted.
 */
export function createDurationFormat(
  ...args: FormatArgs<Intl.DurationFormatOptions>
): DurationFormatFn {
  const [locales, options] = resolveFormatArgs(args)
  const getIntlFormat = createIntlFormatGetter(
    locales,
    currentLocales => new Intl.DurationFormat(currentLocales, options),
  )

  return function format(duration) {
    return getIntlFormat().format(duration)
  }
}

/**
 * Create a duration formatter factory with an optional locale and default options.
 *
 * To follow a locale that changes, pass a function that returns the current one: it is called every time a duration is formatted.
 */
export function createDurationFormatFactory(
  ...args: FormatArgs<Intl.DurationFormatOptions>
): (options?: Intl.DurationFormatOptions) => DurationFormatFn {
  const [locales, factoryOptions] = resolveFormatArgs(args)

  /**
   * Create `formatDuration` function for the given format options.
   */
  return function _createDurationFormat(options) {
    return createDurationFormat(locales, mergeFormatOptions(factoryOptions, options))
  }
}
