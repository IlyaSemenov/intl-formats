// One signature instead of overloads: see contributing/decisions/types/arguments-as-a-union.md.

/**
 * Locales of a formatter, or a function that returns the current ones.
 */
export type FormatLocales = Intl.LocalesArgument | (() => Intl.LocalesArgument)

/**
 * Arguments of a `create*Format` or `create*FormatFactory` function: locales or a function that returns them, optionally followed by format options, or format options alone.
 */
export type FormatArgs<Options> =
  | [locales?: FormatLocales, options?: Options | undefined]
  | [options?: Options | undefined]

/**
 * Tell the locales and the options apart in the arguments of a `create*Format` or `create*FormatFactory` function.
 */
export function resolveFormatArgs<Options>(
  args: FormatArgs<Options>,
): [locales: FormatLocales, options: Options | undefined] {
  const [arg1, arg2] = args
  return isLocales(arg1) ? [arg1, arg2] : [undefined, arg1]
}

/**
 * Override the default options of a factory with the options of a formatter one by one.
 */
export function mergeFormatOptions<Options extends object>(
  defaultOptions: Options | undefined,
  options: Options | undefined,
): Options | undefined {
  // Without default options, pass the options as they are: a copy would lose inherited properties, such as getters of a class.
  return defaultOptions ? { ...defaultOptions, ...options } : options
}

function isLocales(arg: unknown): arg is FormatLocales {
  return (
    arg === undefined ||
    typeof arg === "string" ||
    typeof arg === "function" ||
    Array.isArray(arg) ||
    // Unlike `instanceof`, the tag also recognizes locales from other realms, such as a console started with `node:repl`.
    Object.prototype.toString.call(arg) === "[object Intl.Locale]"
  )
}
